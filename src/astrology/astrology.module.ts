import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Astrology, AstrologySchema } from './schemas/astrology.schema';
import { AstrologyService } from './astrology.service';
import { AstrologyController } from './astrology.controller';

@Module({
  imports: [MongooseModule.forFeature([{ name: Astrology.name, schema: AstrologySchema }])],
  controllers: [AstrologyController],
  providers: [AstrologyService],
  exports: [AstrologyService],
})
export class AstrologyModule {}
