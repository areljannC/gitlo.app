<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';
import { useDataStore } from '~/stores';

const props = defineProps({
	boardId: {
		type: String,
		required: true
	},
	boardName: {
		type: String,
		default: ''
	}
});

const pf = prefixer('components.atoms.Buttons.SaveBoardButton.');
const { t } = useI18n();
const dataStore = useDataStore();
const isSavingBoard = ref(false);

const handleSaveBoard = async (boardId: string, fileName?: string) => {
	isSavingBoard.value = true;
	try {
		if (fileName) {
			await dataStore.saveBoard(boardId, fileName);
		} else {
			await dataStore.saveBoard(boardId);
		}
	} catch (error) {
		console.error('Failed to save board:', error);
	} finally {
		isSavingBoard.value = false;
	}
}

const handleSaveBoardAs = async (boardId: string, boardName: string) => {
	const fileName = window.prompt(t(pf('saveAsPrompt')), boardName);
	if (fileName?.trim()) {
		await handleSaveBoard(boardId, fileName.trim());
	}
};

const buttonClass = 'text-lg';
</script>

<template>
	<div class="w-full flex flex-col gap-2 [&>button]:w-full [&>button]:h-14 [&>button]:min-h-14">
		<UButton :label="t(pf('label'))" :loading="isSavingBoard" trailing :color="isSavingBoard ? 'neutral' : 'primary'"
			size="md" :class="[buttonClass, 'w-full']" trailing-icon="heroicons:document-arrow-down-solid"
			@click="handleSaveBoard(props.boardId)" :disabled="isSavingBoard" />
		<UButton :label="t(pf('saveAsLabel'))" :color="isSavingBoard ? 'neutral' : 'secondary'"
			size="md" :class="[buttonClass, 'w-full']" trailing-icon="heroicons:document-arrow-down-solid"
			@click="handleSaveBoardAs(props.boardId, props.boardName)" :disabled="isSavingBoard" />
	</div>
</template>