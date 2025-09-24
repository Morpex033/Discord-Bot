import { Module } from '@nestjs/common';
import { DiscordBotModule } from './discord-bot/discord-bot.module';

@Module({
  imports: [DiscordBotModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
