import {PdkUtil, useUtil} from '@myparcel-dev/pdk-checkout-common';
import {PackageTypeName} from '@myparcel-dev/constants';
import {useDeliveryOptionsStore} from '../utils';
import {type CheckoutDeliveryOptionsSettings} from '../types';

/**
 * Get the package type that the server calculated for the cart and the selected shipping method. The checkout fetches
 * the context again when the shipping method changes, so this value follows the shipping method. For example, a
 * shipping method linked to mailbox gives a package when the products do not fit in a mailbox.
 */
export const defaultGetPackageType = (() => {
  const isEnumValue = useUtil(PdkUtil.IsEnumValue);
  const packageType = useDeliveryOptionsStore()?.state.configuration.config?.packageType;

  return isEnumValue(packageType, PackageTypeName) ? packageType : undefined;
}) satisfies CheckoutDeliveryOptionsSettings['getPackageType'];
