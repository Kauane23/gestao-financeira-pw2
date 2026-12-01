import { Controller, Get, Render } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  @Render('inicial')
  getInicial(): object {
    return { titulo: 'Home' };
  }
}
