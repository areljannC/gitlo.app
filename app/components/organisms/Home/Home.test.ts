import { describe, it, expect, vi } from 'vitest';
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime';
import HomePage from './Home.vue';

const { navigateToSpy } = vi.hoisted(() => ({
	navigateToSpy: vi.fn()
}));

mockNuxtImport('useI18n', () => () => useNuxtApp().$i18n); // https://www.answeroverflow.com/m/1309618469200855162

describe('HomePage', () => {
	it('should go to `/boards` page when clicking the view boards button', async () => {
		mockNuxtImport('navigateTo', () => navigateToSpy);
		const wrapper = await mountSuspended(HomePage);
		const viewBoardsButton = wrapper.get('button');
		await viewBoardsButton.trigger('click');
		expect(navigateToSpy).toBeCalledWith('/boards');
	});
});
