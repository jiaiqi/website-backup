import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { VolunteerStatisticsEntity } from './entities/volunteer-statistics.entity';
import {
  CreateVolunteerStatisticsDto,
  UpdateVolunteerStatisticsDto,
  ListVolunteerStatisticsDto,
} from './dto/volunteer-statistics.dto';
import { ResultData } from 'src/common/utils/result';

@Injectable()
export class VolunteerStatisticsService {
  constructor(
    @InjectRepository(VolunteerStatisticsEntity)
    private readonly volunteerStatisticsRepository: Repository<VolunteerStatisticsEntity>,
  ) {}

  async create(dto: CreateVolunteerStatisticsDto, userName: string) {
    const entity = this.volunteerStatisticsRepository.create({
      ...dto,
      createBy: userName,
    });
    await this.volunteerStatisticsRepository.save(entity);
    return ResultData.ok();
  }

  async update(dto: UpdateVolunteerStatisticsDto, userName: string) {
    await this.volunteerStatisticsRepository.update(dto.id, {
      ...dto,
      updateBy: userName,
    });
    return ResultData.ok();
  }

  async delete(ids: number[]) {
    await this.volunteerStatisticsRepository.update(ids, {
      delFlag: '1',
    });
    return ResultData.ok();
  }

  async findOne(id: number) {
    const data = await this.volunteerStatisticsRepository.findOne({
      where: { id, delFlag: '0' },
    });
    return ResultData.ok(data);
  }

  async findList(query: ListVolunteerStatisticsDto) {
    const { pageNum = 1, pageSize = 10, statKey, statName, status } = query;

    const where: any = { delFlag: '0' };
    if (statKey) where.statKey = Like(`%${statKey}%`);
    if (statName) where.statName = Like(`%${statName}%`);
    if (status) where.status = status;

    const [list, total] = await this.volunteerStatisticsRepository.findAndCount({
      where,
      order: { sortOrder: 'ASC', createTime: 'DESC' },
      skip: (pageNum - 1) * pageSize,
      take: pageSize,
    });

    return ResultData.ok({
      list,
      total,
      pageNum,
      pageSize,
    });
  }

  async findAllForPortal() {
    const list = await this.volunteerStatisticsRepository.find({
      where: { delFlag: '0', status: '1' },
      order: { sortOrder: 'ASC' },
    });
    return ResultData.ok(list);
  }
}
