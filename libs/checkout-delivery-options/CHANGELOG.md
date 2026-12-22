## 2.2.5 (2026-12-22)

### 🩹 Fixes

- **checkout:** fetch the context when the shipping method changes ([#547](https://github.com/myparcelnl/js-pdk/pull/547))

### ❤️ Thank You

- Jochem Gravendeel @GravendeelJochem

## 2.2.4 (2026-12-08)

### 🚀 Features

- **admin:** show the chosen pickup location of an order ([#541](https://github.com/myparcelnl/js-pdk/pull/541))

### 🧱 Updated Dependencies

- Updated @myparcel-dev/pdk-common to 2.3.2

### ❤️ Thank You

- Freek van Rijt

# Changelog

<!-- MONOWEAVE:BELOW -->

## [2.2.3](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@2.2.2...@myparcel-dev/pdk-checkout-delivery-options@2.2.3) "@myparcel-dev/pdk-checkout-delivery-options" (2026-10-22)


### Bug Fixes

* **checkout:** send each new cart weight to Delivery Options ([#454](https://github.com/myparcelnl/js-pdk/issues/454)) ([814f4b5](https://github.com/myparcelnl/js-pdk/commit/814f4b560adfe4ba098bc1795ee162a5f32b0f39)), closes [myparcelnl/prestashop#671](https://github.com/myparcelnl/prestashop/issues/671)




## [2.2.1](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@2.2.0...@myparcel-dev/pdk-checkout-delivery-options@2.2.1) "@myparcel-dev/pdk-checkout-delivery-options" (2026-09-24)


### Reverts

* build(deps): update vitest to 4 and vite to 8 ([7696c6f](https://github.com/myparcelnl/js-pdk/commit/7696c6f8d344619c2e554f0fae5ed5db2d5c71f8)), closes [#463](https://github.com/myparcelnl/js-pdk/issues/463)




## [2.2.0](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@2.1.3...@myparcel-dev/pdk-checkout-delivery-options@2.2.0) "@myparcel-dev/pdk-checkout-delivery-options" (2026-09-24)


### Features

* **checkout:** refresh the context when the recipient business flag changes ([#461](https://github.com/myparcelnl/js-pdk/issues/461)) ([0689762](https://github.com/myparcelnl/js-pdk/commit/0689762ae5b14c592e664b286612796aed0c7a9d)), closes [myparcelnl/woocommerce#1848](https://github.com/myparcelnl/woocommerce/issues/1848) [#359](https://github.com/myparcelnl/js-pdk/issues/359)




## [2.1.2](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@2.1.1...@myparcel-dev/pdk-checkout-delivery-options@2.1.2) "@myparcel-dev/pdk-checkout-delivery-options" (2026-08-13)


### Bug Fixes

* prevent using stale address data ([#358](https://github.com/myparcelnl/js-pdk/issues/358)) ([1231e1c](https://github.com/myparcelnl/js-pdk/commit/1231e1c1456f6759e87bcbb5496658c58b6a973a))




## [2.1.1](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@2.1.0...@myparcel-dev/pdk-checkout-delivery-options@2.1.1) "@myparcel-dev/pdk-checkout-delivery-options" (2026-08-07)




## [2.1.0](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@2.0.3...@myparcel-dev/pdk-checkout-delivery-options@2.1.0) "@myparcel-dev/pdk-checkout-delivery-options" (2026-08-06)


### Features

* send width height length during export ([#387](https://github.com/myparcelnl/js-pdk/issues/387)) ([5350f88](https://github.com/myparcelnl/js-pdk/commit/5350f8814c8892b57cc9cc0b1e5d8faf54c05144))




## [2.0.2](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@2.0.1...@myparcel-dev/pdk-checkout-delivery-options@2.0.2) "@myparcel-dev/pdk-checkout-delivery-options" (2026-07-20)




## [2.0.0](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@1.7.4...@myparcel-dev/pdk-checkout-delivery-options@2.0.0) "@myparcel-dev/pdk-checkout-delivery-options" (2026-06-04)


### ⚠ BREAKING CHANGES

* drive admin shipment options and checkout from the PDK capabilities API (#346)

### Features

* drive admin shipment options and checkout from the PDK capabilities API ([#346](https://github.com/myparcelnl/js-pdk/issues/346)) ([f62b934](https://github.com/myparcelnl/js-pdk/commit/f62b9348d4f4316da28dbb97e4c335fc8aa9df80)), closes [myparcelnl/pdk#459](https://github.com/myparcelnl/pdk/issues/459) [myparcelnl/pdk#459](https://github.com/myparcelnl/pdk/issues/459) [myparcelnl/pdk#459](https://github.com/myparcelnl/pdk/issues/459)




## [1.7.2](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@1.7.0...@myparcel-dev/pdk-checkout-delivery-options@1.7.2) "@myparcel-dev/pdk-checkout-delivery-options" (2026-02-05)


### Bug Fixes

* **admin:** fix  issues with forms not displaying on some environments ([#294](https://github.com/myparcelnl/js-pdk/issues/294)) ([96f889b](https://github.com/myparcelnl/js-pdk/commit/96f889bf197cfba32493d1a800119b68003a2c69))




## [1.7.0](https://github.com/myparcelnl/js-pdk/compare/@myparcel-dev/pdk-checkout-delivery-options@1.6.0...@myparcel-dev/pdk-checkout-delivery-options@1.7.0) "@myparcel-dev/pdk-checkout-delivery-options" (2025-12-23)


### Features

* migrate to [@myparcel-dev](https://github.com/myparcel-dev) scope ([#289](https://github.com/myparcelnl/js-pdk/issues/289)) ([ca169be](https://github.com/myparcelnl/js-pdk/commit/ca169bec42dcf7174ce20b1bfb392ae620b6c7fd))




## [1.6.0](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.5.0...@myparcel-pdk/checkout-delivery-options@1.6.0) "@myparcel-pdk/checkout-delivery-options" (2025-11-10)


### Features

* add platformConfig to delivery options config definition ([#273](https://github.com/myparcelnl/js-pdk/issues/273)) ([0a9857e](https://github.com/myparcelnl/js-pdk/commit/0a9857e4b45f866c36751c062603d461421f39cf))




## [1.4.0](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.3.3...@myparcel-pdk/checkout-delivery-options@1.4.0) "@myparcel-pdk/checkout-delivery-options" (2025-10-13)


### Features

* add platformConfig to delivery options config definition ([#273](https://github.com/myparcelnl/js-pdk/issues/273)) ([0a9857e](https://github.com/myparcelnl/js-pdk/commit/0a9857e4b45f866c36751c062603d461421f39cf))




## [1.1.5](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.1.3...@myparcel-pdk/checkout-delivery-options@1.1.5) "@myparcel-pdk/checkout-delivery-options" (2024-10-24)




## [1.1.3](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.1.2...@myparcel-pdk/checkout-delivery-options@1.1.3) "@myparcel-pdk/checkout-delivery-options" (2024-10-24)




## [1.1.0](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.4...@myparcel-pdk/checkout-delivery-options@1.1.0) "@myparcel-pdk/checkout-delivery-options" (2024-09-26)


### Features

* **checkout:** improve shipping logic and expose default methods ([#216](https://github.com/myparcelnl/js-pdk/issues/216)) ([e860ba2](https://github.com/myparcelnl/js-pdk/commit/e860ba2bf14dc3dbffd7fb599bad514087c4667e))




## [1.0.4](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.3...@myparcel-pdk/checkout-delivery-options@1.0.4) "@myparcel-pdk/checkout-delivery-options" (2024-07-04)




## [1.0.3](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.2...@myparcel-pdk/checkout-delivery-options@1.0.3) "@myparcel-pdk/checkout-delivery-options" (2024-07-03)


### Bug Fixes

* **checkout:** fix package type getting stuck ([07dee7e](https://github.com/myparcelnl/js-pdk/commit/07dee7e48336399460b45b294c431ce55742c5b6))




## [1.0.2](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.1...@myparcel-pdk/checkout-delivery-options@1.0.2) "@myparcel-pdk/checkout-delivery-options" (2024-07-03)


### Bug Fixes

* **checkout:** correctly switch package type based on shipping methods ([#212](https://github.com/myparcelnl/js-pdk/issues/212)) ([f25ebed](https://github.com/myparcelnl/js-pdk/commit/f25ebedbb0f6e9d5601af3d4c46f995fc08019ef))




## [1.0.0](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.27...@myparcel-pdk/checkout-delivery-options@1.0.0) "@myparcel-pdk/checkout-delivery-options" (2024-04-11)


### ⚠ BREAKING CHANGES

* update node requirement to 20

### Miscellaneous Chores

* update node requirement to 20 ([e3f867f](https://github.com/myparcelnl/js-pdk/commit/e3f867fd3e19245154748a6858dbad4b56673fa3))




## [1.0.0-beta.3](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-beta.2...@myparcel-pdk/checkout-delivery-options@1.0.0-beta.3) "@myparcel-pdk/checkout-delivery-options" (2024-03-14)


### Features

* **deps:** upgrade to new delivery options ([28c6c22](https://github.com/myparcelnl/js-pdk/commit/28c6c22fc2e13a3fe422a63e023b0b78b7637dd3))


### Bug Fixes

* **checkout:** fix unnecessary updates with delivery options 6.x ([fa87c31](https://github.com/myparcelnl/js-pdk/commit/fa87c3116358857e4a02cdf318bf02013a4bce1e))




## [1.0.0-beta.1](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-beta.0...@myparcel-pdk/checkout-delivery-options@1.0.0-beta.1) "@myparcel-pdk/checkout-delivery-options" (2024-03-13)

### Features

- **deps:** upgrade to new delivery options ([28c6c22](https://github.com/myparcelnl/js-pdk/commit/28c6c22fc2e13a3fe422a63e023b0b78b7637dd3))

## [1.0.0-beta.0](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.27...@myparcel-pdk/checkout-delivery-options@1.0.0-beta.0) "@myparcel-pdk/checkout-delivery-options" (2024-03-06)

### Bug Fixes

- **app-builder:** reorganize enums ([9a5ab23](https://github.com/myparcelnl/js-pdk/commit/9a5ab23ab1acd5d3255a3aa37ebe0bc94b4241e3))

## [1.0.0-alpha.41](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.40...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.41) "@myparcel-pdk/checkout-delivery-options" (2023-11-08)

### Features

- **checkout:** export more variables and types ([c1b4d08](https://github.com/myparcelnl/js-pdk/commit/c1b4d08aede0a80b187b657e6b500d37f54da541))

## [1.0.0-alpha.40](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.39...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.40) "@myparcel-pdk/checkout-delivery-options" (2023-11-02)

## [1.0.0-alpha.38](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.37...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.38) "@myparcel-pdk/checkout-delivery-options" (2023-10-30)

### Bug Fixes

- **checkout-delivery-options:** add debounce to events ([40f3030](https://github.com/myparcelnl/js-pdk/commit/40f30300f19e70927c8466aeef95c73686922780))

## [1.0.0-alpha.37](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.36...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.37) "@myparcel-pdk/checkout-delivery-options" (2023-10-30)

## [1.0.0-alpha.35](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.34...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.35) "@myparcel-pdk/checkout-delivery-options" (2023-10-13)

## [1.0.0-alpha.33](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.32...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.33) "@myparcel-pdk/checkout-delivery-options" (2023-10-09)

### Bug Fixes

- **checkout:** include address2 in delivery options ([#195](https://github.com/myparcelnl/js-pdk/issues/195)) ([b9590f4](https://github.com/myparcelnl/js-pdk/commit/b9590f4603054e08190c3b8befb0f184a375fc8e))

## [1.0.0-alpha.32](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.31...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.32) "@myparcel-pdk/checkout-delivery-options" (2023-10-03)

## [1.0.0-alpha.31](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.30...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.31) "@myparcel-pdk/checkout-delivery-options" (2023-09-14)

### Bug Fixes

- **checkout:** update checkout ([bd5df9a](https://github.com/myparcelnl/js-pdk/commit/bd5df9a03377b01ac62c9cc50025e5e246627edf))

## [1.0.0-alpha.27](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.26...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.27) "@myparcel-pdk/checkout-delivery-options" (2023-09-06)

## [1.0.0-alpha.22](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.21...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.22) "@myparcel-pdk/checkout-delivery-options" (2023-08-04)

## [1.0.0-alpha.20](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.19...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.20) "@myparcel-pdk/checkout-delivery-options" (2023-08-03)

## [1.0.0-alpha.18](https://github.com/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.17...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.18) "@myparcel-pdk/checkout-delivery-options" (2023-07-26)

### Bug Fixes

- **npm:** update repository
  field ([e940854](https://github.com/myparcelnl/js-pdk/commit/e940854ba1d99c0fcdada8b66f88a7c7e6060272))

## [1.0.0-alpha.16](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.15...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.16) "@myparcel-pdk/checkout-delivery-options" (2023-07-11)

## [1.0.0-alpha.14](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.13...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.14) "@myparcel-pdk/checkout-delivery-options" (2023-07-04)

## [1.0.0-alpha.13](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.12...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.13) "@myparcel-pdk/checkout-delivery-options" (2023-06-06)

## [1.0.0-alpha.12](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.11...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.12) "@myparcel-pdk/checkout-delivery-options" (2023-05-31)

### Bug Fixes

- **meta:** fix all ts
  errors ([dfa0bbb](https://github/myparcelnl/js-pdk/commit/dfa0bbb308c4863ce0fb4c9a0d55f2b5fa8fdb6c))

## [1.0.0-alpha.11](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.10...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.11) "@myparcel-pdk/checkout-delivery-options" (2023-05-26)

### Bug Fixes

- restore missing types ([903cfb9](https://github/myparcelnl/js-pdk/commit/903cfb95f161bb5b49fbb91c4f96a7e44c524db8))

## [1.0.0-alpha.10](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.9...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.10) "@myparcel-pdk/checkout-delivery-options" (2023-05-25)

## [1.0.0-alpha.9](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.8...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.9) "@myparcel-pdk/checkout-delivery-options" (2023-05-25)

### ⚠ BREAKING CHANGES

- change all packages so imports don't need /src anymore

### Bug Fixes

- **checkout-delivery-options:** stop rendering too
  early ([8c11fd2](https://github/myparcelnl/js-pdk/commit/8c11fd2da87c4ec86557b435f2126b67fc05b08f))

### Code Refactoring

- change all packages so imports don't need /src
  anymore ([892306b](https://github/myparcelnl/js-pdk/commit/892306bd3307fe8d5d011bbf6eb7654f7365347a))

## [1.0.0-alpha.8](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.7...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.8) "@myparcel-pdk/checkout-delivery-options" (2023-05-16)

### Bug Fixes

- **checkout-delivery-options:** fix hiding/showing based on shipping
  method ([03a07bf](https://github/myparcelnl/js-pdk/commit/03a07bfa77e8972a85938739b33cfc01c6b0cf2a))

## [1.0.0-alpha.7](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.6...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.7) "@myparcel-pdk/checkout-delivery-options" (2023-05-16)

### Bug Fixes

- **admin-core:** fix order ids not being passed to refresh orders
  action ([76f3a43](https://github/myparcelnl/js-pdk/commit/76f3a43130312fb25e72c95f2bfb3f04a96bd46a))

## [1.0.0-alpha.6](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.5...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.6) "@myparcel-pdk/checkout-delivery-options" (2023-05-09)

### Bug Fixes

- **checkout:** improve
  functionality ([8172f7b](https://github/myparcelnl/js-pdk/commit/8172f7b72182253b87a5ab611f1aa9807cc6e63c))

## [1.0.0-alpha.5](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.4...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.5) "@myparcel-pdk/checkout-delivery-options" (2023-05-04)

### Features

- **checkout:** improve checkout
  logic ([fb2a8bd](https://github/myparcelnl/js-pdk/commit/fb2a8bd4b9404cac0fe600526d85465e3a1ee5f9))

## [1.0.0-alpha.4](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.3...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.4) "@myparcel-pdk/checkout-delivery-options" (2023-04-20)

### Bug Fixes

- **checkout:** correct some settings
  variables ([c0bbf0f](https://github/myparcelnl/js-pdk/commit/c0bbf0ff2fc98c3815094ae77f26f75a3036dfbe))

## [1.0.0-alpha.3](https://github/myparcelnl/js-pdk/compare/@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.2...@myparcel-pdk/checkout-delivery-options@1.0.0-alpha.3) "@myparcel-pdk/checkout-delivery-options" (2023-04-20)

### Features

- add checkout packages ([ad1d9e1](https://github/myparcelnl/js-pdk/commit/ad1d9e1f027af9e6124f8266f64edc0509e22a9d))
