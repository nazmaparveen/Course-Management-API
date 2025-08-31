// // src/modules/recommendation/recommendations.controller.ts
// import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
// import { RecommendationsService } from './recommendations.service';
// import { CreateRecommendationDto } from './dto/create-recommendation.dto';
// import { UpdateRecommendationDto } from './dto/update-recommendation.dto';

// @Controller('api/recommendations')
// export class RecommendationsController {
//   constructor(private readonly recommendationsService: RecommendationsService) {}



//   // Find all
//   @Get()
//   findAll() {
//     return this.recommendationsService.findAll();
//   }

// }





import { Controller, Get, Post, Body } from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';

@Controller('recommendations')
export class RecommendationsController {
  constructor(private readonly recommendationsService: RecommendationsService) {}

  // Find all saved recommendations
  @Get()
  findAll() {
    return this.recommendationsService.findAll();
  }

  // AI-powered recommendations (mock Gemini API)
  @Post()
  async getRecommendations(
    @Body() preferences: { topics: string[]; skillLevel: string },
  ) {
    return this.recommendationsService.getRecommendations(preferences);
  }
}
