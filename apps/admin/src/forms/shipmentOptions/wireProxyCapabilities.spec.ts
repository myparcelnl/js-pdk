import {effectScope, nextTick, ref} from 'vue';
import {afterEach, describe, expect, it, vi, beforeEach} from 'vitest';
import {BackendEndpoint, TriState} from '@myparcel-dev/pdk-common';
import {FIELD_CARRIER, FIELD_DELIVERY_TYPE, FIELD_LABEL_AMOUNT, FIELD_MANUAL_WEIGHT, FIELD_PACKAGE_TYPE} from './field';

const queryStoreMock = {
  register: vi.fn(),
  unregister: vi.fn(),
};

vi.mock('../../stores', () => ({
  useQueryStore: () => queryStoreMock,
}));

vi.mock('../../services', () => ({
  globalLogger: {debug: vi.fn(), error: vi.fn(), warn: vi.fn(), info: vi.fn()},
}));

const useOrderCapabilitiesQueryMock = vi.fn(() => ({status: ref('loading'), data: ref(undefined)}));
const useShipmentCapabilitiesQueryMock = vi.fn(() => ({status: ref('loading'), data: ref(undefined)}));

vi.mock('../../actions/composables/queries/account/useOrderCapabilitiesQuery', () => ({
  useOrderCapabilitiesQuery: useOrderCapabilitiesQueryMock,
}));

vi.mock('../../actions/composables/queries/account/useShipmentCapabilitiesQuery', () => ({
  useShipmentCapabilitiesQuery: useShipmentCapabilitiesQueryMock,
}));

const buildForm = (initial: Record<string, unknown>) => {
  const fields = new Map<string, {ref: ReturnType<typeof ref>}>();

  Object.keys(initial).forEach((name) => {
    fields.set(name, {ref: ref(initial[name])});
  });

  return {
    getValue: <T>(name: string): T => fields.get(name)?.ref.value as T,
    setExternally: (name: string, value: unknown) => {
      const field = fields.get(name);

      if (field) {
        field.ref.value = value;
      } else {
        fields.set(name, {ref: ref(value)});
      }
    },
  };
};

beforeEach(() => {
  queryStoreMock.register.mockClear();
  queryStoreMock.unregister.mockClear();
  useOrderCapabilitiesQueryMock.mockClear();
  useShipmentCapabilitiesQueryMock.mockClear();
});

// `isBusiness` is omitted from the shipping address unless explicitly passed — production
// orders may not carry the flag at all, so the flag-absent shape is the representative default.
const orderShape = (cc = 'NL', initialWeight = 1500, isBusiness: boolean | undefined = undefined) =>
  ({
    externalIdentifier: 'order-1',
    shippingAddress: {cc, ...(isBusiness === undefined ? null : {isBusiness})},
    physicalProperties: {initialWeight},
  } as never);

