<script setup lang="ts">
import { computed } from 'vue';
import { useColorMode, useI18n } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.atoms.Buttons.ToggleThemeButton.');
const { t } = useI18n();
const colorMode = useColorMode();
const icon = computed(() => colorMode.value === 'light' ? 'heroicons:moon-solid' : 'heroicons:sun-solid');
const toggleTheme = () => {
	const nextTheme = colorMode.preference === 'dark' ? 'light' : 'dark';
	colorMode.preference = nextTheme;
	colorMode.value = nextTheme;
}

const buttonClass = 'text-lg';
const hoverEffectClass = 'hover:shadow-md hover:-translate-y-0.25 transition-transform duration-50 ease-in-out';
</script>

<template>
	<UButton :label="t(pf('label'))" color="secondary" size="md" :class="[buttonClass, hoverEffectClass]" :trailing-icon="icon"
		@click="toggleTheme" />
</template>