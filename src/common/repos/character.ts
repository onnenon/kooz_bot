import type { ICharacter } from '../types/character.ts';
import type { Region } from '../types/wow.ts';

export default abstract class CharacterRepo {
  abstract getCharacter(
    name: string,
    realm: string,
    region: Region,
  ): Promise<ICharacter | undefined>;
}