describe('wireProxyCapabilities', () => {
  it('treats TriState.Inherit (-1) as "no manual override" and falls back to initialWeight', async () => {
    const form = buildForm({
      [FIELD_CARRIER]: 'POSTNL',
      [FIELD_PACKAGE_TYPE]: 'PACKAGE',
      [FIELD_DELIVERY_TYPE]: 'STANDARD',
      [FIELD_MANUAL_WEIGHT]: TriState.Inherit,
    });

    const scope = effectScope();
    const {wireProxyCapabilities} = await import('./wireProxyCapabilities');

    scope.run(() => {
      wireProxyCapabilities(form as never, orderShape('NL', 2500));
    });

    // The order query is wired with a `computed` over the captured input — read its argument
    // ref's value to verify the manual-weight guard.
    const orderInputRef = useOrderCapabilitiesQueryMock.mock.calls[0][0] as {value: {weight?: number}};

    expect(orderInputRef.value.weight).toBe(2500);

    scope.stop();
  });

  it('uses positive manual weight when set', async () => {
    const form = buildForm({
      [FIELD_CARRIER]: 'POSTNL',
      [FIELD_PACKAGE_TYPE]: 'PACKAGE',
      [FIELD_DELIVERY_TYPE]: 'STANDARD',
      [FIELD_MANUAL_WEIGHT]: 4200,
    });

    const scope = effectScope();
    const {wireProxyCapabilities} = await import('./wireProxyCapabilities');

    scope.run(() => {
      wireProxyCapabilities(form as never, orderShape('NL', 2500));
    });

    const orderInputRef = useOrderCapabilitiesQueryMock.mock.calls[0][0] as {value: {weight?: number}};

    // Wait for the debounce (refDebounced default 100ms in this codebase).
    await new Promise((resolve) => {
      setTimeout(resolve, 150);
    });
    await nextTick();

    expect(orderInputRef.value.weight).toBe(4200);

    scope.stop();
  });

  describe('weight per label', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    const waitForDebounce = async () => {
      // Imported here and not at the top: a static import loads the mocked query modules before the mocks exist.
      const {DEBOUNCE_MS} = await import('./useCapabilitiesWatcher');

      await vi.advanceTimersByTimeAsync(DEBOUNCE_MS);
      await nextTick();
    };

    const wire = async (values: Record<string, unknown>, initialWeight: number | undefined) => {
      const form = buildForm({
        [FIELD_CARRIER]: 'POSTNL',
        [FIELD_PACKAGE_TYPE]: 'PACKAGE',
        [FIELD_DELIVERY_TYPE]: 'STANDARD',
        [FIELD_MANUAL_WEIGHT]: TriState.Inherit,
        ...values,
      });

      const scope = effectScope();
      const {wireProxyCapabilities} = await import('./wireProxyCapabilities');

      scope.run(() => {
        wireProxyCapabilities(
          form as never,
          initialWeight === undefined
            ? ({externalIdentifier: 'order-1', shippingAddress: {cc: 'NL'}, physicalProperties: {}} as never)
            : orderShape('NL', initialWeight),
        );
      });

      const orderInputRef = useOrderCapabilitiesQueryMock.mock.calls[0][0] as {value: {weight?: number}};
      const selectionRef = useShipmentCapabilitiesQueryMock.mock.calls[0][0] as {value: {weight?: number}};

      return {form, scope, orderInputRef, selectionRef};
    };

    it('divides the order weight by the label amount for both queries', async () => {
      const {scope, orderInputRef, selectionRef} = await wire({[FIELD_LABEL_AMOUNT]: 2}, 45000);

      expect(orderInputRef.value.weight).toBe(22500);
      expect(selectionRef.value.weight).toBe(22500);

      scope.stop();
    });

    it('divides the manual weight by the label amount', async () => {
      const {scope, orderInputRef} = await wire({[FIELD_MANUAL_WEIGHT]: 40000, [FIELD_LABEL_AMOUNT]: 4}, 2500);

      expect(orderInputRef.value.weight).toBe(10000);

      scope.stop();
    });

    it('rounds the weight per label up to a whole gram', async () => {
      const {scope, orderInputRef} = await wire({[FIELD_LABEL_AMOUNT]: 2}, 45001);

      expect(orderInputRef.value.weight).toBe(22501);

      scope.stop();
    });

    it('recalculates the weight when the label amount changes without saving', async () => {
      const {form, scope, orderInputRef} = await wire({[FIELD_LABEL_AMOUNT]: 1}, 45000);

      expect(orderInputRef.value.weight).toBe(45000);

      form.setExternally(FIELD_LABEL_AMOUNT, 3);
      await waitForDebounce();

      expect(orderInputRef.value.weight).toBe(15000);

      form.setExternally(FIELD_LABEL_AMOUNT, 2);
      await waitForDebounce();

      expect(orderInputRef.value.weight).toBe(22500);

      scope.stop();
    });

    it('leaves the weight undefined when the order has no weight', async () => {
      const {scope, orderInputRef, selectionRef} = await wire({[FIELD_LABEL_AMOUNT]: 2}, undefined);

      expect(orderInputRef.value.weight).toBeUndefined();
      expect(selectionRef.value.weight).toBeUndefined();

      scope.stop();
    });

    it.each([
      [2.9, 22500],
      [1.5, 45000],
    ])('rounds a label amount of %s down, like the PDK, and uses %s', async (labelAmount, expected) => {
      const {scope, orderInputRef} = await wire({[FIELD_LABEL_AMOUNT]: labelAmount}, 45000);

      expect(orderInputRef.value.weight).toBe(expected);

      scope.stop();
    });

    it.each([undefined, null, '', 0, -1, Number.NaN])(
      'uses the full weight when the label amount is %s',
      async (labelAmount) => {
        const {scope, orderInputRef} = await wire({[FIELD_LABEL_AMOUNT]: labelAmount}, 45000);

        expect(orderInputRef.value.weight).toBe(45000);

        scope.stop();
      },
    );
  });

  it('forwards the recipient business flag from the order shipping address to both queries', async () => {
    const form = buildForm({
      [FIELD_CARRIER]: 'POSTNL',
      [FIELD_PACKAGE_TYPE]: 'PACKAGE',
      [FIELD_DELIVERY_TYPE]: 'STANDARD',
      [FIELD_MANUAL_WEIGHT]: TriState.Inherit,
    });

    const scope = effectScope();
    const {wireProxyCapabilities} = await import('./wireProxyCapabilities');

    scope.run(() => {
      wireProxyCapabilities(form as never, orderShape('NL', 1500, true));
    });

    const orderInputRef = useOrderCapabilitiesQueryMock.mock.calls[0][0] as {value: {isBusiness?: boolean}};
    const selectionRef = useShipmentCapabilitiesQueryMock.mock.calls[0][0] as {value: {isBusiness?: boolean}};

    expect(orderInputRef.value.isBusiness).toBe(true);
    expect(selectionRef.value.isBusiness).toBe(true);

    scope.stop();
  });

  it('leaves isBusiness undefined for both queries when the order has no flag', async () => {
    const form = buildForm({
      [FIELD_CARRIER]: 'POSTNL',
      [FIELD_PACKAGE_TYPE]: 'PACKAGE',
      [FIELD_DELIVERY_TYPE]: 'STANDARD',
      [FIELD_MANUAL_WEIGHT]: TriState.Inherit,
    });

    const scope = effectScope();
    const {wireProxyCapabilities} = await import('./wireProxyCapabilities');

    scope.run(() => {
      wireProxyCapabilities(form as never, orderShape());
    });

    const orderInputRef = useOrderCapabilitiesQueryMock.mock.calls[0][0] as {value: {isBusiness?: boolean}};
    const selectionRef = useShipmentCapabilitiesQueryMock.mock.calls[0][0] as {value: {isBusiness?: boolean}};

    expect(orderInputRef.value.isBusiness).toBeUndefined();
    expect(selectionRef.value.isBusiness).toBeUndefined();

    scope.stop();
  });

  it('skips wiring and returns undefined when the order has no externalIdentifier (bulk path)', async () => {
    const form = buildForm({});

    const scope = effectScope();
    const {wireProxyCapabilities} = await import('./wireProxyCapabilities');
    let result: unknown;

    scope.run(() => {
      result = wireProxyCapabilities(form as never, {} as never);
    });

    expect(result).toBeUndefined();
    expect(queryStoreMock.register).not.toHaveBeenCalled();
    expect(useOrderCapabilitiesQueryMock).not.toHaveBeenCalled();
    expect(useShipmentCapabilitiesQueryMock).not.toHaveBeenCalled();

    scope.stop();
  });

  it('unregisters BOTH query modifiers when the form scope disposes', async () => {
    const form = buildForm({
      [FIELD_CARRIER]: 'POSTNL',
      [FIELD_PACKAGE_TYPE]: 'PACKAGE',
      [FIELD_DELIVERY_TYPE]: 'STANDARD',
      [FIELD_MANUAL_WEIGHT]: TriState.Inherit,
    });

    const scope = effectScope();
    const {wireProxyCapabilities} = await import('./wireProxyCapabilities');

    scope.run(() => {
      wireProxyCapabilities(form as never, orderShape());
    });

    // Before dispose: both modifiers registered, neither unregistered.
    expect(queryStoreMock.register).toHaveBeenCalledTimes(2);
    expect(queryStoreMock.unregister).not.toHaveBeenCalled();

    scope.stop();

    expect(queryStoreMock.unregister).toHaveBeenCalledTimes(2);
    expect(queryStoreMock.unregister).toHaveBeenCalledWith(BackendEndpoint.ProxyCapabilities, 'order-1.order');
    expect(queryStoreMock.unregister).toHaveBeenCalledWith(BackendEndpoint.ProxyCapabilities, 'order-1.shipment');
  });
});
