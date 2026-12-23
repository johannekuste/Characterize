export interface CharacterIdentity {
    characterName: string;
    player: string;
    chronicle: string;
    virtue: string;
    vice: string;
    concept: string;
    archetype: string;
    faction: string;
    miscellaneous: string;
}

export type Rating = 0 | 1 | 2 | 3 | 4 | 5;

export type AttributeName =
 | 'intelligence'
 | 'wits'
 | 'resolve'
 | 'strength'
 | 'dexterity'
 | 'stamina'
 | 'presence'
 | 'manipulation'
 | 'composure';

 export type SkillName = 
 | 'academics'
 | 'computer'
 | 'crafts'
 | 'investigation'
 | 'medicine'
 | 'occult'
 | 'politics'
 | 'science'
 | 'athletics'
 | 'brawl'
 | 'drive'
 | 'firearms'
 | 'larceny'
 | 'stealth'
 | 'survival'
 | 'weaponry'
 | 'animalKen'
 | 'empathy'
 | 'expression'
 | 'intimidation'
 | 'persuasion'
 | 'socialize'
 | 'streetwise'
 | 'subterfuge';

export type Attributes = Record<AttributeName, Rating>;
export type Skills = Record<SkillName, Rating>;

export interface Character {
    identity: CharacterIdentity;
    attributes: Attributes;
    skills: Skills;
}

