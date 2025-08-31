import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';


@ApiTags()
@Controller('api/corses')
export class CoursesController {
constructor(private readonly service: CoursesService) {}


@Post()
@ApiOperation({ summary: 'Create a new course' })
@ApiResponse({ status: 201, description: 'Course created' })
create(@Body() dto: CreateCourseDto) {
return this.service.create(dto);
}


@Get()
@ApiOperation({ summary: 'List all courses' })
@ApiResponse({ status: 200, description: 'Array of courses' })
findAll() {
return this.service.findAll();
}


@Get()
findOne(@Param('uniqueId') uniqueId: string) {
  return this.service.findOne(uniqueId);
}

@Patch()
update(@Param('uniqueId') uniqueId: string, @Body() dto: UpdateCourseDto) {
  return this.service.update(uniqueId, dto);
}



@Delete()
remove(@Param('uniqueId') uniqueId: string) {
  return this.service.remove(uniqueId);
}

}