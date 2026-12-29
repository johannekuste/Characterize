import type {
    AttributeName,
    Character,
    CharacterIdentity,
    SkillName
} from './character';

/**
 * Identity properties defined in character.ts
 */
const identityFields: (keyof CharacterIdentity)[] = [
    'characterName',
    'player',
    'chronicle',
    'virtue',
    'vice',
    'concept',
    'archetype',
    'faction',
    'miscellaneous',
];

export function writeCharacterForm(
    form: HTMLFormElement,
    character: Character,
): void {

    // Fill all 9 Identity textfields
    for(const field of identityFields) {
        const control = form.elements.namedItem(field);

        if(control instanceof HTMLInputElement) {
            control.value = character.identity[field];
        }
    }

    // Obtain all radio button inputs in this form
    const radios = form.querySelectorAll<HTMLInputElement>(
        'input[type="radio"]',
    );

    // Fill attribute dots
    for (
        const name of Object.keys(character.attributes) as AttributeName[]
    ) {
        for ( const radio of radios ) {
            if(radio.name === `attributes.${name}`) {
                radio.checked = radio.value === String(character.attributes[name]);
            }
        }
    }

   // Fill skill dots
    for (
        const name of Object.keys(character.skills) as SkillName[]
    ) {
        for ( const radio of radios ) {
            if(radio.name === `skills.${name}`) {
                radio.checked = radio.value === String(character.skills[name]);
            }
        }
    }
}