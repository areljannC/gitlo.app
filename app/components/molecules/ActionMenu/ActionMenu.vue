<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import { onClickOutside } from '@vueuse/core';

const isOpen = ref(false);
const handleOpenMenu = () => {
	isOpen.value = true;
}
const handleCloseMenu = () => {
	isOpen.value = false;
}

const target = useTemplateRef<HTMLElement>('target');
onClickOutside(target, () => {
	if (isOpen.value) {
		handleCloseMenu();
	}
});

const buttonClass = 'text-lg rounded-full';
const hoverEffectClass = 'hover:shadow-md hover:-translate-y-0.25 transition-transform duration-50 ease-in-out';
</script>

<template>
	<div ref="target" class="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 flex flex-col gap-4 justify-end items-end">
		<UButton v-if="!isOpen" color="secondary" size="xl" :class="[buttonClass, hoverEffectClass]"
			trailing-icon="heroicons:squares-plus" @click="handleOpenMenu" />
		<div v-if="isOpen" class="w-[calc(100vw-2rem)] max-w-80 flex flex-col gap-4 items-stretch">
			<ToggleThemeButton class="w-full h-14" />
			<div class="w-full flex flex-col gap-4 [&>*]:w-full [&>*]:min-h-14 [&>button]:h-14">
				<slot />
			</div>
		</div>
		<UButton v-if="isOpen" color="secondary" size="xl" :class="[buttonClass, hoverEffectClass]"
			trailing-icon="heroicons:x-mark-solid" @click="handleCloseMenu" />
	</div>
</template>