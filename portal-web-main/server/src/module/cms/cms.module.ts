import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

// Entities
import { ArticleEntity } from './article/entities/article.entity';
import { CategoryEntity } from './category/entities/category.entity';
import { SpecialEntity } from './special/entities/special.entity';
import { SpecialArticleEntity } from './special/entities/special-article.entity';
import { LinkEntity } from './link/entities/link.entity';
import { PageEntity } from './page/entities/page.entity';
import { QuickLinkEntity } from './quick-link/entities/quick-link.entity';
import { NoticeEntity } from './notice/entities/notice.entity';
import { FocusEntity } from './focus/entities/focus.entity';
import { FocusHistoryEntity } from './focus/entities/focus-history.entity';
import { SiteConfigEntity } from './config/entities/site-config.entity';
import { AboutSectionEntity } from './about/entities/about-section.entity';
import { AboutArticleEntity } from './about/entities/about-article.entity';
import { VisitLogEntity } from './statistics/entities/visit-log.entity';
import { StatisticsEntity } from './statistics/entities/statistics.entity';
import { NavigationEntity } from './navigation/entities/navigation.entity';
import { SpecialCategoryEntity } from './special-category/entities/special-category.entity';
import { VolunteerStatisticsEntity } from './volunteer-statistics/entities/volunteer-statistics.entity';
import { VolunteerStarEntity } from './volunteer-star/entities/volunteer-star.entity';
import { RegisterQrcodeEntity } from './register-qrcode/entities/register-qrcode.entity';

// Modules
import { ArticleModule } from './article/article.module';
import { CategoryModule } from './category/category.module';
import { SpecialModule } from './special/special.module';
import { LinkModule } from './link/link.module';
import { PageModule } from './page/page.module';
import { QuickLinkModule } from './quick-link/quick-link.module';
import { NoticeModule } from './notice/notice.module';
import { FocusModule } from './focus/focus.module';
import { PortalModule } from './portal/portal.module';
import { SiteConfigModule } from './config/site-config.module';
import { AboutModule } from './about/about.module';
import { StatisticsModule } from './statistics/statistics.module';
import { NavigationModule } from './navigation/navigation.module';
import { SpecialCategoryModule } from './special-category/special-category.module';
import { VolunteerStatisticsModule } from './volunteer-statistics/volunteer-statistics.module';
import { VolunteerStarModule } from './volunteer-star/volunteer-star.module';
import { RegisterQrcodeModule } from './register-qrcode/register-qrcode.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ArticleEntity,
      CategoryEntity,
      SpecialEntity,
      SpecialArticleEntity,
      LinkEntity,
      PageEntity,
      QuickLinkEntity,
      NoticeEntity,
      FocusEntity,
      FocusHistoryEntity,
      SiteConfigEntity,
      AboutSectionEntity,
      AboutArticleEntity,
      VisitLogEntity,
      StatisticsEntity,
      NavigationEntity,
      SpecialCategoryEntity,
      VolunteerStatisticsEntity,
      VolunteerStarEntity,
      RegisterQrcodeEntity,
    ]),
    ArticleModule,
    CategoryModule,
    SpecialModule,
    LinkModule,
    PageModule,
    QuickLinkModule,
    NoticeModule,
    FocusModule,
    PortalModule,
    SiteConfigModule,
    AboutModule,
    StatisticsModule,
    NavigationModule,
    SpecialCategoryModule,
    VolunteerStatisticsModule,
    VolunteerStarModule,
    RegisterQrcodeModule,
  ],
  exports: [ArticleModule, CategoryModule, SpecialModule, LinkModule, PageModule, QuickLinkModule, NoticeModule, FocusModule, PortalModule, SiteConfigModule, AboutModule, StatisticsModule, NavigationModule, SpecialCategoryModule, VolunteerStatisticsModule, VolunteerStarModule, RegisterQrcodeModule],
})
export class CmsModule {}
