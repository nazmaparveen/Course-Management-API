// backend/src/app.module.ts
import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';

import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { RecommendationsModule } from './modules/recommendation/recommendations.module';
import { CoursesModule } from './modules/courses/courses.module';

@Module({
  imports: [PrismaModule,AuthModule, UsersModule, RecommendationsModule,CoursesModule],
})
export class AppModule {}
