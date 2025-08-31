import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateRecommendationDto {
  @IsString()
  @IsNotEmpty()
  topic: string;

  @IsString()
  @IsNotEmpty()
  skill_level: string;

  @IsOptional()
  @IsString()
  created_by?: string;
}