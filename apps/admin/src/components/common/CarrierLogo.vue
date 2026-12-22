<template>
  <PdkImage
    v-if="carrier.meta.logo_svg"
    :alt="carrier.human"
    :src="createAssetUrl(carrier.meta.logo_svg)"
    :title="carrier.human"
    width="20" />

  <span
    v-else
    v-text="carrier.human"></span>
</template>

<script lang="ts" setup>
import {type Carrier} from '@myparcel-dev/sdk';
import {createAssetUrl} from '../../utils';

defineProps<{carrier: Carrier}>();
</script>
