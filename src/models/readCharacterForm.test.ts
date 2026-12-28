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

    it('Reads selected Attribute and Skill dots', () => {
        const form = document.createElement('form');

        form.innerHTML = `
            <input
                type="radio"
                name="attributes.strength"
                value="4"
                checked
            >
            <input
                type="radio"
                name="skills.athletics"
                value="3"
                checked
            >
        `;

        const character = readCharacterForm(form);

        expect(character.attributes.strength).toBe(4)
        expect(character.skills.athletics).toBe(3)
    });

    it('Retains defaults when no dots are selected', () => {
        const form = document.createElement('form');
        const character = readCharacterForm(form);

        expect(character.attributes.strength).toBe(1);
        expect(character.skills.athletics).toBe(0);
    });

    it('Rejects invalid ratings', () => {
        const form = document.createElement('form');

        form.innerHTML = `
            <input
                type="radio"
                name="attributes.strength"
                value="0"
                checked
            >
            <input
                type="radio"
                name="skills.athletics"
                value="6"
                checked
            >
        `;

        const character = readCharacterForm(form);

        expect(character.attributes.strength).toBe(1);
        expect(character.skills.athletics).toBe(0);
    });
});