import { Client, Events, GatewayIntentBits } from 'discord.js';
import type CharacterRepo from './common/repos/character.ts';
import HandlerService from './services/handler.ts';

export default class KoozBot {
  static readonly prefix = '#';

  public client: Client;
  public handlerService: HandlerService;
  public characterRepo: CharacterRepo;

  constructor(characterRepo: CharacterRepo) {
    this.client = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
      ],
    });
    this.characterRepo = characterRepo;
    this.handlerService = new HandlerService(this.characterRepo);

    this.client.once(Events.ClientReady, (readyClient) => {
      console.log(`Ready as ${readyClient.user.tag}`);
    });

    this.client.on(Events.MessageCreate, async (message) => {
      if (message.author.bot) return;
      if (!message.content.startsWith(KoozBot.prefix)) return;
      if (!message.channel.isSendable()) return;

      try {
        const response = await this.handlerService.handleMessage(message.content);
        if (response.message) {
          await message.channel.send(response.message);
        }
        if (response.embed) {
          await message.channel.send({ embeds: [response.embed] });
        }
      } catch (err) {
        console.error('Failed to handle Discord message:', err);
      }
    });
  }
}
