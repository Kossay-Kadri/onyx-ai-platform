import { IsString, IsOptional, IsObject, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateStudyPackDto {
    @ApiProperty({ example: 'Computer Science' })
    @IsString()
    speciality: string;

    @ApiProperty({ example: 'Algorithms' })
    @IsString()
    subject: string;

    @ApiPropertyOptional({ example: 'Dynamic Programming' })
    @IsString()
    @IsOptional()
    chapter?: string;

    @ApiProperty({ example: 'en' })
    @IsString()
    language: string;

    @ApiPropertyOptional({ example: 'United States' })
    @IsString()
    @IsOptional()
    country?: string;

    @ApiPropertyOptional({ example: 'Massachusetts Institute of Technology (MIT)' })
    @IsString()
    @IsOptional()
    institution?: string;

    @ApiProperty()
    @IsObject()
    targets: {
        summary?: { enabled: boolean; detailLevel: string; style: string; customPrompt?: string };
        quizzes?: { enabled: boolean; count: number; difficulty: string; customPrompt?: string };
        videos?: { enabled: boolean; count: number; customPrompt?: string };
        projects?: { enabled: boolean; count: number; customPrompt?: string };
        exams?: { enabled: boolean; count: number; customPrompt?: string };
        roadmap?: { enabled: boolean; customPrompt?: string };
    };

    @ApiPropertyOptional()
    @IsArray()
    @IsOptional()
    fileIds?: string[];
}
