// @vitest-environment happy-dom

import {createApp, defineComponent} from 'vue';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {QueryClient, VueQueryPlugin} from '@tanstack/vue-query';
import {useFetchCarrier} from './useFetchCarrier';

const getCarrier = vi.fn();

vi.mock('../useMyParcelApi', () => ({useMyParcelApi: () => ({getCarrier})}));

const fetchCarrier = async (carrier: string): Promise<void> => {
  let query: ReturnType<typeof useFetchCarrier> | undefined;
  const app = createApp(
    defineComponent({
      setup() {
        query = useFetchCarrier(carrier);

        return () => null;
      },
    }),
  );

  app.use(VueQueryPlugin, {queryClient: new QueryClient()});
  app.mount(document.createElement('div'));

  await query?.suspense();
  app.unmount();
};

describe('useFetchCarrier', () => {
  afterEach(() => {
    getCarrier.mockReset();
  });

  it('fetches a carrier that @myparcel-dev/constants does not know by its lowercase name', async () => {
    getCarrier.mockResolvedValue([
      {
        id: 19,
        name: 'spring',
        human: 'Spring',
        meta: {
          logo_svg: '/skin/general-images/carrier-logos/svg/spring.svg',
          logo_png: '/skin/general-images/carrier-logos/spring.png',
        },
      },
    ]);

    await fetchCarrier('SPRING');

    expect(getCarrier).toHaveBeenCalledWith({path: {carrier: 'spring'}});
  });
});
