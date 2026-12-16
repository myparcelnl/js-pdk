import {CarrierSetting} from '@myparcel-dev/delivery-options';
import {useDeliveryOptionsStore} from '../utils';
import {type CheckoutDeliveryOptionsSettings} from '../types';

export const defaultUpdateDeliveryOptions: NonNullable<CheckoutDeliveryOptionsSettings['updateDeliveryOptions']> = ((
  state,
) => {
  const deliveryOptions = useDeliveryOptionsStore();
  const baseConfig = state.configuration.config;

  /**
   * Try to get the package type based on shipping method. If it's not found, use the original package type.
   */
  const shippingMethodPackageType = deliveryOptions.state.settings.getPackageType();

  /**
   * The server resolves the package type of the cart for each package type a shipping method can be linked to. For
   * example, a mailbox shipping method resolves to a package when the products do not fit in a mailbox.
   */
  const resolvedPackageType = shippingMethodPackageType
    ? baseConfig?.resolvedPackageTypes?.[shippingMethodPackageType]
    : undefined;

  const packageType = resolvedPackageType ?? shippingMethodPackageType ?? deliveryOptions.state.originalPackageType;

  return {
    ...baseConfig,
    [CarrierSetting.PackageType]: packageType,
  };
}) satisfies CheckoutDeliveryOptionsSettings['updateDeliveryOptions'];
