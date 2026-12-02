<template>
  <div
    v-if="full && pickupLocation"
    v-test="$.type.__name">
    <b>{{ pickupLocation.locationName }}</b
    ><br />{{ streetLine }}<br />{{ postalCodeCity }}
  </div>

  <span
    v-else-if="pickupLocation"
    v-test="$.type.__name"
    :title="fullAddress">
    <b>{{ pickupLocation.locationName }}</b
    ><br />{{ pickupLocation.city }}

    <span
      v-if="config.cssUtilities?.visuallyHidden"
      :class="config.cssUtilities.visuallyHidden">
      , {{ streetLine }}, {{ pickupLocation.postalCode }}
    </span>
  </span>
</template>

<script lang="ts" setup>
import {computed} from 'vue';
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
  const location = pickupLocation.value;

  return [location?.street, location?.number, location?.numberSuffix].filter(Boolean).join(' ');
});

const postalCodeCity = computed(() =>
  [pickupLocation.value?.postalCode, pickupLocation.value?.city].filter(Boolean).join(' '),
);

const fullAddress = computed(() =>
  [pickupLocation.value?.locationName, streetLine.value, postalCodeCity.value].filter(Boolean).join(', '),
);
</script>
