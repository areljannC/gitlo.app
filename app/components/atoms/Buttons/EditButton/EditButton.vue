<script setup lang="ts">
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.atoms.Buttons.EditButton.');
const { t } = useI18n();
const emit = defineEmits(['edit']);

const handleEdit = () => {
	emit('edit');
};
</script>

<template>
	<UButton :label="t(pf('label'))" color="secondary" @click="handleEdit" />
</template>