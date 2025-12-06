import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStudyPackDto } from './dto/create-study-pack.dto';
import { AiOrchestratorService } from './ai-orchestrator.service';

@Injectable()
export class StudyPacksService {
    constructor(
        private prisma: PrismaService,
        private aiOrchestrator: AiOrchestratorService,
    ) { }

    async create(userId: string, dto: CreateStudyPackDto) {
        // Create study pack record
        const studyPack = await this.prisma.studyPack.create({
            data: {
                userId,
                title: `${dto.subject}${dto.chapter ? ` - ${dto.chapter}` : ''}`,
                subject: dto.subject,
                chapter: dto.chapter,
                speciality: dto.speciality,
                status: 'PENDING',
                metadata: JSON.stringify({
                    filesCount: dto.fileIds?.length || 0,
                    selectedTargets: Object.entries(dto.targets)
                        .filter(([_, v]) => v?.enabled)
                        .map(([k]) => k.toUpperCase()),
                    language: dto.language,
                    country: dto.country,
                    institution: dto.institution,
                }),
            },
        });

        // Start async generation (in production, use a job queue)
        this.aiOrchestrator.generateStudyPack(studyPack.id, dto);

        return studyPack;
    }

    async findByUser(userId: string, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [packs, total] = await Promise.all([
            this.prisma.studyPack.findMany({
                where: { userId },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: { sections: true },
            }),
            this.prisma.studyPack.count({ where: { userId } }),
        ]);
        return { packs, total, page, limit };
    }

    async findById(id: string, userId: string) {
        return this.prisma.studyPack.findFirst({
            where: { id, userId },
            include: { sections: { orderBy: { orderIndex: 'asc' } } },
        });
    }

    async delete(id: string, userId: string) {
        return this.prisma.studyPack.deleteMany({
            where: { id, userId },
        });
    }
}
