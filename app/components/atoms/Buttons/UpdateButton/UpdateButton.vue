<script setup lang="ts">
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';

const pf = prefixer('components.atoms.Buttons.UpdateButton.');
const { t } = useI18n();
const emit = defineEmits(['update']);

const handleUpdate = () => {
	emit('update');
};
</script>

<template>
	<UButton :label="t(pf('label'))" color="primary" @click="handleUpdate" />
</template>