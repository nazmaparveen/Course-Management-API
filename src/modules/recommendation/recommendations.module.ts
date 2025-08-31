// src/modules/recommendation/recommendations.module.ts
import { Module } from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';
import { RecommendationsController } from './recommendations.controller';
import { PrismaService } from '../../prisma/prisma.service'; // Adjust path as needed

@Module({
  controllers: [RecommendationsController],
  providers: [RecommendationsService, PrismaService],
  exports: [RecommendationsService], // Export if needed by other modules
})
export class RecommendationsModule {}