import { IsString, IsOptional, IsArray, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProjectDto {
    @ApiProperty({ example: 'My AI Project' })
    @IsString()
    name: string;

    @ApiPropertyOptional({ example: 'A project to learn AI basics' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ example: 'Artificial Intelligence' })
    @IsOptional()
    @IsString()
    speciality?: string;

    @ApiPropertyOptional({ example: ['AI', 'ML'] })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    tags?: string[];
}
