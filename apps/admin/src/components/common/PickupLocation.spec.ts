// @vitest-environment happy-dom

import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {mount} from '@vue/test-utils';
import {type Shipment} from '@myparcel-dev/pdk-common';
import {useAdminConfig} from '../../composables/useAdminConfig';
import {doComponentTestSetup, doComponentTestTeardown} from '../../__tests__';
import PickupLocation from './PickupLocation.vue';

vi.mock('../../composables/useAdminConfig', () => ({
  useAdminConfig: vi.fn(() => ({cssUtilities: {}})),
}));

const mockedUseAdminConfig = vi.mocked(useAdminConfig);

const pickupDeliveryOptions = (deliveryType = 'PICKUP_DELIVERY', numberSuffix = ''): Shipment.ModelDeliveryOptions =>
  ({
    deliveryType,
    pickupLocation: {
      locationName: 'Pakketautomaat Polderpleingarage',
      street: 'Polderplein',
      number: '105',
      numberSuffix,
      postalCode: '2132 BE',
      city: 'Hoofddorp',
      cc: 'NL',
    },
  } as Shipment.ModelDeliveryOptions);

describe('PickupLocation', () => {
  beforeEach(() => {
    doComponentTestSetup();
  });

  afterEach(() => {
    doComponentTestTeardown();
    mockedUseAdminConfig.mockImplementation(() => ({cssUtilities: {}} as any));
  });

  it.each(['PICKUP_DELIVERY', 'pickup'])('shows the name and the city for delivery type %s', (deliveryType) => {
    const wrapper = mount(PickupLocation, {props: {deliveryOptions: pickupDeliveryOptions(deliveryType)}});

    expect(wrapper.text()).toContain('Pakketautomaat Polderpleingarage');
    expect(wrapper.text()).toContain('Hoofddorp');
    expect(wrapper.text()).not.toContain('Polderplein 105');
  });

  it('puts the full address in the title', () => {
    const wrapper = mount(PickupLocation, {props: {deliveryOptions: pickupDeliveryOptions()}});

    expect(wrapper.find('[title]').attributes('title')).toBe(
      'Pakketautomaat Polderpleingarage, Polderplein 105, 2132 BE Hoofddorp',
    );
  });

  it('adds the street and the postal code with the visually hidden class when the platform sets it', () => {
    mockedUseAdminConfig.mockImplementation(() => ({cssUtilities: {visuallyHidden: 'sr-only'}} as any));

    const wrapper = mount(PickupLocation, {props: {deliveryOptions: pickupDeliveryOptions()}});

    expect(wrapper.find('.sr-only').text()).toContain('Polderplein 105, 2132 BE');
  });

  it('adds no hidden text when the platform does not set the visually hidden class', () => {
    const wrapper = mount(PickupLocation, {props: {deliveryOptions: pickupDeliveryOptions()}});

    expect(wrapper.text()).not.toContain('2132 BE');
  });

  it('shows the full address in the full variant', () => {
    const wrapper = mount(PickupLocation, {
      props: {deliveryOptions: pickupDeliveryOptions('PICKUP_DELIVERY', 'A'), full: true},
    });

    expect(wrapper.find('strong').text()).toBe('Pakketautomaat Polderpleingarage');
    expect(wrapper.findAll('br')).toHaveLength(2);
    expect(wrapper.text()).toContain('Polderplein 105 A');
    expect(wrapper.text()).toContain('2132 BE Hoofddorp');
  });

  it('renders nothing for home delivery', () => {
    const deliveryOptions = {...pickupDeliveryOptions(), deliveryType: 'STANDARD_DELIVERY'};

    const wrapper = mount(PickupLocation, {props: {deliveryOptions}});

    expect(wrapper.text()).toBe('');
  });

  it('renders nothing without a pickup location', () => {
    const wrapper = mount(PickupLocation, {props: {deliveryOptions: {deliveryType: 'pickup'}}});

    expect(wrapper.text()).toBe('');
  });
});
