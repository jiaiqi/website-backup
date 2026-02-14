import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VolunteerStarService } from './volunteer-star.service';
import { VolunteerStarController } from './volunteer-star.controller';
import { VolunteerStarEntity } from './entities/volunteer-star.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VolunteerStarEntity])],
  controllers: [VolunteerStarController],
  providers: [VolunteerStarService],
  exports: [VolunteerStarService],
})
export class VolunteerStarModule {}
