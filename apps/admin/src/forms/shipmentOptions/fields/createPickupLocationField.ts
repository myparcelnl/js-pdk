import {shallowRef} from 'vue';
import {type InteractiveElementConfiguration} from '@myparcel-dev/vue-form-builder';
import {type Plugin} from '@myparcel-dev/pdk-common';
import {DeliveryTypeName} from '@myparcel-dev/constants';
import {FIELD_DELIVERY_TYPE, FIELD_PICKUP_LOCATION} from '../field';
import {defineFormField} from '../../helpers';
import {getDeliveryTypeTranslation, isPickupDeliveryType} from '../../../utils';
import PickupLocation from '../../../components/common/PickupLocation.vue';

/**
 * Create a read-only field that shows the pickup location of the order.
 */
export const createPickupLocationField = (
  order: Plugin.ModelContextOrderDataContext,
): InteractiveElementConfiguration => {
  return defineFormField({
    name: FIELD_PICKUP_LOCATION,
    label: getDeliveryTypeTranslation(DeliveryTypeName.Pickup),
    ref: shallowRef(order.deliveryOptions?.pickupLocation),
    component: PickupLocation,
    // A disabled field is left out of the saved values.
    disabled: true,
    visibleWhen: ({form}) => isPickupDeliveryType(form.getValue(FIELD_DELIVERY_TYPE)),
    attributes: {
      // The field only shows while the form has pickup selected, so the saved delivery type does not apply.
      deliveryOptions: {...order.deliveryOptions, deliveryType: DeliveryTypeName.Pickup},
      full: true,
    },
  });
};
