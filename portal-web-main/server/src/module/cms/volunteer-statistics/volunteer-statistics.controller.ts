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
import { VolunteerStatisticsService } from './volunteer-statistics.service';
import {
  CreateVolunteerStatisticsDto,
  UpdateVolunteerStatisticsDto,
  ListVolunteerStatisticsDto,
} from './dto/volunteer-statistics.dto';
import { User } from 'src/module/system/user/user.decorator';
import { Public } from 'src/common/decorators/public.decorator';

@ApiTags('志愿者统计管理')
@Controller('cms/volunteer-statistics')
export class VolunteerStatisticsController {
  constructor(private readonly volunteerStatisticsService: VolunteerStatisticsService) {}

  @ApiOperation({ summary: '新增志愿者统计' })
  @Post()
  create(@Body() dto: CreateVolunteerStatisticsDto, @User('userName') userName: string) {
    return this.volunteerStatisticsService.create(dto, userName);
  }

  @ApiOperation({ summary: '修改志愿者统计' })
  @Put()
  update(@Body() dto: UpdateVolunteerStatisticsDto, @User('userName') userName: string) {
    return this.volunteerStatisticsService.update(dto, userName);
  }

  @ApiOperation({ summary: '删除志愿者统计' })
  @Delete(':ids')
  delete(@Param('ids') ids: string) {
    const idArray = ids.split(',').map(Number);
    return this.volunteerStatisticsService.delete(idArray);
  }

  @ApiOperation({ summary: '获取志愿者统计详情' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.volunteerStatisticsService.findOne(Number(id));
  }

  @ApiOperation({ summary: '获取志愿者统计列表' })
  @Get()
  findList(@Query() query: ListVolunteerStatisticsDto) {
    return this.volunteerStatisticsService.findList(query);
  }

  @ApiOperation({ summary: '门户获取志愿者统计列表' })
  @Public()
  @Get('portal/list')
  findAllForPortal() {
    return this.volunteerStatisticsService.findAllForPortal();
  }
}
