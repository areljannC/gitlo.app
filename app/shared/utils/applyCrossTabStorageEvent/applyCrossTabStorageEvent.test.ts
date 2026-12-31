import { describe, expect, it, vi } from 'vitest';
import { applyCrossTabStorageEvent } from './applyCrossTabStorageEvent';

const createStores = () => ({
	boardsStore: { $patch: vi.fn() },
	columnsStore: { $patch: vi.fn() },
	cardsStore: { $patch: vi.fn() }
});

describe('applyCrossTabStorageEvent', () => {
	it('patches board data', () => {
		const stores = createStores();
		const event = { key: 'boards', newValue: JSON.stringify({ boardIds: ['board-1'], boardMap: { 'board-1': { id: 'board-1' } } }) } as StorageEvent;

		expect(applyCrossTabStorageEvent(event, stores)).toBe(true);
		expect(stores.boardsStore.$patch).toHaveBeenCalledWith({
			boardIds: ['board-1'],
			boardMap: { 'board-1': { id: 'board-1' } }
		});
	});

	it('patches column and card data', () => {
		const stores = createStores();
		const columnsEvent = { key: 'columns', newValue: JSON.stringify({ columnMap: { 'column-1': { id: 'column-1' } } }) } as StorageEvent;
		const cardsEvent = { key: 'cards', newValue: JSON.stringify({ cardMap: { 'card-1': { id: 'card-1' } } }) } as StorageEvent;

		applyCrossTabStorageEvent(columnsEvent, stores);
		applyCrossTabStorageEvent(cardsEvent, stores);

		expect(stores.columnsStore.$patch).toHaveBeenCalledWith({ columnMap: { 'column-1': { id: 'column-1' } } });
		expect(stores.cardsStore.$patch).toHaveBeenCalledWith({ cardMap: { 'card-1': { id: 'card-1' } } });
	});

	it('clears a store when its localStorage key is removed', () => {
		const stores = createStores();

		expect(applyCrossTabStorageEvent({ key: 'boards', newValue: null } as StorageEvent, stores)).toBe(true);
		expect(stores.boardsStore.$patch).toHaveBeenCalledWith({ boardIds: [], boardMap: {} });
	});

	it('ignores unrelated or invalid storage events', () => {
		const stores = createStores();

		expect(applyCrossTabStorageEvent({ key: 'settings', newValue: '{}' } as StorageEvent, stores)).toBe(false);
		expect(applyCrossTabStorageEvent({ key: 'boards', newValue: '{invalid' } as StorageEvent, stores)).toBe(false);
		expect(stores.boardsStore.$patch).not.toHaveBeenCalled();
	});
});
