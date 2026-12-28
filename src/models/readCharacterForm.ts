import type {
    AttributeName,
    Character,
    CharacterIdentity,
    Rating,
    SkillName
} from './character';

import { createDefaultCharacter } from './defaultCharacter';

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


/**
 * Conver HTML dot values into numeric ratings
 *
 * Missing values retain defaults
 */
function readRating(
    value: FormDataEntryValue | null,
    fallback: Rating,
    minimum: number,
): Rating {
    // FormData can return null if no dots are selected
    // File entries are rejectedbecause ratings must be text (??)
    if(typeof value !== 'string' || value.trim() === '') {
        return fallback;
    }

    // HTML values are strings
    const number = Number(value);

    // Reject fractions & values below minimum
    // and ratings above 5 dots
    if(
        !Number.isInteger(number) ||
        number < minimum ||
        number > 5
    ) {
        return fallback;
    }

    return number as Rating;
}

export function readCharacterForm (
    form: HTMLFormElement,
): Character {
    const data = new FormData(form);
    const character = createDefaultCharacter();

    // Read all 9 identity fields
    for(const field of identityFields) {
        const value = data.get(field);

         character.identity[field] = typeof value === 'string' ? value : '';
    }

    // Read all 9 attributes
    for(
        const name of Object.keys(character.attributes) as AttributeName[]
    ) {
        character.attributes[name] = readRating(
            data.get(`attributes.${name}`),
            character.attributes[name],
            1,
        );
    }

    // Read all 24 skills
    for(
        const name of Object.keys(character.skills) as SkillName[]
    ) {
        character.skills[name] = readRating(
            data.get(`skills.${name}`),
            character.skills[name],
            0,
        );
    }

    return character;
}