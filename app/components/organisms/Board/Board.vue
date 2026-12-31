<script setup lang="ts">
import { computed, reactive, ref, useTemplateRef, watch } from 'vue';
import * as v from 'valibot';
import { useI18n, useHead, navigateTo } from '#imports';
import { prefixer } from '~/shared/utils';
import { useBoardsStore } from '~/stores';
import * as boardSchema from '~/schemas/boardSchema';
import type { FormSubmitEvent } from '@nuxt/ui';

const boardsStore = useBoardsStore();
const route = useRoute();

const boardId = route.params.id as string;
if (!boardsStore.isValidBoardId(route.params.id as string)) {
	navigateTo('/boards');
}

const pf = prefixer('components.organisms.Board.');
const { t } = useI18n();

const isEditBoardModalOpen = ref(false);
const isEditingBoardName = ref(false);
const board = computed(() => boardsStore.getBoardById(boardId)!);
const boardForm = useTemplateRef<HTMLFormElement>('boardForm');
const boardFormSchema = v.object({ name: boardSchema.getNameValidator(t) });
const boardFormState = reactive({ name: board.value.name });

useHead({ title: computed(() => t(pf('seo.title'), { boardName: board.value.name })) });

watch(board, updatedBoard => {
	boardFormState.name = updatedBoard.name;
});

const handleStartEditingBoardName = () => {
	isEditingBoardName.value = true;
};

const handleStopEditingBoardName = (event: KeyboardEvent) => {
	(event.target as HTMLInputElement).blur();
	isEditingBoardName.value = false;
	boardForm.value?.submit();
};

const handleSubmitBoardNameChanges = (event: FormSubmitEvent<v.InferOutput<typeof boardFormSchema>>) => {
	boardsStore.updateBoard(boardId, { name: event.data.name });
};

const handleOpenEditBoardModal = () => {
	isEditBoardModalOpen.value = true;
};

const handleCloseEditBoardModal = () => {
	isEditBoardModalOpen.value = false;
};
</script>

<template>
	<div class="w-screen h-screen flex flex-col items-center gap-4 p-4">
		<div class="w-fit min-w-68">
			<UForm ref="boardForm" :schema="boardFormSchema" :state="boardFormState"
				@submit="handleSubmitBoardNameChanges">
				<UFormField name="name" size="lg" :ui="{ error: 'text-center' }">
					<UInput v-model="boardFormState.name" type="text"
						:placeholder="t(pf('inputs.boardName.placeholder'))" color="secondary"
						:highlight="isEditingBoardName" class='w-full font-bold' size="xl"
						:variant="isEditingBoardName ? 'soft' : 'ghost'" :ui="{ base: 'text-2xl text-center' }"
						@focus="handleStartEditingBoardName" @blur="handleStopEditingBoardName"
						@keydown.enter.prevent="handleStopEditingBoardName" />
				</UFormField>
			</UForm>
		</div>
		<Columns :boardId="boardId" :columnIds="board.columnIds" />
	</div>

	<!-- action menu -->
	<ActionMenu>
		<ToggleArchivedColumnsButton />
		<ToggleArchivedCardsButton />
		<EditBoardButton @edit="handleOpenEditBoardModal" />
		<SaveBoardButton :boardId="boardId" :boardName="board.name" />
	</ActionMenu>

	<!-- modals -->
	<EditBoardModal :open="isEditBoardModalOpen" @close="handleCloseEditBoardModal" :boardId="boardId" />
	<ExpandedCardModal />
</template>