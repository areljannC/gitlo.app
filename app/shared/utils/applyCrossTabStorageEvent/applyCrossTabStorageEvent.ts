export type CrossTabStores = {
	boardsStore: {
		$patch: (payload: { boardIds: string[]; boardMap: Record<string, unknown> }) => void;
	};
	columnsStore: {
		$patch: (payload: { columnMap: Record<string, unknown> }) => void;
	};
	cardsStore: {
		$patch: (payload: { cardMap: Record<string, unknown> }) => void;
	};
};

export const applyCrossTabStorageEvent = (event: StorageEvent, stores: CrossTabStores): boolean => {
	if (!event.key || event.newValue === null) {
		if (event.key === 'boards') {
			stores.boardsStore.$patch({ boardIds: [], boardMap: {} });
			return true;
		}
		if (event.key === 'columns') {
			stores.columnsStore.$patch({ columnMap: {} });
			return true;
		}
		if (event.key === 'cards') {
			stores.cardsStore.$patch({ cardMap: {} });
			return true;
		}
		return false;
	}

	try {
		const value = JSON.parse(event.newValue);

		if (event.key === 'boards' && value && typeof value === 'object') {
			stores.boardsStore.$patch({
				boardIds: Array.isArray(value.boardIds) ? value.boardIds : [],
				boardMap: value.boardMap && typeof value.boardMap === 'object' ? value.boardMap : {}
			});
			return true;
		}

		if (event.key === 'columns' && value && typeof value === 'object') {
			stores.columnsStore.$patch({
				columnMap: value.columnMap && typeof value.columnMap === 'object' ? value.columnMap : {}
			});
			return true;
		}

		if (event.key === 'cards' && value && typeof value === 'object') {
			stores.cardsStore.$patch({
				cardMap: value.cardMap && typeof value.cardMap === 'object' ? value.cardMap : {}
			});
			return true;
		}
	} catch {
		return false;
	}

	return false;
};
