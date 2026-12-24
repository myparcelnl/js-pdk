// @vitest-environment happy-dom

import {nextTick} from 'vue';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {mount} from '@vue/test-utils';
import {mockSpringCarrier} from '../../__tests__/mocks/mockSpringCarrier';
import {doComponentTestSetup, doComponentTestTeardown} from '../../__tests__';
import CarrierLogo from './CarrierLogo.vue';

describe('CarrierLogo', () => {
  beforeEach(() => {
    doComponentTestSetup();
  });

  afterEach(() => {
    doComponentTestTeardown();
  });

  it('shows the logo of the carrier', () => {
    const wrapper = mount(CarrierLogo, {props: {carrier: mockSpringCarrier()}});

    expect(wrapper.findComponent({name: 'PdkImage'}).attributes('src')).toBe(
      'https://assets.myparcel.nl/skin/general-images/carrier-logos/svg/spring.svg',
    );
  });

  it('shows the name of the carrier when the carrier has no logo', () => {
    const carrier = mockSpringCarrier();
    carrier.meta.logo_svg = '';

    const wrapper = mount(CarrierLogo, {props: {carrier}});

    expect(wrapper.findComponent({name: 'PdkImage'}).exists()).toBe(false);
    expect(wrapper.text()).toBe('Spring');
  });

  it('shows the name of the carrier when the logo does not load', async () => {
    const wrapper = mount(CarrierLogo, {props: {carrier: mockSpringCarrier()}});

    wrapper.findComponent({name: 'PdkImage'}).vm.$emit('error');
    await nextTick();

    expect(wrapper.findComponent({name: 'PdkImage'}).exists()).toBe(false);
    expect(wrapper.text()).toBe('Spring');
  });
});
