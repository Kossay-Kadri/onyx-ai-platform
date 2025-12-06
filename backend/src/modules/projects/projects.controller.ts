import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    Request,
    Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@ApiTags('Projects')
@Controller('projects')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ProjectsController {
    constructor(private readonly projectsService: ProjectsService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new project' })
    create(@Request() req, @Body() createProjectDto: CreateProjectDto) {
        return this.projectsService.create(req.user.id, createProjectDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all projects' })
    findAll(
        @Request() req,
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 20,
    ) {
        return this.projectsService.findAll(req.user.id, +page, +limit);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a specific project' })
    findOne(@Request() req, @Param('id') id: string) {
        return this.projectsService.findOne(id, req.user.id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a project' })
    update(
        @Request() req,
        @Param('id') id: string,
        @Body() updateProjectDto: UpdateProjectDto,
    ) {
        return this.projectsService.update(id, req.user.id, updateProjectDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a project' })
    remove(@Request() req, @Param('id') id: string) {
        return this.projectsService.remove(id, req.user.id);
    }
}
