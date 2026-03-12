import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getData(): { message: string } {
    return { message: 'Welcom to the Scrimba AI Engineering Path API' };
  }
}
