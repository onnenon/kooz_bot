import { describe, expect, it } from 'vite-plus/test';
import { Regions } from '../../../common/types/wow.ts';
import type { CharacterDTO } from '../../types.ts';
import CharacterMapper from '../character.ts';

describe('CharacterMapper', () => {
  it('maps a Raider.io CharacterDTO to ICharacter', () => {
    const dto: CharacterDTO = {
      name: 'Koozie',
      race: 'Orc',
      class: 'Warrior',
      active_spec_name: 'Arms',
      active_spec_role: 'DPS',
      gender: 'male',
      faction: 'horde',
      achievement_points: 12000,
      honorable_kills: 500,
      thumbnail_url: 'https://render.worldofwarcraft.com/us/character/avatar.jpg',
      region: Regions.US,
      realm: 'Shattered Hand',
      profile_url: 'https://raider.io/characters/us/shattered-hand/Koozie',
      profile_banner: 'hordebanner1',
    };

    expect(CharacterMapper.mapDTOtoICharacter(dto)).toEqual({
      name: 'Koozie',
      race: 'Orc',
      class: 'Warrior',
      activeSpec: 'Arms',
      gender: 'male',
      thumbnail: 'https://render.worldofwarcraft.com/us/character/avatar.jpg',
      region: Regions.US,
      faction: 'horde',
      profileUrl: 'https://raider.io/characters/us/shattered-hand/Koozie',
      realm: 'Shattered Hand',
    });
  });
});
