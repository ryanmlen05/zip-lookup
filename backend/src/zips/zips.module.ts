import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Zip } from './zip.entity';
import { ZipsController } from './zips.controller';
import { ZipsService } from './zips.service';

@Module({
  imports: [TypeOrmModule.forFeature([Zip])],
  controllers: [ZipsController],
  providers: [ZipsService],
})
export class ZipsModule {}