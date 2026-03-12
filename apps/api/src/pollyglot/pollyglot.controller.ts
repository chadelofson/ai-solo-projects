import { Controller, Post, Body, Get } from '@nestjs/common';
import { TranslateTextDto } from './pollyglot.dto'
import { PollyglotService } from './pollyglot.service'

@Controller('pollyglot')
export class PollyglotController {
  constructor(private readonly pollyglotService: PollyglotService) {}

  @Get('health')
  health() {
    return { ok: true }
  }

  @Post()
  translateText(@Body() translateTextDto: TranslateTextDto) {
    return this.pollyglotService.translate(translateTextDto);
  }
}
