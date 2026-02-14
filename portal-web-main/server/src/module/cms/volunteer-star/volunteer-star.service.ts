import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { VolunteerStarEntity } from './entities/volunteer-star.entity';
import {
  CreateVolunteerStarDto,
  UpdateVolunteerStarDto,
  ListVolunteerStarDto,
} from './dto/volunteer-star.dto';
import { ResultData } from 'src/common/utils/result';

@Injectable()
export class VolunteerStarService {
  constructor(
    @InjectRepository(VolunteerStarEntity)
    private readonly volunteerStarRepository: Repository<VolunteerStarEntity>,
  ) {}

  async create(dto: CreateVolunteerStarDto, userName: string) {
    const entity = this.volunteerStarRepository.create({
      ...dto,
      createBy: userName,
    });
    await this.volunteerStarRepository.save(entity);
    return ResultData.ok();
  }

  async update(dto: UpdateVolunteerStarDto, userName: string) {
    await this.volunteerStarRepository.update(dto.id, {
      ...dto,
      updateBy: userName,
    });
    return ResultData.ok();
  }

  async delete(ids: number[]) {
    await this.volunteerStarRepository.update(ids, {
      delFlag: '1',
    });
    return ResultData.ok();
  }

  async findOne(id: number) {
    const data = await this.volunteerStarRepository.findOne({
      where: { id, delFlag: '0' },
    });
    return ResultData.ok(data);
  }

  async findList(query: ListVolunteerStarDto) {
    const { pageNum = 1, pageSize = 10, name, status } = query;

    const where: any = { delFlag: '0' };
    if (name) where.name = Like(`%${name}%`);
    if (status) where.status = status;

    const [list, total] = await this.volunteerStarRepository.findAndCount({
      where,
      order: { sortOrder: 'ASC', serviceHours: 'DESC', createTime: 'DESC' },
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
    const list = await this.volunteerStarRepository.find({
      where: { delFlag: '0', status: '1' },
      order: { sortOrder: 'ASC', serviceHours: 'DESC' },
      take: 8,
    });
    return ResultData.ok(list);
  }
}
