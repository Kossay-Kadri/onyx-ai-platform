import {
    Controller,
    Get,
    Post,
    Delete,
    Body,
    Param,
    Query,
    UseGuards,
    Request,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { StudyPacksService } from './study-packs.service';
import { CreateStudyPackDto } from './dto/create-study-pack.dto';

@ApiTags('Study Packs')
@Controller('study-packs')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class StudyPacksController {
    constructor(private studyPacksService: StudyPacksService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new study pack' })
    async create(@Request() req, @Body() dto: CreateStudyPackDto) {
        return this.studyPacksService.create(req.user.id, dto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all study packs for current user' })
    async findAll(
        @Request() req,
        @Query('page') page = 1,
        @Query('limit') limit = 20,
    ) {
        return this.studyPacksService.findByUser(req.user.id, +page, +limit);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a specific study pack' })
    async findOne(@Request() req, @Param('id') id: string) {
        return this.studyPacksService.findById(id, req.user.id);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a study pack' })
    async remove(@Request() req, @Param('id') id: string) {
        return this.studyPacksService.delete(id, req.user.id);
    }
}
