// // src/modules/recommendation/recommendations.service.ts
// import { Injectable, NotFoundException } from '@nestjs/common';
// import { PrismaService } from '../../prisma/prisma.service'; // Adjust path as needed
// import { CreateRecommendationDto } from './dto/create-recommendation.dto';
// import { UpdateRecommendationDto } from './dto/update-recommendation.dto';

// @Injectable()
// export class RecommendationsService {
//   constructor(private prisma: PrismaService) {}

//   // Temporary type assertion to fix Prisma issue
//   private get recommendationModel() {
//     return (this.prisma as any).recommendation;
//   }

 

//   // Find all (exclude soft-deleted)
//   async findAll() {
//     return this.recommendationModel.findMany({
//       where: { deleted_at: null },
//       orderBy: { created_at: 'desc' },
//     });
//   }
// }






import { Injectable } from '@nestjs/common';
// import { GoogleGenerativeAI } from "@google/generative-ai"; // Uncomment if real Gemini API is available

@Injectable()
export class RecommendationsService {
  // Find all (exclude soft-deleted)
  async findAll() {
    // Example: Prisma call (if using DB)
    // return this.recommendationModel.findMany({
    //   where: { deleted_at: null },
    //   orderBy: { created_at: 'desc' },
    // });

    // Mock response (fallback if no DB)
    return [
      { id: 1, course: 'NestJS Fundamentals', provider: 'Udemy', level: 'Beginner' },
      { id: 2, course: 'Advanced React Patterns', provider: 'Coursera', level: 'Intermediate' },
    ];
  }

  // Gemini AI course recommendation (mock for assessment)
  async getRecommendations(preferences: { topics: string[]; skillLevel: string }) {
    // 🔑 Placeholder for Gemini API Key
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'your-gemini-api-key-here';

    // --- Simulated Gemini AI call ---
    // In a real case, you'd use:
    // const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    // const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    // const prompt = `Recommend online courses for topics: ${preferences.topics.join(", ")} at ${preferences.skillLevel} level`;
    // const result = await model.generateContent(prompt);

    // --- Mock response (for assessment/demo) ---
    return {
      preferences,
      recommendations: [
        { title: 'Full-Stack Web Development with React & Node.js', provider: 'Coursera', level: preferences.skillLevel },
        { title: 'Data Structures & Algorithms in JavaScript', provider: 'Udemy', level: preferences.skillLevel },
        { title: 'Machine Learning Basics with Python', provider: 'edX', level: 'Beginner' },
      ],
      note: 'This is a mock response. Replace with real Gemini API integration when API access is available.',
    };
  }
}
