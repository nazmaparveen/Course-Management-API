import { IsString, IsOptional } from 'class-validator';

export class UpdateRecommendationDto {
  @IsOptional()
  @IsString()
  topic?: string;

  @IsOptional()
  @IsString()
  skill_level?: string;

  @IsOptional()
  @IsString()
  updated_by?: string;
}