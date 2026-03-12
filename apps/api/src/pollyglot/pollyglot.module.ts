import { Module } from '@nestjs/common';
import { PollyglotService } from './pollyglot.service';
import { OpenAiModule } from '../openai/openai.module'
@Module({
  providers: [PollyglotService]
  imports: [OpenAiModule]
})
export class PollyglotModule {}
