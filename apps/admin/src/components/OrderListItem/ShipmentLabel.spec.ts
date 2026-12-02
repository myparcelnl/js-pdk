// @vitest-environment happy-dom

import type * as Stores from '../../stores';
import {computed} from 'vue';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {config, mount} from '@vue/test-utils';
import {useShipmentData} from '../../composables/shipments/useShipmentData';
import {doComponentTestSetup, doComponentTestTeardown} from '../../__tests__';
import ShipmentLabel from './ShipmentLabel.vue';

vi.mock('../../composables/shipments/useShipmentData', () => ({
  useShipmentData: vi.fn(),
}));

vi.mock('../../stores', async (importOriginal) => ({
  ...(await importOriginal<typeof Stores>()),
  useQueryStore: vi.fn(() => ({registerContextQueries: vi.fn(), registerShipmentQueries: vi.fn()})),
}));

const mockedUseShipmentData = vi.mocked(useShipmentData);

describe('ShipmentLabel', () => {
  beforeEach(() => {
    doComponentTestSetup();
    config.global.stubs.PickupLocation = true;
    config.global.stubs.ShipmentBarcode = true;
    config.global.stubs.ShipmentStatus = true;
    config.global.stubs.DeliveryOptionsPackageType = true;
  });

  afterEach(() => {
    doComponentTestTeardown();
  });

  it('passes the delivery options of the shipment to the compact pickup location', () => {
    const deliveryOptions = {deliveryType: 'pickup', pickupLocation: {locationName: 'Test'}};

    mockedUseShipmentData.mockReturnValue({
      loading: computed(() => false),
      actions: computed(() => []),
      shipment: computed(() => ({id: 1, deliveryOptions})),
    } as any);

    const wrapper = mount(ShipmentLabel, {props: {shipmentId: 1}, global: {renderStubDefaultSlot: true}});

    expect(wrapper.findComponent({name: 'PickupLocation'}).props()).toEqual({deliveryOptions, full: false});
  });
});
