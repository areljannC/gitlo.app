import { applyCrossTabStorageEvent } from '~/shared/utils';
import { useBoardsStore } from '~/stores/boardsStoreV2';
import { useColumnsStore } from '~/stores/columnsStoreV2';
import { useCardsStore } from '~/stores/cardsStoreV2';

export default defineNuxtPlugin(() => {
	if (!import.meta.client) return;

	const boardsStore = useBoardsStore();
	const columnsStore = useColumnsStore();
	const cardsStore = useCardsStore();

	const handleStorage = (event: StorageEvent) => {
		applyCrossTabStorageEvent(event, { boardsStore, columnsStore, cardsStore });
	};

	window.addEventListener('storage', handleStorage);

	return () => {
		window.removeEventListener('storage', handleStorage);
	};
});
