import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { RegisterQrcodeEntity } from './entities/register-qrcode.entity';
import {
  CreateRegisterQrcodeDto,
  UpdateRegisterQrcodeDto,
  ListRegisterQrcodeDto,
} from './dto/register-qrcode.dto';
import { ResultData } from 'src/common/utils/result';

@Injectable()
export class RegisterQrcodeService {
  constructor(
    @InjectRepository(RegisterQrcodeEntity)
    private readonly registerQrcodeRepository: Repository<RegisterQrcodeEntity>,
  ) {}

  async create(dto: CreateRegisterQrcodeDto, userName: string) {
    const entity = this.registerQrcodeRepository.create({
      ...dto,
      createBy: userName,
    });
    await this.registerQrcodeRepository.save(entity);
    return ResultData.ok();
  }

  async update(dto: UpdateRegisterQrcodeDto, userName: string) {
    await this.registerQrcodeRepository.update(dto.id, {
      ...dto,
      updateBy: userName,
    });
    return ResultData.ok();
  }

  async delete(ids: number[]) {
    await this.registerQrcodeRepository.update(ids, {
      delFlag: '1',
    });
    return ResultData.ok();
  }

  async findOne(id: number) {
    const data = await this.registerQrcodeRepository.findOne({
      where: { id, delFlag: '0' },
    });
    return ResultData.ok(data);
  }

  async findList(query: ListRegisterQrcodeDto) {
    const { pageNum = 1, pageSize = 10, title, status } = query;

    const where: any = { delFlag: '0' };
    if (title) where.title = Like(`%${title}%`);
    if (status) where.status = status;

    const [list, total] = await this.registerQrcodeRepository.findAndCount({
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

  async findActiveForPortal() {
    const data = await this.registerQrcodeRepository.findOne({
      where: { delFlag: '0', status: '1' },
      order: { sortOrder: 'ASC' },
    });
    return ResultData.ok(data);
  }
}
