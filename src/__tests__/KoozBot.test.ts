import { Events, GatewayIntentBits } from 'discord.js';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';
import KoozBot from '../KoozBot.ts';

describe('KoozBot', () => {
  let bot: KoozBot | undefined;

  afterEach(async () => {
    if (bot) {
      await bot.client.destroy();
      bot = undefined;
    }
  });

  it('initializes a Discord client with required intents and event listeners', () => {
    bot = new KoozBot({ getCharacter: vi.fn() });

    expect(KoozBot.prefix).toBe('#');
    expect(bot.client.options.intents.has(GatewayIntentBits.Guilds)).toBe(true);
    expect(bot.client.options.intents.has(GatewayIntentBits.GuildMessages)).toBe(true);
    expect(bot.client.options.intents.has(GatewayIntentBits.MessageContent)).toBe(true);
    expect(bot.client.listenerCount(Events.ClientReady)).toBe(1);
    expect(bot.client.listenerCount(Events.MessageCreate)).toBe(1);
  });
});
