<script setup lang="ts">
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.atoms.Buttons.CloseButton.');
const { t } = useI18n();
const emit = defineEmits(['close']);

const handleClose = () => {
	emit('close');
};
</script>

<template>
	<UButton :label="t(pf('label'))" color="neutral" variant="ghost" @click="handleClose" />
</template>