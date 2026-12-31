import { describe, it, expect } from 'vitest';
import * as v from 'valibot';
import * as columnSchema from './columnSchema';

const t = (key: string) => key;

describe('Column Schema Validators', () => {
	it('validates column IDs', () => {
		expect(v.safeParse(columnSchema.getIdValidator(t), 'valid-id').success).toBe(true);
		expect(v.safeParse(columnSchema.getIdValidator(t), undefined).success).toBe(false);
	});

	it('validates column names', () => {
		expect(v.safeParse(columnSchema.getNameValidator(t), 'Valid Column Name').success).toBe(true);
		const result = v.safeParse(columnSchema.getNameValidator(t), 'a'.repeat(33));
		expect(result.success).toBe(false);
		expect(result.issues![0].message).toContain('schemas.column.name.maxLength');
	});
});
