import BaseEmbed from './base.ts';
import type { ICharacter } from '../types/character.ts';

export default class CharacterInfoEmbed extends BaseEmbed {
  constructor(character: ICharacter) {
    super(`${character.name} Character Info`);

    if (character.profileUrl) {
      this.setURL(character.profileUrl);
    }

    if (character.thumbnail) {
      this.setThumbnail(character.thumbnail);
    }

    this.addFields(
      { name: 'Name', value: character.name, inline: true },
      { name: 'Class', value: character.class, inline: true },
      { name: 'Active Spec', value: character.activeSpec, inline: true },
      { name: 'Realm', value: character.realm, inline: true },
    );
  }
}
