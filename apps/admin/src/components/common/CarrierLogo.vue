<template>
  <PdkImage
    v-if="carrier.meta.logo_svg && carrier.meta.logo_svg !== failedLogo"
    :alt="carrier.human"
    :src="createAssetUrl(carrier.meta.logo_svg)"
    :title="carrier.human"
    width="20"
    @error="failedLogo = carrier.meta.logo_svg" />

  <span
    v-else
    v-text="carrier.human"></span>
</template>

<script lang="ts" setup>
import {ref} from 'vue';
import {type Carrier} from '@myparcel-dev/sdk';
import {createAssetUrl} from '../../utils';

defineProps<{carrier: Carrier}>();

const failedLogo = ref<string>();
</script>
