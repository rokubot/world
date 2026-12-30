export const ARCHETYPE_DEFINITIONS = Object.freeze([
  {
    id: 'warrior',
    name: 'Warrior',
    title: 'Augmenter',
    tagline: 'Frontline Vanguard',
    weapon: 'Mana-Infused Greatsword',
    description: 'Channel mechanical mana through reinforced plate to deliver devastating close-range greatsword strikes.',
    stats: [
      { label: 'Power', value: 92 },
      { label: 'Defense', value: 88 },
      { label: 'Range', value: 30 }
    ],
    abilities: ['Strike', 'Heavy Strike', 'Dodge']
  },
  {
    id: 'mage',
    name: 'Mage',
    title: 'Conjurer',
    tagline: 'Arcane Tactician',
    weapon: 'Crystal Conjurer Staff',
    description: 'Command orbiting mana crystals and long-range arcane bursts to control the battlefield from afar.',
    stats: [
      { label: 'Power', value: 90 },
      { label: 'Defense', value: 54 },
      { label: 'Range', value: 96 }
    ],
    abilities: ['Energy Bolt', 'Wind Push', 'Ember Burst']
  }
])

export const ARCHETYPE_IDS = new Set(ARCHETYPE_DEFINITIONS.map(({ id }) => id))

export function getArchetypeDefinition(id) {
  return ARCHETYPE_DEFINITIONS.find(archetype => archetype.id === id) ?? null
}
