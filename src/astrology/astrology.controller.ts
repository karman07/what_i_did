import { Body, Controller, Get, Post } from '@nestjs/common';
import { AstrologyService } from './astrology.service';
import { CreateAstrologyDto } from './dto/create-astrology.dto';

@Controller('astrology')
export class AstrologyController {
  constructor(private readonly astrologyService: AstrologyService) {}

  @Post()
  create(@Body() dto: CreateAstrologyDto) {
    return this.astrologyService.create(dto);
  }

  @Get()
  findAll() {
    return this.astrologyService.findAll();
  }
}
