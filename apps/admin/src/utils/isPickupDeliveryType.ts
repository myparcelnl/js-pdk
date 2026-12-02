import {DeliveryTypeName} from '@myparcel-dev/constants';

// Order data holds the V2 delivery type name, shipment data the legacy one.
const PICKUP_DELIVERY_TYPES: unknown[] = [DeliveryTypeName.Pickup, 'PICKUP_DELIVERY'];

/**
 * Check if a delivery type is pickup, in the legacy or the V2 name.
 */
export const isPickupDeliveryType = (deliveryType: unknown): boolean => PICKUP_DELIVERY_TYPES.includes(deliveryType);
