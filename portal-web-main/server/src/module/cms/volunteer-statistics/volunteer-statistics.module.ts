import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VolunteerStatisticsService } from './volunteer-statistics.service';
import { VolunteerStatisticsController } from './volunteer-statistics.controller';
import { VolunteerStatisticsEntity } from './entities/volunteer-statistics.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VolunteerStatisticsEntity])],
  controllers: [VolunteerStatisticsController],
  providers: [VolunteerStatisticsService],
  exports: [VolunteerStatisticsService],
})
export class VolunteerStatisticsModule {}
