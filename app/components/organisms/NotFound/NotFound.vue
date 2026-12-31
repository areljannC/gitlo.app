<script setup lang="ts">
import { useI18n, useHead, navigateTo } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.organisms.NotFound.');
const { t } = useI18n();

useHead({ title: t(pf('seo.title')) });

navigateTo('/');
</script>

<template>
	<div />
</template>