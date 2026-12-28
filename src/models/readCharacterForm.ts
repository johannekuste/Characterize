import type { Character, CharacterIdentity} from './character';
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

export function readCharacterForm (
    form: HTMLFormElement,
): Character {
    const data = new FormData(form);
    const character = createDefaultCharacter();

    for(const field of identityFields) {
        const value = data.get(field);

         character.identity[field] = typeof value === 'string' ? value : '';
    }

    return character;
}