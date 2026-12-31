<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';
import { useDataStore } from '~/stores';

defineProps({
	boardId: {
		type: String,
		required: true
	}
});

const pf = prefixer('components.atoms.Buttons.SaveBoardButton.');
const { t } = useI18n();
const dataStore = useDataStore();
const isSavingBoard = ref(false);

const handleSaveBoard = async (boardId: string) => {
	isSavingBoard.value = true;
	try {
		await dataStore.saveBoard(boardId);
	} catch (error) {
		console.error('Failed to save board:', error);
	} finally {
		isSavingBoard.value = false;
	}
}

const buttonClass = 'text-lg';
</script>

<template>
	<UButton :label="t(pf('label'))" :loading="isSavingBoard" trailing :color="isSavingBoard ? 'neutral' : 'primary'"
		size="md" :class="[buttonClass]" trailing-icon="heroicons:document-arrow-down-solid"
		@click="handleSaveBoard(boardId)" :disabled="isSavingBoard" />
</template>