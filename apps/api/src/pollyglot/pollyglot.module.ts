import { Module } from '@nestjs/common';
import { PollyglotService } from './pollyglot.service';
import { PollyglotController } from './pollyglot.controller';
@Module({
  controllers: [PollyglotController],
  providers: [PollyglotService],
})
export class PollyglotModule {}
