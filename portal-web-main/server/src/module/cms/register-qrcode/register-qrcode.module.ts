import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegisterQrcodeService } from './register-qrcode.service';
import { RegisterQrcodeController } from './register-qrcode.controller';
import { RegisterQrcodeEntity } from './entities/register-qrcode.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RegisterQrcodeEntity])],
  controllers: [RegisterQrcodeController],
  providers: [RegisterQrcodeService],
  exports: [RegisterQrcodeService],
})
export class RegisterQrcodeModule {}
