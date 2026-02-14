import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SiteConfigEntity } from './entities/site-config.entity';
import {
  CreateSiteConfigDto,
  UpdateSiteConfigDto,
  SiteConfigListDto,
} from './dto/site-config.dto';
import { ResultData } from 'src/common/utils/result';

@Injectable()
export class SiteConfigService {
  constructor(
    @InjectRepository(SiteConfigEntity)
    private siteConfigRepository: Repository<SiteConfigEntity>,
  ) {}

  async findList(query: SiteConfigListDto) {
    const { pageNum = 1, pageSize = 10, configKey, configName } = query;
    
    const queryBuilder = this.siteConfigRepository.createQueryBuilder('config');
    
    if (configKey) {
      queryBuilder.andWhere('config.configKey LIKE :configKey', { configKey: `%${configKey}%` });
    }
    
    if (configName) {
      queryBuilder.andWhere('config.configName LIKE :configName', { configName: `%${configName}%` });
    }
    
    queryBuilder.orderBy('config.sortOrder', 'ASC');
    
    const [list, total] = await queryBuilder
      .skip((pageNum - 1) * pageSize)
      .take(pageSize)
      .getManyAndCount();
    
    return {
      list,
      total,
      pageNum,
      pageSize,
    };
  }

  async findAll() {
    const configs = await this.siteConfigRepository.find({
      order: { sortOrder: 'ASC' },
    });

    const result = {
      siteIcp: '',
      sitePolice: '',
      siteCopyright: '',
      siteContact: '',
      siteContactUrl: '',
      siteComplaint: '',
      siteComplaintUrl: '',
      siteForum: '',
      siteForumUrl: '',
      siteDepartment: '',
      siteDepartmentUrl: '',
      siteMember: '',
      siteMemberUrl: '',
      siteOrganization: '',
      siteOrganizationUrl: '',
      qrcodeUrl: ''
    };

    configs.forEach(config => {
      const key = config.configKey;
      const value = config.configValue;
      switch (key) {
        case 'site_icp':
          result.siteIcp = value;
          break;
        case 'site_police':
          result.sitePolice = value;
          break;
        case 'site_copyright':
          result.siteCopyright = value;
          break;
        case 'site_contact':
          result.siteContact = value;
          break;
        case 'site_contact_url':
          result.siteContactUrl = value;
          break;
        case 'site_complaint':
          result.siteComplaint = value;
          break;
        case 'site_complaint_url':
          result.siteComplaintUrl = value;
          break;
        case 'site_forum':
          result.siteForum = value;
          break;
        case 'site_forum_url':
          result.siteForumUrl = value;
          break;
        case 'site_department':
          result.siteDepartment = value;
          break;
        case 'site_department_url':
          result.siteDepartmentUrl = value;
          break;
        case 'site_member':
          result.siteMember = value;
          break;
        case 'site_member_url':
          result.siteMemberUrl = value;
          break;
        case 'site_organization':
          result.siteOrganization = value;
          break;
        case 'site_organization_url':
          result.siteOrganizationUrl = value;
          break;
        case 'site_qrcode':
          result.qrcodeUrl = value;
          break;
      }
    });

    return ResultData.ok(result);
  }

  async getValue(key: string) {
    const config = await this.siteConfigRepository.findOne({
      where: { configKey: key },
    });
    
    return config?.configValue || '';
  }

  async findById(id: number) {
    const config = await this.siteConfigRepository.findOne({
      where: { configId: id },
    });
    
    if (!config) {
      throw new NotFoundException('配置不存在');
    }
    
    return config;
  }

  async create(dto: CreateSiteConfigDto) {
    const config = this.siteConfigRepository.create(dto);
    await this.siteConfigRepository.save(config);
    return config;
  }

  async update(dto: UpdateSiteConfigDto) {
    const { configId, ...updateData } = dto;
    
    const config = await this.findById(configId);
    
    Object.assign(config, updateData);
    await this.siteConfigRepository.save(config);
    return config;
  }

  async delete(id: number) {
    const config = await this.findById(id);
    await this.siteConfigRepository.remove(config);
    return { message: '删除成功' };
  }
}
