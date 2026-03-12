import OpenAI from 'openai'
import { Injectable } from '@nestjs/common';
import { OpenAiService } from '../openai/openai.service';

import { TranslateTextDto } from './pollyglot.dto';

@Injectable()
export class PollyglotService {
  constructor(private readonly openAiService: OpenAiService) { }

  async translate(translateTextDto: TranslateTextDto) {
    const messages: OpenAI.ChatCompletionMessageParam[] = [
      {
        role: "system",
        content: 'You are a translation engine.',
      },
      {
        role: 'user',
        content: `Translate the following text into ${translateTextDto.targetLanguage}: ${translateTextDto.text}`
      }
    ]

    const result = await this.openAiService.translate(messages)

    return {
      translatedText: result
    };
  }
}
