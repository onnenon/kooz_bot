import { Regions } from '../../common/types/wow.ts';
import type { Region } from '../../common/types/wow.ts';
import type { CharacterDTO, CharacterField } from '../types.ts';

export default class CharacterAPI {
  static readonly baseURL = 'https://raider.io/api/v1/characters/profile';

  static async getCharacter(
    name: string,
    realm: string,
    region: Region = Regions.US,
    fields?: readonly CharacterField[],
  ): Promise<CharacterDTO> {
    const params = new URLSearchParams({
      region,
      realm,
      name,
    });

    if (fields && fields.length > 0) {
      params.set('fields', fields.join(','));
    }

    const url = `${CharacterAPI.baseURL}?${params.toString()}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Raider.io API request failed with status ${response.status}`);
    }

    return (await response.json()) as CharacterDTO;
  }
}
