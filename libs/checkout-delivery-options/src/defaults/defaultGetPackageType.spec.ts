// @vitest-environment happy-dom

import {describe, expect, it} from 'vitest';
import {tests, usePdkCheckout} from '@myparcel-dev/pdk-checkout-common';
import {PackageTypeName} from '@myparcel-dev/constants';
import {initializeCheckoutDeliveryOptions} from '../initializeCheckoutDeliveryOptions';
import {defaultGetPackageType} from './defaultGetPackageType';

type TestInput = [string | undefined, PackageTypeName | undefined];

describe('defaultGetPackageType', () => {
  it.each([
    [PackageTypeName.Package, PackageTypeName.Package],
    [PackageTypeName.PackageSmall, PackageTypeName.PackageSmall],
    [PackageTypeName.Mailbox, PackageTypeName.Mailbox],
    [PackageTypeName.DigitalStamp, PackageTypeName.DigitalStamp],
    [PackageTypeName.Letter, PackageTypeName.Letter],
    ['not_a_package_type', undefined],
    [undefined, undefined],
  ] satisfies TestInput[])('returns %s from the server as %s', async (packageType, result) => {
    tests.getMockDeliveryOptionsConfig.mockReturnValueOnce({
      ...tests.getMockDeliveryOptionsConfig(),
      packageType,
    });

    await tests.mockPdkCheckout();
    usePdkCheckout().onInitialize(() => initializeCheckoutDeliveryOptions());

    expect(defaultGetPackageType()).toBe(result);
  });
});
