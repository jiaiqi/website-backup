import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';
import { PagingDto } from 'src/common/dto/index';

export class CreateRegisterQrcodeDto {
  @ApiProperty({ description: '页面标题' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: '顶部横幅图片' })
  @IsString()
  @IsNotEmpty()
  bannerImage: string;

  @ApiProperty({ description: '二维码图片' })
  @IsString()
  @IsNotEmpty()
  qrcodeImage: string;

  @ApiPropertyOptional({ description: '描述文字' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ description: '背景颜色', default: '#c41e3a' })
  @IsString()
  @IsOptional()
  backgroundColor?: string;

  @ApiPropertyOptional({ description: '排序', default: 0 })
  @IsNumber()
  @IsOptional()
  sortOrder?: number;

  @ApiPropertyOptional({ description: '状态：0禁用 1启用', default: '1' })
  @IsString()
  @IsOptional()
  status?: string;
}

export class UpdateRegisterQrcodeDto extends CreateRegisterQrcodeDto {
  @ApiProperty({ description: 'ID' })
  @IsNumber()
  @IsNotEmpty()
  id: number;
}

export class ListRegisterQrcodeDto extends PagingDto {
  @ApiPropertyOptional({ description: '页面标题' })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({ description: '状态：0禁用 1启用' })
  @IsString()
  @IsOptional()
  status?: string;
}

export class RegisterQrcodeResponseDto {
  @ApiProperty({ description: 'ID' })
  id: number;

  @ApiProperty({ description: '页面标题' })
  title: string;

  @ApiProperty({ description: '顶部横幅图片' })
  bannerImage: string;

  @ApiProperty({ description: '二维码图片' })
  qrcodeImage: string;

  @ApiProperty({ description: '描述文字' })
  description: string;

  @ApiProperty({ description: '背景颜色' })
  backgroundColor: string;

  @ApiProperty({ description: '排序' })
  sortOrder: number;

  @ApiProperty({ description: '状态' })
  status: string;

  @ApiProperty({ description: '创建时间' })
  createTime: Date;

  @ApiProperty({ description: '更新时间' })
  updateTime: Date;
}
