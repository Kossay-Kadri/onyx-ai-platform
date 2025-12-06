import {
    Controller,
    Get,
    Put,
    Param,
    Body,
    Query,
    UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { AdminService } from './admin.service';

@ApiTags('Admin')
@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
@ApiBearerAuth()
export class AdminController {
    constructor(private adminService: AdminService) { }

    @Get('analytics')
    @ApiOperation({ summary: 'Get dashboard analytics' })
    async getAnalytics() {
        return this.adminService.getAnalytics();
    }

    @Get('users')
    @ApiOperation({ summary: 'Get all users with pagination' })
    async getUsers(@Query('page') page = 1, @Query('limit') limit = 20) {
        return this.adminService.getUsers(+page, +limit);
    }

    @Put('users/:id/role')
    @ApiOperation({ summary: 'Change user role' })
    async changeUserRole(
        @Param('id') userId: string,
        @Body('role') role: 'USER' | 'ADMIN',
    ) {
        return this.adminService.changeUserRole(userId, role);
    }

    @Get('plans')
    @ApiOperation({ summary: 'Get all subscription plans' })
    async getPlans() {
        return this.adminService.getPlans();
    }

    @Get('feature-flags')
    @ApiOperation({ summary: 'Get all feature flags' })
    async getFeatureFlags() {
        return this.adminService.getFeatureFlags();
    }

    @Put('feature-flags/:name')
    @ApiOperation({ summary: 'Toggle a feature flag' })
    async toggleFeatureFlag(
        @Param('name') name: string,
        @Body('enabled') enabled: boolean,
    ) {
        return this.adminService.toggleFeatureFlag(name, enabled);
    }
}
