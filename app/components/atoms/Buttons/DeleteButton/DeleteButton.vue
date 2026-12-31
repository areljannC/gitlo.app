<script setup lang="ts">
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.atoms.Buttons.DeleteButton.');
const { t } = useI18n();
const emit = defineEmits(['delete']);

const handleDelete = () => {
	emit('delete');
};
</script>

<template>
	<UButton :label="t(pf('label'))" color="error" variant="soft" @click="handleDelete" />
</template>