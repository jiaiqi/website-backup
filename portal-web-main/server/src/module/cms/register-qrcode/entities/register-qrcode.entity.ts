import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('cms_register_qrcode')
export class RegisterQrcodeEntity {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column({ name: 'title', length: 200, comment: '页面标题' })
  title: string;

  @Column({ name: 'banner_image', length: 500, comment: '顶部横幅图片' })
  bannerImage: string;

  @Column({ name: 'qrcode_image', length: 500, comment: '二维码图片' })
  qrcodeImage: string;

  @Column({ name: 'description', length: 500, nullable: true, comment: '描述文字' })
  description: string;

  @Column({ name: 'background_color', length: 20, default: '#c41e3a', comment: '背景颜色' })
  backgroundColor: string;

  @Column({ name: 'sort_order', default: 0, comment: '排序' })
  sortOrder: number;

  @Column({ name: 'status', length: 1, default: '1', comment: '状态：0禁用 1启用' })
  status: string;

  @Column({ name: 'create_by', length: 64, default: '', comment: '创建者' })
  createBy: string;

  @CreateDateColumn({ name: 'create_time', type: 'datetime', precision: 6, comment: '创建时间' })
  createTime: Date;

  @Column({ name: 'update_by', length: 64, default: '', comment: '更新者' })
  updateBy: string;

  @UpdateDateColumn({ name: 'update_time', type: 'datetime', precision: 6, comment: '更新时间' })
  updateTime: Date;

  @Column({ name: 'del_flag', length: 1, default: '0', comment: '删除标志' })
  delFlag: string;
}
