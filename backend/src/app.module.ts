import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { StudyPacksModule } from './modules/study-packs/study-packs.module';
import { UploadsModule } from './modules/uploads/uploads.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { BuilderModule } from './modules/builder/builder.module';
import { AdminModule } from './modules/admin/admin.module';

@Module({
    imports: [
        // Configuration
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: '../.env',
        }),

        // Rate limiting
        ThrottlerModule.forRoot([
            {
                ttl: 60000, // 1 minute
                limit: 100, // 100 requests per minute
            },
        ]),

        // Core modules
        PrismaModule,
        AuthModule,
        UsersModule,
        StudyPacksModule,
        UploadsModule,
        ProjectsModule,
        BuilderModule,
        AdminModule,
    ],
})
export class AppModule { }
