import { describe, expect, it, vi } from 'vite-plus/test';
import type CharacterRepo from '../../common/repos/character.ts';
import type { ICharacter } from '../../common/types/character.ts';
import { Regions } from '../../common/types/wow.ts';
import HandlerService from '../handler.ts';

const sampleCharacter: ICharacter = {
  name: 'Koozie',
  race: 'Orc',
  class: 'Warrior',
  activeSpec: 'Arms',
  gender: 'male',
  thumbnail: 'https://render.worldofwarcraft.com/us/character/avatar.jpg',
  region: Regions.US,
  realm: 'Shattered Hand',
  faction: 'horde',
  profileUrl: 'https://raider.io/characters/us/shattered-hand/Koozie',
};

describe('HandlerService', () => {
  it('returns a CharacterInfoEmbed for a valid #info command and normalizes realm underscores', async () => {
    const getCharacter = vi.fn().mockResolvedValueOnce(sampleCharacter);
    const repo: CharacterRepo = { getCharacter };
    const handler = new HandlerService(repo);

    const response = await handler.handleMessage('#info koozie shattered_hand');

    expect(getCharacter).toHaveBeenCalledWith('koozie', 'shattered-hand', Regions.US);
    expect(response.embed).toBeDefined();
    const json = response.embed!.toJSON();
    expect(json.title).toBe('Koozie Character Info');
    expect(json.footer?.text).toBe('Kooz Bot');
    expect(json.fields).toEqual([
      { name: 'Name', value: 'Koozie', inline: true },
      { name: 'Class', value: 'Warrior', inline: true },
      { name: 'Active Spec', value: 'Arms', inline: true },
      { name: 'Realm', value: 'Shattered Hand', inline: true },
    ]);
  });

  it('supports explicit region arguments (case-insensitive)', async () => {
    const getCharacter = vi.fn().mockResolvedValueOnce(sampleCharacter);
    const handler = new HandlerService({ getCharacter });

    await handler.handleMessage('#info koozie silvermoon EU');

    expect(getCharacter).toHaveBeenCalledWith('koozie', 'silvermoon', Regions.EU);
  });

  it('returns an error message for an invalid region', async () => {
    const getCharacter = vi.fn();
    const handler = new HandlerService({ getCharacter });

    const response = await handler.handleMessage('#info koozie area-52 mars');

    expect(getCharacter).not.toHaveBeenCalled();
    expect(response.message).toContain('Invalid region **mars**');
  });

  it('returns usage guidance when #info has too few arguments', async () => {
    const getCharacter = vi.fn();
    const handler = new HandlerService({ getCharacter });

    const response = await handler.handleMessage('#info koozie');

    expect(getCharacter).not.toHaveBeenCalled();
    expect(response.message).toBe('Invalid Info command, for correct usage type #help');
  });

  it('returns a not-found message when no character is returned', async () => {
    const getCharacter = vi.fn().mockResolvedValueOnce(undefined);
    const handler = new HandlerService({ getCharacter });

    const response = await handler.handleMessage('#info nobody shattered-hand');

    expect(response.message).toContain('No character returned');
  });

  it('returns a HelpEmbed for #help', async () => {
    const handler = new HandlerService({ getCharacter: vi.fn() });

    const response = await handler.handleMessage('#help');

    expect(response.embed).toBeDefined();
    const json = response.embed!.toJSON();
    expect(json.title).toBe('Kooz Bot Help');
    expect(json.footer?.text).toBe('Kooz Bot');
    expect(json.fields?.length).toBeGreaterThanOrEqual(2);
  });

  it('returns an invalid command message for unknown commands', async () => {
    const handler = new HandlerService({ getCharacter: vi.fn() });

    const response = await handler.handleMessage('#unknown');

    expect(response.message).toContain('Command: **#unknown** is invalid');
  });
});
