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
import { VolunteerStarService } from './volunteer-star.service';
import {
  CreateVolunteerStarDto,
  UpdateVolunteerStarDto,
  ListVolunteerStarDto,
} from './dto/volunteer-star.dto';
import { User } from 'src/module/system/user/user.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@ApiTags('志愿者之星管理')
@Controller('cms/volunteer-star')
export class VolunteerStarController {
  constructor(private readonly volunteerStarService: VolunteerStarService) {}

  @ApiOperation({ summary: '新增志愿者之星' })
  @Post()
  create(@Body() dto: CreateVolunteerStarDto, @User('userName') userName: string) {
    return this.volunteerStarService.create(dto, userName);
  }

  @ApiOperation({ summary: '修改志愿者之星' })
  @Put()
  update(@Body() dto: UpdateVolunteerStarDto, @User('userName') userName: string) {
    return this.volunteerStarService.update(dto, userName);
  }

  @ApiOperation({ summary: '删除志愿者之星' })
  @Delete(':ids')
  delete(@Param('ids') ids: string) {
    const idArray = ids.split(',').map(Number);
    return this.volunteerStarService.delete(idArray);
  }

  @ApiOperation({ summary: '获取志愿者之星详情' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.volunteerStarService.findOne(Number(id));
  }

  @ApiOperation({ summary: '获取志愿者之星列表' })
  @Get()
  findList(@Query() query: ListVolunteerStarDto) {
    return this.volunteerStarService.findList(query);
  }

  @ApiOperation({ summary: '门户获取志愿者之星列表' })
  @Public()
  @Get('portal/list')
  findAllForPortal() {
    return this.volunteerStarService.findAllForPortal();
  }
}
