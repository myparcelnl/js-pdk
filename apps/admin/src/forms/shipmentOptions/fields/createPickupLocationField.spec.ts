import {describe, expect, it, vi} from 'vitest';
import {FIELD_DELIVERY_TYPE} from '../field';
import {createPickupLocationField} from './createPickupLocationField';

vi.mock('../../helpers', () => ({
  defineFormField: vi.fn((config: unknown) => config),
}));

vi.mock('../../../components/common/PickupLocation.vue', () => ({
  default: {name: 'PickupLocation'},
}));

const deliveryOptions = {deliveryType: 'PICKUP_DELIVERY', pickupLocation: {locationName: 'Test'}};

const createField = () => createPickupLocationField({deliveryOptions} as never) as any;

describe('createPickupLocationField', () => {
  it('is disabled, so the form does not save it', () => {
    expect(createField().disabled).toBe(true);
  });

  it('passes the delivery options of the order to the full pickup location', () => {
    expect(createField().attributes).toEqual({deliveryOptions, full: true});
  });

  it.each([
    ['PICKUP_DELIVERY', true],
    ['pickup', true],
    ['STANDARD_DELIVERY', false],
  ])('is visible for delivery type %s: %s', (deliveryType, visible) => {
    const form = {getValue: (name: string) => (name === FIELD_DELIVERY_TYPE ? deliveryType : undefined)};

    expect(createField().visibleWhen({form})).toBe(visible);
  });
});
