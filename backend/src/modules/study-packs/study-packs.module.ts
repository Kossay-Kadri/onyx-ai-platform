import { Module } from '@nestjs/common';
import { StudyPacksController } from './study-packs.controller';
import { StudyPacksService } from './study-packs.service';
import { AiOrchestratorService } from './ai-orchestrator.service';

@Module({
    controllers: [StudyPacksController],
    providers: [StudyPacksService, AiOrchestratorService],
    exports: [StudyPacksService],
})
export class StudyPacksModule { }
