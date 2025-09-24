import { Module } from '@nestjs/common';
import { NecordModule } from 'necord';
import { config as dotenvConfig } from 'dotenv';
import { GatewayIntentBits } from 'discord.js';
import { BotCommands } from './bot-commands.handler';
import { WebSocket } from './socket/web-socket.gateway';

dotenvConfig({ path: '.env' });

@Module({
  imports: [
    NecordModule.forRoot({
      token: process.env.DISCORD_TOKEN as string,
      intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
    }),
  ],
  controllers: [],
  providers: [BotCommands, WebSocket],
})
export class DiscordBotModule {}
