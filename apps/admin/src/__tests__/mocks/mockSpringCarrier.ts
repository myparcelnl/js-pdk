import {vi} from 'vitest';
import {type Carrier} from '@myparcel-dev/sdk';

/**
 * Return Spring as the carriers endpoint gives it. @myparcel-dev/constants does not know Spring, so the type needs a cast.
 */
export const mockSpringCarrier = vi.fn(
  (): Carrier =>
    ({
      id: 19,
      name: 'spring',
      human: 'Spring',
      meta: {
        logo_svg: '/skin/general-images/carrier-logos/svg/spring.svg',
        logo_png: '/skin/general-images/carrier-logos/spring.png',
      },
    } as unknown as Carrier),
);
