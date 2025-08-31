import { IsString, IsNotEmpty, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCourseDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  uniqueId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseName: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseCode: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  universityCode: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  universityName: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  departmentSchool: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  disciplineMajor: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseLevel: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  overviewDescription: string;

  @ApiProperty()
  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;
}