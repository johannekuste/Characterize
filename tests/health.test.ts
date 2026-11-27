import { describe, expect, it } from 'vitest';
import { calculateHealth } from '../src/rules/health'

describe('Calculate health', () => {
    it('Calculates Size 5 + Stamina 2', () => {
        expect(calculateHealth(5, 2)).toBe(7);
    });

    it('Update health when stamina increases', () => {
        expect(calculateHealth(5, 3)).toBe(8);
    });

    it('Supports larger character sizes', () => {
        expect(calculateHealth(6,4)).toBe(10);
    });

    it('Supports tinier character sizes', () => {
        expect(calculateHealth(3,3)).toBe(6);
    });
});