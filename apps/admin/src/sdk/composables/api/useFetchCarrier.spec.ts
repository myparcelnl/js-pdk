// @vitest-environment happy-dom

import {afterEach, describe, expect, it, vi} from 'vitest';
import {mount} from '@vue/test-utils';
import {QueryClient, VueQueryPlugin} from '@tanstack/vue-query';
import {mockSpringCarrier} from '../../../__tests__/utils/mockSpringCarrier';
import {useFetchCarrier} from './useFetchCarrier';

const getCarrier = vi.fn();

vi.mock('../useMyParcelApi', () => ({useMyParcelApi: () => ({getCarrier})}));

const fetchCarrier = async (carrier: string): Promise<void> => {
  const wrapper = mount(
    {setup: () => ({query: useFetchCarrier(carrier)}), render: () => null},
    {global: {plugins: [[VueQueryPlugin, {queryClient: new QueryClient()}]]}},
  );

  await wrapper.vm.query.suspense();
  wrapper.unmount();
};

describe('useFetchCarrier', () => {
  afterEach(() => {
    getCarrier.mockReset();
  });

  it.each([
    ['SPRING', 'spring'],
    ['VIA_TIM', 'viatim'],
  ])('fetches the unknown carrier %s as %s', async (input, expected) => {
    getCarrier.mockResolvedValue([mockSpringCarrier()]);

    await fetchCarrier(input);

    expect(getCarrier).toHaveBeenCalledWith({path: {carrier: expected}});
  });
});
