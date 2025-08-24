import { Controller, Get } from '@nestjs/common';
import { Greeting } from '@myorg/types';

@Controller('hello')
export class HelloController {
  @Get('./')
  getHello(): Greeting {
    return { message: 'Hello from Nest!' };
  }
}