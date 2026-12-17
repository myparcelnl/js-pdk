import {type ShippingMethodId} from '@myparcel-dev/pdk-common';
import {PdkUtil, useSettings, useUtil} from '@myparcel-dev/pdk-checkout-common';
import {PackageTypeName} from '@myparcel-dev/constants';
import {useDeliveryOptionsStore} from './useDeliveryOptionsStore';

/**
 * Get the package type for a shipping method. Use the package type that the server resolved for the cart, or else the
 * package type that the shipping method is linked to.
 */
export const getPackageTypeFromShippingMethod = (shippingMethod: string): PackageTypeName | undefined => {
  const isEnumValue = useUtil(PdkUtil.IsEnumValue);
  const {allowedShippingMethods} = useSettings();

  const found = Object.entries(allowedShippingMethods).find(([, value]) => value.includes(shippingMethod)) as
    | [PackageTypeName, ShippingMethodId[]]
    | undefined;

  const result = found?.[0];

  const isPackageType = isEnumValue(result, PackageTypeName);

  if (!isPackageType) {
    return undefined;
  }

  /**
   * The server resolves the package type of the cart for each package type a shipping method can be linked to. For
   * example, a shipping method linked to mailbox resolves to a package when the products do not fit in a mailbox.
   */
  const resolved = useDeliveryOptionsStore()?.state.configuration.config?.resolvedPackageTypes?.[result];

  return isEnumValue(resolved, PackageTypeName) ? resolved : result;
};
