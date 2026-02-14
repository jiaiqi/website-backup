import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';
import { PagingDto } from 'src/common/dto/index';

export class CreateVolunteerStarDto {
  @ApiProperty({ description: '志愿者姓名' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({ description: '头像图片' })
  @IsString()
  @IsOptional()
  avatar?: string;

  @ApiProperty({ description: '服务时长(小时)' })
  @IsNumber()
  serviceHours: number;

  @ApiPropertyOptional({ description: '个人详情链接' })
  @IsString()
  @IsOptional()
  profileUrl?: string;

  @ApiPropertyOptional({ description: '排序', default: 0 })
  @IsNumber()
  @IsOptional()
  sortOrder?: number;

  @ApiPropertyOptional({ description: '状态：0禁用 1启用', default: '1' })
  @IsString()
  @IsOptional()
  status?: string;
}

export class UpdateVolunteerStarDto extends CreateVolunteerStarDto {
  @ApiProperty({ description: 'ID' })
  @IsNumber()
  @IsNotEmpty()
  id: number;
}

export class ListVolunteerStarDto extends PagingDto {
  @ApiPropertyOptional({ description: '志愿者姓名' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: '状态：0禁用 1启用' })
  @IsString()
  @IsOptional()
  status?: string;
}

export class VolunteerStarResponseDto {
  @ApiProperty({ description: 'ID' })
  id: number;

  @ApiProperty({ description: '志愿者姓名' })
  name: string;

  @ApiProperty({ description: '头像图片' })
  avatar: string;

  @ApiProperty({ description: '服务时长(小时)' })
  serviceHours: number;

  @ApiProperty({ description: '个人详情链接' })
  profileUrl: string;

  @ApiProperty({ description: '排序' })
  sortOrder: number;

  @ApiProperty({ description: '状态' })
  status: string;

  @ApiProperty({ description: '创建时间' })
  createTime: Date;

  @ApiProperty({ description: '更新时间' })
  updateTime: Date;
}
