// @vitest-environment happy-dom

import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {mount} from '@vue/test-utils';
import {FIELD_DELIVERY_TYPE} from '../field';
import {doComponentTestSetup, doComponentTestTeardown} from '../../../__tests__';
import {createPickupLocationField} from './createPickupLocationField';

vi.mock('../../helpers', () => ({
  defineFormField: vi.fn((config: unknown) => config),
}));

vi.mock('../../../composables/useAdminConfig', () => ({
  useAdminConfig: vi.fn(() => ({cssUtilities: {}})),
}));

const pickupLocation = {locationName: 'Test'};

const createField = (deliveryType = 'PICKUP_DELIVERY') =>
  createPickupLocationField({deliveryOptions: {deliveryType, pickupLocation}} as never) as any;

describe('createPickupLocationField', () => {
  beforeEach(() => {
    doComponentTestSetup();
  });

  afterEach(() => {
    doComponentTestTeardown();
  });

  it('is disabled, so the form does not save it', () => {
    expect(createField().disabled).toBe(true);
  });

  it('passes the pickup location of the order to the full pickup location', () => {
    expect(createField().attributes).toEqual({
      deliveryOptions: expect.objectContaining({pickupLocation}),
      full: true,
    });
  });

  it.each([
    ['PICKUP_DELIVERY', true],
    ['pickup', true],
    ['STANDARD_DELIVERY', false],
  ])('is visible for delivery type %s: %s', (deliveryType, visible) => {
    const form = {getValue: (name: string) => (name === FIELD_DELIVERY_TYPE ? deliveryType : undefined)};

    expect(createField().visibleWhen({form})).toBe(visible);
  });

  it('shows the pickup location when the order was saved with another delivery type', () => {
    const field = createField('STANDARD_DELIVERY');

    const wrapper = mount(field.component, {props: field.attributes});

    expect(wrapper.text()).toContain('Test');
  });
});
