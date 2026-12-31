<script setup lang="ts">
import { useI18n, useHead, navigateTo } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.organisms.Home.');
const { t } = useI18n();

useHead({ title: t(pf('seo.title')) });

const handleGoToBoards = () => {
	navigateTo('/boards');
};
</script>

<template>
	<UContainer class="w-screen h-screen flex flex-col justify-center items-center space-y-4">
		<h1 class="font-bold text-3xl">{{ t(pf('title')) }}</h1>
		<UButton :label="t(pf('buttons.viewBoards'))" color='secondary' @click="handleGoToBoards" class="text-lg" />
	</UContainer>
</template>