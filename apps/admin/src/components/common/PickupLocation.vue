<template>
  <div
    v-if="full && pickupLocation"
    v-test="$.type.__name">
    <strong>{{ pickupLocation.locationName }}</strong>
    <br />
    {{ streetLine }}
    <br />
    {{ postalCodeCity }}
  </div>

  <span
    v-else-if="pickupLocation"
    v-test="$.type.__name"
    :title="fullAddress">
    <strong>{{ pickupLocation.locationName }}</strong>
    <br />
    {{ pickupLocation.city }}

    <span
      v-if="config.cssUtilities?.visuallyHidden"
      :class="config.cssUtilities.visuallyHidden">
      , {{ streetLine }}, {{ pickupLocation.postalCode }}
    </span>
  </span>
</template>

<script lang="ts" setup>
import {computed, toValue} from 'vue';
import {type Shipment} from '@myparcel-dev/pdk-common';
import {isPickupDeliveryType} from '../../utils';
import {useAdminConfig} from '../../composables';

// The shipment options form also passes its own element props, which must not end up as HTML attributes.
defineOptions({inheritAttrs: false});

const props = defineProps<{
  deliveryOptions: Shipment.ModelDeliveryOptions;
  full?: boolean;
}>();

const config = useAdminConfig();

const pickupLocation = computed(() => {
  const {deliveryType, pickupLocation: location} = props.deliveryOptions;

  return isPickupDeliveryType(deliveryType) && location?.locationName ? location : undefined;
});

const streetLine = computed(() => {
  const location = toValue(pickupLocation);

  return [location?.street, location?.number, location?.numberSuffix].filter(Boolean).join(' ');
});

const postalCodeCity = computed(() =>
  [toValue(pickupLocation)?.postalCode, toValue(pickupLocation)?.city].filter(Boolean).join(' '),
);

const fullAddress = computed(() =>
  [toValue(pickupLocation)?.locationName, toValue(streetLine), toValue(postalCodeCity)].filter(Boolean).join(', '),
);
</script>
