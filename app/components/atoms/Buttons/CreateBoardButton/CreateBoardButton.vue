<script setup lang="ts">
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.atoms.Buttons.CreateBoardButton.');
const { t } = useI18n();
const emit = defineEmits(['create']);

const handleCreate = () => {
	emit('create');
};

const buttonClass = 'text-lg';
const hoverEffectClass = 'hover:shadow-md hover:-translate-y-0.25 transition-transform duration-50 ease-in-out';
</script>

<template>
	<UButton :label="t(pf('label'))" color="secondary" size="md" :class="[buttonClass, hoverEffectClass]"
		trailing-icon="heroicons:plus-solid" @click="handleCreate" />
</template>