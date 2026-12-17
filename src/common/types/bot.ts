export const Command = {
  INFO: '#info',
  HELP: '#help',
} as const;

export type CommandValue = (typeof Command)[keyof typeof Command];

export const commandDescriptions = [
  {
    command: 'INFO',
    description: '#info <character> <realm> [region]',
  },
  {
    command: 'HELP',
    description: '#help',
  },
] as const;
