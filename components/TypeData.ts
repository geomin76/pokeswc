export const types = [
  {
    "name": "Normal",
    "color": "#aaaa99"
  },
  {
    "name": "Fire",
    "color": "#ff4422"
  },
  {
    "name": "Water",
    "color": "#3499fe"
  },
  {
    "name": "Electric",
    "color": "#ffcc33"
  },
  {
    "name": "Grass",
    "color": "#77cc55"
  },
  {
    "name": "Ice",
    "color": "#65ccff"
  },
  {
    "name": "Fighting",
    "color": "#bb5545"
  },
  {
    "name": "Poison",
    "color": "#aa5699"
  },
  {
    "name": "Ground",
    "color": "#dcbb55"
  },
  {
    "name": "Flying",
    "color": "#8899ff"
  },
  {
    "name": "Psychic",
    "color": "#ff5699"
  },
  {
    "name": "Bug",
    "color": "#aabb23"
  },
  {
    "name": "Rock",
    "color": "#bbaa66"
  },
  {
    "name": "Ghost",
    "color": "#6666bb"
  },
  {
    "name": "Dragon",
    "color": "#7766ee"
  },
  {
    "name": "Dark",
    "color": "#775544"
  },
  {
    "name": "Steel",
    "color": "#aaaabb"
  },
  {
    "name": "Fairy",
    "color": "#ee99ee"
  },
];

type TypeChart = {
  [A in string]?: Partial<Record<string, number>>;
};

// A single type’s defense effectiveness map
type DefenseMap = Partial<Record<string, number>>;

export const typeChart: TypeChart = {
  Normal: {
    Fighting: 2, Ghost: 0
  },
  Fire: {
    Fire: 0.5, Water: 2, Grass: 0.5, Ice: 0.5,
    Ground: 2, Bug: 0.5, Rock: 2,
    Steel: 0.5, Fairy: 0.5
  },
  Water: {
    Fire: 0.5, Water: 0.5, Electric: 2, Grass: 2,
    Ice: 0.5, Steel: 0.5
  },
  Electric: {
    Electric: 0.5, Grass: 0.5, Ground: 2,
    Flying: 0.5, Steel: 0.5
  },
  Grass: {
    Fire: 2, Water: 0.5, Electric: 0.5, Grass: 0.5,
    Ice: 2, Poison: 2, Ground: 0.5, Flying: 2,
    Bug: 2
  },
  Ice: {
    Fire: 2, Water: 0.5, Ice: 0.5,
    Fighting: 2, Ground: 2, Flying: 2,
    Rock: 2, Steel: 2
  },
  Fighting: {
    Flying: 2, Psychic: 2,
    Bug: 0.5, Rock: 0.5, Dark: 0.5,
    Steel: 2, Fairy: 2
  },
  Poison: {
    Grass: 0.5, Fighting: 0.5, Poison: 0.5,
    Ground: 2, Psychic: 2, Bug: 0.5,
    Fairy: 0.5
  },
  Ground: {
    Water: 2, Electric: 0, Grass: 2, Ice: 2,
    Poison: 0.5, Rock: 0.5
  },
  Flying: {
    Electric: 2, Grass: 0.5, Ice: 2,
    Fighting: 0.5, Ground: 0, Bug: 0.5,
    Rock: 2
  },
  Psychic: {
    Fighting: 0.5, Psychic: 0.5,
    Bug: 2, Ghost: 2, Dark: 2
  },
  Bug: {
    Fire: 2, Grass: 0.5, Fighting: 0.5,
    Ground: 0.5, Flying: 2, Rock: 2
  },
  Rock: {
    Normal: 0.5, Fire: 0.5, Water: 2, Grass: 2,
    Fighting: 2, Poison: 0.5, Ground: 2,
    Flying: 0.5, Steel: 2
  },
  Ghost: {
    Normal: 0, Fighting: 0,
    Poison: 0.5, Bug: 0.5,
    Ghost: 2, Dark: 2
  },
  Dragon: {
    Fire: 0.5, Water: 0.5, Electric: 0.5,
    Grass: 0.5, Ice: 2, Dragon: 2,
    Fairy: 2
  },
  Dark: {
    Fighting: 2, Psychic: 0,
    Bug: 2, Ghost: 0.5,
    Dark: 0.5, Fairy: 2
  },
  Steel: {
    Normal: 0.5, Fire: 2, Grass: 0.5,
    Ice: 0.5, Fighting: 2, Poison: 0,
    Ground: 2, Flying: 0.5, Psychic: 0.5,
    Bug: 0.5, Rock: 0.5, Dragon: 0.5,
    Steel: 0.5, Fairy: 0.5
  },
  Fairy: {
    Fighting: 0.5, Poison: 2,
    Bug: 0.5, Dragon: 0,
    Dark: 0.5, Steel: 2
  }
};

// Combine two defense maps (multiplying values)
const combineTypes = (type1: DefenseMap | undefined, type2: DefenseMap | undefined): DefenseMap => {
  const result: DefenseMap = {};

  if (type1 == undefined || type2 == undefined) {
    return {}
  }

  // Collect all attacking types
  const keys = new Set<string>([...(Object.keys(type1) as string[]), ...(Object.keys(type2) as string[])]);

  for (const key of keys) {
    const val1 = type1[key] ?? 1;
    const val2 = type2[key] ?? 1;
    result[key] = val1 * val2;
  }

  return result;
};

export const attackMutiplier = (types: string[]) => {
  // just one type is specified
  if (types.length == 1) {
    const type: string = types[0]
    return typeChart[type]
  }
  // two types are selected
  else if (types.length == 2) {
    const type1: string = types[0]
    const type2: string = types[1]
    return combineTypes(typeChart[type1], typeChart[type2])
  }
  // otherwise, nothing is selected
  return {}
}
