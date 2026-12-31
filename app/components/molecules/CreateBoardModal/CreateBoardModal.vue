<script setup lang="ts">
import { reactive } from 'vue';
import * as v from 'valibot';
import { useI18n } from '#imports';
import { prefixer } from '~/shared/utils';
import * as boardSchema from '~/schemas/boardSchema';
import type { FormSubmitEvent } from '@nuxt/ui';

const props = defineProps({
	open: {
		type: Boolean,
		required: true
	},
});

const emit = defineEmits(['close', 'create']);

const pf = prefixer('components.molecules.CreateBoardModal.');
const { t } = useI18n();

const form = useTemplateRef('form');
const formSchema = v.object({
	name: boardSchema.getNameValidator(t),
	description: boardSchema.getDescriptionValidator(t),
	tag: boardSchema.getTagValidator(t),
	columns: boardSchema.getColumnsValidator(t)
});
const formState = reactive({
	name: '',
	description: undefined,
	tag: undefined,
	tags: new Set<string>(),
	columns: 3
});

const resetFormState = () => {
	formState.name = '';
	formState.description = undefined;
	formState.tag = undefined;
	formState.tags = new Set<string>();
	formState.columns = 3;
};

const handleCreateBoardTag = () => {
	form.value?.validate({ name: 'tag', silent: true });
	const result = v.safeParse(v.pipe(v.string(), v.trim(), v.minLength(2), v.maxLength(16)), formState.tag);
	if (result.success) {
		formState.tags.add(formState.tag!);
		formState.tag = undefined;
	}
};

const handleDeleteBoardTag = (tag: string) => {
	formState.tags.delete(tag);
};

const handleCloseCreateBoardModal = () => {
	resetFormState();
	emit('close');
};

const handleSubmitCreateBoard = () => {
	form.value?.submit();
};

const handleSubmit = (event: FormSubmitEvent<v.InferOutput<typeof formSchema>>) => {
	emit('create', {
		name: event.data.name,
		description: event.data.description,
		tags: [...formState.tags],
		columns: event.data.columns
	});
	resetFormState();
};
</script>

<template>
	<UModal :open="props.open" :dismissible="false" :close="false">
		<template #header>
			<div class="w-full flex justify-center">
				<h2 class="font-bold text-xl">{{ t(pf('title')) }}</h2>
			</div>
		</template>
		<template #body>
			<UForm ref="form" :schema="formSchema" :state="formState" class="w-full h-fit flex flex-col gap-4"
				@submit="handleSubmit">
				<UFormField name="name" :label="t(pf('name.label'))" :description="t(pf('name.description'))" size="lg">
					<UInput v-model="formState.name" type="text" :placeholder="t(pf('name.placeholder'))"
						class="w-full" />
				</UFormField>
				<UFormField name="description" :label="t(pf('description.label'))"
					:description="t(pf('description.description'))" size="lg">
					<UInput v-model="formState.description" type="text"
						:placeholder="t(pf('description.placeholder'))" class="w-full" />
				</UFormField>
				<UFormField name="tag" :label="t(pf('tags.label'))" :description="t(pf('tags.description'))"
					size="lg">
					<UInput v-model="formState.tag" type="text" :placeholder="t(pf('tags.placeholder'))"
						@keydown.enter.prevent="handleCreateBoardTag" class="w-full" />
				</UFormField>
				<div v-if="formState.tags.size > 0" class="flex flex-wrap gap-1">
					<Tag v-for="tag in formState.tags" :key="tag" :label="tag" deleteable
						@delete="handleDeleteBoardTag(tag)" />
				</div>
				<UFormField name="columns" :label="t(pf('columns.label'))" :description="t(pf('columns.description'))"
					size="lg">
					<UInput v-model="formState.columns" type="number" :placeholder="t(pf('columns.placeholder'))" class="w-full" />
				</UFormField>
			</UForm>
		</template>
		<template #footer>
			<CancelButton @cancel="handleCloseCreateBoardModal" />
			<UButton :label="t(pf('buttons.createBoard'))" color="primary" @click="handleSubmitCreateBoard" />
		</template>
	</UModal>
</template>
