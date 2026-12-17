import type CharacterRepo from '../../common/repos/character.ts';
import type { ICharacter } from '../../common/types/character.ts';
import type { Region } from '../../common/types/wow.ts';
import CharacterAPI from '../api/character.ts';
import CharacterMapper from '../mappers/character.ts';
import { CharacterFields } from '../types.ts';

export default class RaiderIOCharacterRepo implements CharacterRepo {
  async getCharacter(name: string, realm: string, region: Region): Promise<ICharacter | undefined> {
    try {
      const charDTO = await CharacterAPI.getCharacter(name, realm, region, [
        CharacterFields.gear,
        CharacterFields.guild,
        CharacterFields.mythic_plus_scores_by_season,
      ]);

      return CharacterMapper.mapDTOtoICharacter(charDTO);
    } catch (err) {
      console.error('Failed to fetch character from Raider.io:', err);
      return undefined;
    }
  }
}
