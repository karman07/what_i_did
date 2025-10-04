import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Astrology } from './schemas/astrology.schema';
import { CreateAstrologyDto } from './dto/create-astrology.dto';

@Injectable()
export class AstrologyService {
  constructor(
    @InjectModel(Astrology.name) private astrologyModel: Model<Astrology>,
  ) {}

  async create(dto: CreateAstrologyDto) {
    const created = new this.astrologyModel(dto);
    return created.save();
  }

  async findAll() {
    return this.astrologyModel.find().lean();
  }
}
