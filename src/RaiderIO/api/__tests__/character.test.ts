import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import { Regions } from '../../../common/types/wow.ts';
import { CharacterFields } from '../../types.ts';
import CharacterAPI from '../character.ts';

describe('CharacterAPI', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getCharacter', () => {
    it('fetches character data from the Raider.io API with query parameters', async () => {
      const payload = { name: 'Koozie', realm: 'Shattered Hand' };
      const fetchMock = vi
        .spyOn(globalThis, 'fetch')
        .mockResolvedValueOnce(new Response(JSON.stringify(payload), { status: 200 }));

      const result = await CharacterAPI.getCharacter('koozie', 'shattered-hand', Regions.US, [
        CharacterFields.gear,
        CharacterFields.guild,
      ]);

      expect(fetchMock).toHaveBeenCalledWith(
        'https://raider.io/api/v1/characters/profile?region=us&realm=shattered-hand&name=koozie&fields=gear%2Cguild',
      );
      expect(result).toEqual(payload);
    });

    it('defaults region to US and omits fields when not provided', async () => {
      const payload = { name: 'Koozie' };
      const fetchMock = vi
        .spyOn(globalThis, 'fetch')
        .mockResolvedValueOnce(new Response(JSON.stringify(payload), { status: 200 }));

      await CharacterAPI.getCharacter('koozie', 'shattered-hand');

      expect(fetchMock).toHaveBeenCalledWith(
        'https://raider.io/api/v1/characters/profile?region=us&realm=shattered-hand&name=koozie',
      );
    });

    it('throws an error when the Raider.io API responds with a non-OK status', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
        new Response('Not Found', { status: 404 }),
      );

      await expect(
        CharacterAPI.getCharacter('missing', 'shattered-hand', Regions.US),
      ).rejects.toThrow('Raider.io API request failed with status 404');
    });
  });
});
