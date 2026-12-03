// @vitest-environment happy-dom

import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {config, mount} from '@vue/test-utils';
import {useOrderData} from '../../composables/orders/useOrderData';
import {mockOrderData} from '../../__tests__/utils/mockOrderData';
import {doComponentTestSetup, doComponentTestTeardown} from '../../__tests__';
import DeliveryOptionsExcerpt from './DeliveryOptionsExcerpt.vue';

vi.mock('../../composables/orders/useOrderData', () => ({
  useOrderData: vi.fn(),
}));

const mockedUseOrderData = vi.mocked(useOrderData);

describe('DeliveryOptionsExcerpt', () => {
  beforeEach(() => {
    doComponentTestSetup();
    config.global.stubs.PickupLocation = true;
    config.global.stubs.DeliveryOptionsPackageType = true;
    config.global.stubs.DeliveryOptionsDeliveryType = true;
    config.global.stubs.DeliveryOptionsExcerptCarrierName = true;
  });

  afterEach(() => {
    doComponentTestTeardown();
  });

  it('passes the delivery options of the order to the compact pickup location', () => {
    const deliveryOptions = {deliveryType: 'PICKUP_DELIVERY', pickupLocation: {locationName: 'Test'}};
    mockOrderData(mockedUseOrderData, {deliveryOptions});

    const wrapper = mount(DeliveryOptionsExcerpt);

    expect(wrapper.findComponent({name: 'PickupLocation'}).props()).toEqual({deliveryOptions, full: false});
  });

  it('adds no list item for a pickup location of an order that is no longer a pickup order', () => {
    mockOrderData(mockedUseOrderData, {
      deliveryOptions: {deliveryType: 'STANDARD_DELIVERY', pickupLocation: {locationName: 'Test'}},
    });

    const wrapper = mount(DeliveryOptionsExcerpt);

    expect(wrapper.findComponent({name: 'PickupLocation'}).exists()).toBe(false);
  });
});
