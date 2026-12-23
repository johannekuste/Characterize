import type { Character } from './character';

export function createDefaultCharacter (): Character {
    return {
        identity: {
            characterName: '',
            player: '',
            chronicle: '',
            virtue: '',
            vice: '',
            concept: '',
            archetype: '',
            faction: '',
            miscellaneous: '',
        },

        attributes: {
            intelligence: 1,
            wits: 1,
            resolve: 1,
            strength: 1, 
            dexterity: 1,
            stamina: 1,
            presence: 1,
            manipulation: 1,
            composure: 1,
        },

        skills: {
            academics: 0,
            computer: 0,
            crafts: 0,
            investigation: 0,
            medicine: 0,
            occult: 0,
            politics: 0,
            science: 0,
            athletics: 0,
            brawl: 0,
            drive: 0,
            firearms: 0,
            larceny: 0,
            stealth: 0,
            survival: 0,
            weaponry: 0,
            animalKen: 0,
            empathy: 0,
            expression: 0,
            intimidation: 0,
            persuasion: 0,
            socialize: 0,
            streetwise: 0,
            subterfuge: 0,
        },
    };
}