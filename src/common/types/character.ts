import type { Region } from './wow.ts';

export interface ICharacter {
  name: string;
  race: string;
  class: string;
  activeSpec: string;
  gender: string;
  thumbnail: string;
  region: Region;
  realm: string;
  faction: string;
  profileUrl: string;
}
