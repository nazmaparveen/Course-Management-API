import { Injectable } from '@nestjs/common';
// import { PrismaService } from 'src/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { PrismaService } from '../../prisma/prisma.service';
// import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  // Create
  async create(dto: CreateCourseDto) {
    return this.prisma.course.create({
      data: dto,
    });
  }

  // Find all
  async findAll() {
    return this.prisma.course.findMany();
  }

  // Find one
async findOne(uniqueId: string) {
  return this.prisma.course.findUnique({
    where: { uniqueId },
  });
}

async update(uniqueId: string, dto: UpdateCourseDto) {
  return this.prisma.course.update({
    where: { uniqueId },
    data: {
      courseName: dto.courseName,
      courseCode: dto.courseCode,
      universityCode: dto.universityCode,
      universityName: dto.universityName,
      departmentSchool: dto.departmentSchool,
      disciplineMajor: dto.disciplineMajor,
      courseLevel: dto.courseLevel,
      overviewDescription: dto.overviewDescription,
      isActive: dto.isActive,
    },
  });
}




async remove(uniqueId: string) {
  return this.prisma.course.delete({
    where: { uniqueId },
  });
}

}
