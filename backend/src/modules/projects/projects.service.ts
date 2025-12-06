import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, dto: CreateProjectDto) {
        return this.prisma.project.create({
            data: {
                userId,
                title: dto.name,
                description: dto.description,
                speciality: dto.speciality,
                tags: JSON.stringify(dto.tags || []),
            },
        });
    }

    async findAll(userId: string, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [projects, total] = await Promise.all([
            this.prisma.project.findMany({
                where: { userId },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.project.count({ where: { userId } }),
        ]);

        return {
            data: projects,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string, userId: string) {
        const project = await this.prisma.project.findFirst({
            where: { id, userId },
        });

        if (!project) {
            throw new NotFoundException(`Project with ID ${id} not found`);
        }

        return project;
    }

    async update(id: string, userId: string, dto: UpdateProjectDto) {
        // Verify ownership
        await this.findOne(id, userId);

        const updateData: any = {};
        if (dto.name !== undefined) updateData.title = dto.name;
        if (dto.description !== undefined) updateData.description = dto.description;
        if (dto.speciality !== undefined) updateData.speciality = dto.speciality;
        if (dto.tags !== undefined) updateData.tags = JSON.stringify(dto.tags);

        return this.prisma.project.update({
            where: { id },
            data: updateData,
        });
    }

    async remove(id: string, userId: string) {
        const result = await this.prisma.project.deleteMany({
            where: { id, userId },
        });

        if (result.count === 0) {
            throw new NotFoundException(`Project with ID ${id} not found`);
        }

        return { success: true };
    }
}
