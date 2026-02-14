import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RegisterQrcodeService } from './register-qrcode.service';
import {
  CreateRegisterQrcodeDto,
  UpdateRegisterQrcodeDto,
  ListRegisterQrcodeDto,
} from './dto/register-qrcode.dto';
import { User } from 'src/module/system/user/user.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@ApiTags('注册二维码管理')
@Controller('cms/register-qrcode')
export class RegisterQrcodeController {
  constructor(private readonly registerQrcodeService: RegisterQrcodeService) {}

  @ApiOperation({ summary: '新增注册二维码配置' })
  @Post()
  create(@Body() dto: CreateRegisterQrcodeDto, @User('userName') userName: string) {
    return this.registerQrcodeService.create(dto, userName);
  }

  @ApiOperation({ summary: '修改注册二维码配置' })
  @Put()
  update(@Body() dto: UpdateRegisterQrcodeDto, @User('userName') userName: string) {
    return this.registerQrcodeService.update(dto, userName);
  }

  @ApiOperation({ summary: '删除注册二维码配置' })
  @Delete(':ids')
  delete(@Param('ids') ids: string) {
    const idArray = ids.split(',').map(Number);
    return this.registerQrcodeService.delete(idArray);
  }

  @ApiOperation({ summary: '获取注册二维码配置详情' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.registerQrcodeService.findOne(Number(id));
  }

  @ApiOperation({ summary: '获取注册二维码配置列表' })
  @Get()
  findList(@Query() query: ListRegisterQrcodeDto) {
    return this.registerQrcodeService.findList(query);
  }

  @ApiOperation({ summary: '门户获取当前启用的注册二维码' })
  @Public()
  @Get('portal/active')
  findActiveForPortal() {
    return this.registerQrcodeService.findActiveForPortal();
  }
}
