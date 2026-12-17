export const Regions = {
  US: 'us',
  EU: 'eu',
  TW: 'tw',
  KR: 'kr',
  CN: 'cn',
} as const;

export type Region = (typeof Regions)[keyof typeof Regions];

const VALID_REGIONS = new Set<string>(Object.values(Regions));

export function isRegion(value: string): value is Region {
  return VALID_REGIONS.has(value);
}

export const Factions = {
  HORDE: 'horde',
  ALLIANCE: 'alliance',
} as const;

export type Faction = (typeof Factions)[keyof typeof Factions];
