<script setup lang="ts">
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.atoms.Buttons.UnarchiveButton.');
const { t } = useI18n();
const emit = defineEmits(['unarchive']);

const handleUnarchive = () => {
	emit('unarchive');
};
</script>

<template>
	<UButton :label="t(pf('label'))" color="secondary" variant="ghost" @click="handleUnarchive" />
</template>