<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';
import { useDataStore } from '~/stores';

const pf = prefixer('components.atoms.Buttons.LoadBoardButton.');
const { t } = useI18n();
const dataStore = useDataStore();
const isLoadingBoard = ref(false);
const fileInputRef = ref<HTMLInputElement | null>(null);

const handleLoadBoard = (): void => {
	isLoadingBoard.value = true;
	fileInputRef.value?.click();
};

const handleCancelFileSelection = (): void => {
	isLoadingBoard.value = false;
};

const handleSelectDirectory = async (event: Event): Promise<void> => {
	const files = (event.target as HTMLInputElement).files;
	if (!files || files.length === 0) {
		isLoadingBoard.value = false;
		return;
	}

	const file = files[0];
	try {
		const text = await file.text();
		const json = JSON.parse(text);
		await dataStore.loadBoard(json);
	} catch (error) {
		// TODO: Handle error more gracefully.
		alert(t(pf('invalidJson')));
	} finally {
		isLoadingBoard.value = false;
	}
};

const buttonClass = 'text-lg';
</script>

<template>
	<UButton :label="t(pf('label'))" :loading="isLoadingBoard" trailing :color="isLoadingBoard ? 'neutral' : 'primary'"
		size="md" :class="[buttonClass]" trailing-icon="heroicons:document-arrow-up-solid" @click="handleLoadBoard"
		:disabled="isLoadingBoard" />
	<input ref="fileInputRef" type="file" accept=".json" style="display: none"
		@change="handleSelectDirectory" @cancel="handleCancelFileSelection" />
</template>