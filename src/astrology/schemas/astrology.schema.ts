import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Astrology extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  dateOfBirth: string;

  @Prop()
  timeOfBirth?: string;

  @Prop()
  placeOfBirth?: string;

  @Prop()
  text?: string;
}

export const AstrologySchema = SchemaFactory.createForClass(Astrology);
