import { Injectable } from '@nestjs/common';
import {
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Client, TextChannel } from 'discord.js';
import { Server } from 'ws';

@WebSocketGateway({ cors: { origin: '*' }, path: '/ws' })
@Injectable()
export class WebSocket {
  @WebSocketServer()
  server: Server;

  constructor(private readonly client: Client) {}

  @SubscribeMessage('sendMessage')
  async HandleSendMessage(
    @MessageBody() data: { channelId: string; text: string },
  ) {
    const channel = await this.client.channels.fetch(data.channelId);
    if (channel) {
      await (channel as TextChannel).send(data.text);
    }
  }
}
