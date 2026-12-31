import { describe, it, expect, vi } from 'vitest';
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime';
import NotFoundPage from './NotFound.vue';

const { navigateToSpy } = vi.hoisted(() => ({
	navigateToSpy: vi.fn()
}));

mockNuxtImport('useI18n', () => () => useNuxtApp().$i18n); // https://www.answeroverflow.com/m/1309618469200855162

describe('NotFound', () => {
	it('should go to `/` page on mount', async () => {
		mockNuxtImport('navigateTo', () => navigateToSpy);
		await mountSuspended(NotFoundPage);
		expect(navigateToSpy).toBeCalledWith('/');
	});
});
