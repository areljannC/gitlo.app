<script setup lang="ts">
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.atoms.Buttons.CancelButton.');
const { t } = useI18n();
const emit = defineEmits(['cancel']);

const handleCancel = () => {
	emit('cancel');
};
</script>

<template>
	<UButton :label="t(pf('label'))" color="error" variant="soft" @click="handleCancel" />
</template>