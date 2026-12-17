import KoozBot from './KoozBot.ts';
import RaiderIOCharacterRepo from './RaiderIO/repos/character.ts';

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error('BOT_TOKEN environment variable is required');
}

const characterRepo = new RaiderIOCharacterRepo();
const bot = new KoozBot(characterRepo);

await bot.client.login(token);
