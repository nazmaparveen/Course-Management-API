import { IsString, IsOptional } from 'class-validator';

export class UpdateCourseDto {
  @IsString()
  uniqueId: string;  

  @IsOptional() @IsString()
  courseName?: string;

  @IsOptional() @IsString()
  courseCode?: string;

  @IsOptional() @IsString()
  universityCode?: string;

  @IsOptional() @IsString()
  universityName?: string;

  @IsOptional() @IsString()
  departmentSchool?: string;

  @IsOptional() @IsString()
  disciplineMajor?: string;

  @IsOptional() @IsString()
  courseLevel?: string;

  @IsOptional() @IsString()
  overviewDescription?: string;

  @IsOptional()
  isActive?: boolean;
}
