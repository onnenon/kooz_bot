import type CharacterRepo from '../common/repos/character.ts';
import { Command } from '../common/types/bot.ts';
import { isRegion, Regions } from '../common/types/wow.ts';
import { Embeds } from '../common/embeds/index.ts';
import type { EmbedResponse, MessageResponse } from '../types.ts';

export default class HandlerService {
  characterRepo: CharacterRepo;

  constructor(characterRepo: CharacterRepo) {
    this.characterRepo = characterRepo;
  }

  public async handleMessage(message: Readonly<string>): Promise<MessageResponse> {
    const splitMessage = message.trim().split(/\s+/);
    const cmd = splitMessage.shift();

    switch (cmd) {
      case Command.INFO:
        return this.handleCharacterInfo(splitMessage);
      case Command.HELP:
        return this.handleHelp();
      default:
        return {
          message: `Command: **${cmd ?? ''}** is invalid, for a list of commands type: **#help**`,
        };
    }
  }

  public async handleCharacterInfo(splitMessage: Readonly<string[]>): Promise<MessageResponse> {
    if (splitMessage.length < 2 || splitMessage.length > 3) {
      return { message: 'Invalid Info command, for correct usage type #help' };
    }

    const name = splitMessage[0];
    const realm = splitMessage[1].replaceAll('_', '-');
    const rawRegion = splitMessage[2]?.toLowerCase() ?? Regions.US;

    if (!isRegion(rawRegion)) {
      return {
        message: `Invalid region **${splitMessage[2]}**. Valid regions: ${Object.values(Regions).join(', ')}`,
      };
    }

    const character = await this.characterRepo.getCharacter(name, realm, rawRegion);

    if (!character) {
      return {
        message: 'No character returned with given name. Check your spelling and try again.',
      };
    }

    return { embed: new Embeds.CharacterInfoEmbed(character) };
  }

  public async handleHelp(): Promise<EmbedResponse> {
    return { embed: new Embeds.HelpEmbed() };
  }
}
