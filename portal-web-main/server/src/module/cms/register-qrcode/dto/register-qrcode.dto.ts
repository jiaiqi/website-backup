import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';
import { PagingDto } from 'src/common/dto/index';

export class CreateRegisterQrcodeDto {
  @ApiPropertyOptional({ description: '二维码图片' })
  @IsString()
  @IsOptional()
  qrcodeImage?: string;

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
  @ApiPropertyOptional({ description: '状态：0禁用 1启用' })
  @IsString()
  @IsOptional()
  status?: string;
}

export class RegisterQrcodeResponseDto {
  @ApiProperty({ description: 'ID' })
  id: number;

  @ApiProperty({ description: '二维码图片' })
  qrcodeImage: string;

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
