import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';
import { PagingDto } from 'src/common/dto/index';

export class CreateVolunteerStatisticsDto {
  @ApiProperty({ description: '统计项key' })
  @IsString()
  @IsNotEmpty()
  statKey: string;

  @ApiProperty({ description: '统计项名称' })
  @IsString()
  @IsNotEmpty()
  statName: string;

  @ApiProperty({ description: '统计值' })
  @IsNumber()
  statValue: number;

  @ApiPropertyOptional({ description: '单位' })
  @IsString()
  @IsOptional()
  unit?: string;

  @ApiPropertyOptional({ description: '排序', default: 0 })
  @IsNumber()
  @IsOptional()
  sortOrder?: number;

  @ApiPropertyOptional({ description: '状态：0禁用 1启用', default: '1' })
  @IsString()
  @IsOptional()
  status?: string;
}

export class UpdateVolunteerStatisticsDto extends CreateVolunteerStatisticsDto {
  @ApiProperty({ description: 'ID' })
  @IsNumber()
  @IsNotEmpty()
  id: number;
}

export class ListVolunteerStatisticsDto extends PagingDto {
  @ApiPropertyOptional({ description: '统计项key' })
  @IsString()
  @IsOptional()
  statKey?: string;

  @ApiPropertyOptional({ description: '统计项名称' })
  @IsString()
  @IsOptional()
  statName?: string;

  @ApiPropertyOptional({ description: '状态：0禁用 1启用' })
  @IsString()
  @IsOptional()
  status?: string;
}

export class VolunteerStatisticsResponseDto {
  @ApiProperty({ description: 'ID' })
  id: number;

  @ApiProperty({ description: '统计项key' })
  statKey: string;

  @ApiProperty({ description: '统计项名称' })
  statName: string;

  @ApiProperty({ description: '统计值' })
  statValue: number;

  @ApiProperty({ description: '单位' })
  unit: string;

  @ApiProperty({ description: '排序' })
  sortOrder: number;

  @ApiProperty({ description: '状态' })
  status: string;

  @ApiProperty({ description: '创建时间' })
  createTime: Date;

  @ApiProperty({ description: '更新时间' })
  updateTime: Date;
}
