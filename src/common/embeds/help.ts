import BaseEmbed from './base.ts';
import { commandDescriptions } from '../types/bot.ts';

export default class HelpEmbed extends BaseEmbed {
  constructor() {
    super('Kooz Bot Help');

    this.addFields(
      commandDescriptions.map((cmd) => ({
        name: cmd.command,
        value: cmd.description,
      })),
    );
  }
}
