import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class OpenAiService {
  private client: OpenAI
  private model: string

  constructor(private configService: ConfigService) {
    this.client = new OpenAI({
      apiKey: this.configService.get<string>('AI_KEY'),
      baseURL: this.configService.get<string>('AI_URL')
    })

    this.model = this.configService.get<string>('AI_MODEL')
  }

  async translate(messages: OpenAI.ChatCompletionMessageParam[]) {
    const completion = await this.client.chat.completions.create({
      model: this.model,
      messages,
    })

    return completion.choices[0].message.content
  }

}
