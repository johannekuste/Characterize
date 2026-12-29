// @vitest-environment jsdom

import { describe, expect, it} from 'vitest';
import { createDefaultCharacter } from './defaultCharacter';
import { writeCharacterForm } from './writeCharacterForm';

describe('writeCharacterForm', ()=> {

    it('Writes Identity values into identity text fields', () => {
        const form = document.createElement('form');

        form.innerHTML = `
            <input name="characterName" type="text">
            <input name="virtue" type="text">
        `;

        const character = createDefaultCharacter();
        character.identity.characterName = "Test Character";
        character.identity.virtue = "Justice";

        writeCharacterForm(form, character);

        const name = form.elements.namedItem('characterName');
        const virtue = form.elements.namedItem('virtue');

        expect((name as HTMLInputElement).value).toBe('Test Character');
        expect((virtue as HTMLInputElement).value).toBe('Justice');
    });

    it('Selects correct attribute and skill dots', () => {
        const form = document.createElement('form');

        form.innerHTML = `
            <input type="radio" name="attributes.strength" value="1">
            <input type="radio" name="attributes.strength" value="3">
            <input type="radio" name="skills.athletics" value="0">
            <input type="radio" name="skills.athletics" value="2">
        `;

        const character = createDefaultCharacter();
        character.attributes.strength = 3;
        character.skills.athletics = 2;

        writeCharacterForm(form, character);

        const strength = form.querySelector<HTMLInputElement>('input[name="attributes.strength"][value="3"]',);
        const athletics = form.querySelector<HTMLInputElement>('input[name="skills.athletics"][value="2"]',);

        expect(strength?.checked).toBe(true);
        expect(athletics?.checked).toBe(true);
    });

    it('Clears previous dots filled when defaults are selected', ()=> {
        const form = document.createElement('form');

        form.innerHTML = `
            <input type="radio" name="skills.athletics" value="0">
            <input type="radio" name="skills.athletics" value="3">
        `;

        writeCharacterForm(form, createDefaultCharacter());

        const zero = form.querySelector<HTMLInputElement>('input[name="skills.athletics"][value="0"]');
        const three = form.querySelector<HTMLInputElement>('input[name="skills.athletics"][value="3"]');

        expect(zero?.checked).toBe(true);
        expect(three?.checked).toBe(false);
    });
});