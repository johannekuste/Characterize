import { describe, expect, it } from 'vitest';
import { createDefaultCharacter } from './defaultCharacter';

describe('createDefaultCharacter', () => {
    it('Initializes all attributes at one dot', () => {
        const character = createDefaultCharacter();

        expect(Object.values(character.attributes))
            .toHaveLength(9);

        expect(Object.values(character.attributes)
            .every((rating) => rating === 1)).toBe(true);
    });

    it('Initializes all skills at zero dots', () => {
        const character = createDefaultCharacter();

        expect(Object.values(character.skills))
            .toHaveLength(24);

        expect(Object.values(character.skills)
            .every((rating) => rating === 0)).toBe(true);
    });

    it('Initialize all identity fields as empty strings', () => {
        const character = createDefaultCharacter();

        expect(Object.values(character.identity))
            .toHaveLength(9);

        expect(Object.values(character.identity)
            .every((value) => value === '')).toBe(true);
    });

    it('Creates independent character instances', () => {
        const first = createDefaultCharacter();
        const second = createDefaultCharacter();

        first.identity.characterName = 'Test Character';
        first.attributes.strength = 3;

        expect(second.identity.characterName).toBe('');
        expect(second.attributes.strength).toBe(1);
    });
});