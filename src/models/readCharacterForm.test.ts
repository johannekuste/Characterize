// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { readCharacterForm } from './readCharacterForm';

describe('readCharacterForm', () => {
    it('Reads the identity fields from the form', () => {
        const form = document.createElement('form');

        const input = document.createElement('input');
        input.name = 'characterName';
        input.value = 'Test Character';

        form.append(input);

        const character = readCharacterForm(form);

        expect(character.identity.characterName)
            .toBe('Test Character');
    });

    it('Retains defaults for missing fields', () => {
        const form = document.createElement('form');
        const character = readCharacterForm(form);

        expect(character.identity.virtue).toBe('');
        expect(character.attributes.strength).toBe(1);
        expect(character.skills.athletics).toBe(0);
    });
});