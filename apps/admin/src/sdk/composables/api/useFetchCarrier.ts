/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
import {useQuery, useQueryClient} from '@tanstack/vue-query';
import {type EndpointResponse, type GetCarrier} from '@myparcel-dev/sdk';
import {CarrierId, CarrierName, type CarrierNameOrId} from '@myparcel-dev/constants';
import {useMyParcelApi} from '../useMyParcelApi';

const KNOWN_CARRIER_NAMES = new Set<string>(Object.values(CarrierName));
const KNOWN_CARRIER_IDS = new Set<number>(
  Object.values(CarrierId).filter((value): value is number => typeof value === 'number'),
);

const resolveCarrierIdentifier = (input: string | number): CarrierNameOrId => {
  if (typeof input === 'number') {
    if (KNOWN_CARRIER_IDS.has(input)) {
      return input as CarrierNameOrId;
    }

    // eslint-disable-next-line no-console
    console.warn(`[useFetchCarrier] Unknown carrier ID "${input}", it may cause issues.`);

    return input as CarrierNameOrId;
  }

  if (KNOWN_CARRIER_NAMES.has(input)) {
    return input as CarrierNameOrId;
  }

  const normalized = input.replace(/_/g, '').toLowerCase();

  if (!KNOWN_CARRIER_NAMES.has(normalized)) {
    // eslint-disable-next-line no-console
    console.warn(`[useFetchCarrier] Unknown carrier identifier "${input}", it may cause issues.`);
  }

  // The carriers endpoint knows a carrier by its lowercase name without underscores, such as viatim for VIA_TIM.
  // This also holds for a carrier that @myparcel-dev/constants does not know yet.
  return normalized as CarrierNameOrId;
};

export const useFetchCarrier = (carrier?: string | number) => {
  const resolved = carrier === undefined ? undefined : resolveCarrierIdentifier(carrier);
  const queryClient = useQueryClient();
  const queryKey = ['carriers', {name: resolved}] as const;

  return useQuery<EndpointResponse<GetCarrier>[number]>(
    queryKey,
    async () => {
      const sdk = useMyParcelApi();
      const carriers = await sdk.getCarrier(resolved === undefined ? undefined : {path: {carrier: resolved}});

      return carriers[0];
    },
    {
      ...queryClient.defaultQueryOptions(),
    },
  );
};
