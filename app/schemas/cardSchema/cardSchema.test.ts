import { describe, it, expect } from 'vitest';
import * as v from 'valibot';
import * as cardSchema from './cardSchema';

const t = (key: string) => key;

describe('Card Schema Validators', () => {
	it('validates card IDs', () => {
		expect(v.safeParse(cardSchema.getIdValidator(t), 'valid-id').success).toBe(true);
		expect(v.safeParse(cardSchema.getIdValidator(t), undefined).success).toBe(false);
	});

	it('validates card names', () => {
		expect(v.safeParse(cardSchema.getNameValidator(t), 'Valid Card Name').success).toBe(true);
		const result = v.safeParse(cardSchema.getNameValidator(t), 'a'.repeat(65));
		expect(result.success).toBe(false);
		expect(result.issues![0].message).toContain('schemas.card.name.maxLength');
	});
});
