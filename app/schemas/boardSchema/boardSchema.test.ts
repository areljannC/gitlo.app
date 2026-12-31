import { describe, it, expect } from 'vitest';
import * as v from 'valibot';
import * as boardSchema from './boardSchema';

const t = (key: string) => key;

describe('Board Schema Validators', () => {
	it('validates and invalidates board IDs', () => {
		expect(v.safeParse(boardSchema.getIdValidator(t), 'valid-id').success).toBe(true);
		const result = v.safeParse(boardSchema.getIdValidator(t), '');
		expect(result.success).toBe(false);
		expect(result.issues![0].message).toContain('schemas.board.id.nonEmpty');
	});

	it('validates and invalidates board names', () => {
		expect(v.safeParse(boardSchema.getNameValidator(t), 'Valid Board Name').success).toBe(true);
		expect(v.safeParse(boardSchema.getNameValidator(t), '').success).toBe(false);
		expect(v.safeParse(boardSchema.getNameValidator(t), 'abc').success).toBe(false);
		expect(v.safeParse(boardSchema.getNameValidator(t), 'a'.repeat(33)).success).toBe(false);
	});

	it('validates optional descriptions and length', () => {
		expect(v.safeParse(boardSchema.getDescriptionValidator(t), 'A valid description').success).toBe(true);
		expect(v.safeParse(boardSchema.getDescriptionValidator(t), undefined).success).toBe(true);
		expect(v.safeParse(boardSchema.getDescriptionValidator(t), 'a'.repeat(129)).success).toBe(false);
	});

	it('validates tags and tag arrays', () => {
		expect(v.safeParse(boardSchema.getTagValidator(t), 'frontend').success).toBe(true);
		expect(v.safeParse(boardSchema.getTagValidator(t), undefined).success).toBe(true);
		expect(v.safeParse(boardSchema.getTagValidator(t), 'a').success).toBe(false);
		expect(v.safeParse(boardSchema.getTagValidator(t), 'a'.repeat(17)).success).toBe(false);
		expect(v.safeParse(boardSchema.getTagsValidator(t), ['dev', 'frontend']).success).toBe(true);
		expect(v.safeParse(boardSchema.getTagsValidator(t), ['ok', 'x']).success).toBe(false);
	});

	it('validates column counts and column ID arrays', () => {
		expect(v.safeParse(boardSchema.getColumnsValidator(t), 5).success).toBe(true);
		expect(v.safeParse(boardSchema.getColumnsValidator(t), 0).success).toBe(false);
		expect(v.safeParse(boardSchema.getColumnsValidator(t), 20).success).toBe(false);
		expect(v.safeParse(boardSchema.getColumnIdsValidator(t), ['a', 'b', 'c']).success).toBe(true);
		expect(v.safeParse(boardSchema.getColumnIdsValidator(t), []).success).toBe(false);
		expect(v.safeParse(boardSchema.getColumnIdsValidator(t), Array(17).fill('id')).success).toBe(false);
	});
});
