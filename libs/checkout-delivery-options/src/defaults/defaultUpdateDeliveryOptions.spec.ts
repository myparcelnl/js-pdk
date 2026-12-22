import {describe, expect, it} from 'vitest';
import {tests, usePdkCheckout} from '@myparcel-dev/pdk-checkout-common';
import {CarrierSetting} from '@myparcel-dev/delivery-options';
import {PackageTypeName} from '@myparcel-dev/constants';
import {useDeliveryOptionsStore} from '../utils';
import {initializeCheckoutDeliveryOptions} from '../initializeCheckoutDeliveryOptions';
import {defaultUpdateDeliveryOptions} from './defaultUpdateDeliveryOptions';

/** @vitest-environment happy-dom */

const doTestSetup = async (originalPackageType?: PackageTypeName): Promise<void> => {
  tests.getMockDeliveryOptionsConfig.mockReturnValueOnce({
    ...tests.getMockDeliveryOptionsConfig(),
    packageType: originalPackageType,
  });

  await tests.mockPdkCheckout();

  usePdkCheckout().onInitialize(() => initializeCheckoutDeliveryOptions());
};

describe('defaultUpdateDeliveryOptions', () => {
  it.each([
    {originalPackageType: undefined, serverPackageType: undefined, expectedPackageType: undefined},
    {
      originalPackageType: PackageTypeName.Mailbox,
      serverPackageType: PackageTypeName.Package,
      expectedPackageType: PackageTypeName.Package,
    },
    {
      originalPackageType: PackageTypeName.Package,
      serverPackageType: PackageTypeName.Mailbox,
      expectedPackageType: PackageTypeName.Mailbox,
    },
    {
      originalPackageType: PackageTypeName.PackageSmall,
      serverPackageType: undefined,
      expectedPackageType: PackageTypeName.PackageSmall,
    },
  ])(
    'returns $expectedPackageType when original is $originalPackageType and the server gives $serverPackageType',
    async ({originalPackageType, serverPackageType, expectedPackageType}) => {
      await doTestSetup(originalPackageType);

      const deliveryOptions = useDeliveryOptionsStore();

      expect(defaultUpdateDeliveryOptions(deliveryOptions.state)[CarrierSetting.PackageType]).toBe(originalPackageType);

      // The checkout fetched the context again, for example after a change of shipping method.
      await deliveryOptions.set({
        configuration: {
          ...deliveryOptions.state.configuration,
          config: {...deliveryOptions.state.configuration.config, packageType: serverPackageType},
        },
      });

      expect(defaultUpdateDeliveryOptions(deliveryOptions.state)[CarrierSetting.PackageType]).toBe(expectedPackageType);
    },
  );
});
