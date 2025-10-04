import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AstrologyModule } from './astrology/astrology.module';

const mongoUri = process.env.MONGO_URI || 'mongodb+srv://karmansingharora01:8813917626$Karman@cluster0.tazmedw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
if (!mongoUri) {
  throw new Error(
    'MONGO_URI environment variable is not set. Set MONGO_URI to your MongoDB connection string before starting the app.',
  );
}
if (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://')) {
  throw new Error(
    'MONGO_URI appears invalid. Connection string must start with "mongodb://" or "mongodb+srv://". If your password or other parts contain special characters, URL-encode them.',
  );
}

@Module({
  imports: [
    MongooseModule.forRoot(mongoUri, {
      // mongoose v6+ uses modern defaults
    }),
    AstrologyModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
