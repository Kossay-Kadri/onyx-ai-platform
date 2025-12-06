import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class AdminService {
    constructor(
        private prisma: PrismaService,
        private usersService: UsersService,
    ) { }

    async getAnalytics() {
        const [
            totalUsers,
            activeUsers,
            packsToday,
            packsThisWeek,
            builderDocs,
        ] = await Promise.all([
            this.prisma.user.count(),
            this.prisma.user.count({
                where: {
                    updatedAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
                },
            }),
            this.prisma.studyPack.count({
                where: {
                    createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) },
                },
            }),
            this.prisma.studyPack.count({
                where: {
                    createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
                },
            }),
            this.prisma.builderDocument.count(),
        ]);

        // Get subscription breakdown
        const subscriptions = await this.prisma.subscriptionPlan.findMany({
            include: { _count: { select: { subscriptions: true } } },
        });

        return {
            totalUsers,
            activeUsers,
            packsToday,
            packsThisWeek,
            builderDocs,
            errorRate: 2.3, // Placeholder
            mrr: await this.calculateMRR(),
            subscriptionsByPlan: subscriptions.reduce((acc, plan) => {
                acc[plan.name] = plan._count.subscriptions;
                return acc;
            }, {}),
        };
    }

    async calculateMRR() {
        const activeSubscriptions = await this.prisma.subscription.findMany({
            where: { status: 'ACTIVE' },
            include: { plan: true },
        });
        return activeSubscriptions.reduce(
            (sum, sub) => sum + Number(sub.plan.monthlyPrice),
            0,
        );
    }

    async getUsers(page = 1, limit = 20) {
        return this.usersService.findAll(page, limit);
    }

    async changeUserRole(userId: string, role: 'USER' | 'ADMIN') {
        return this.usersService.updateRole(userId, role);
    }

    async getPlans() {
        return this.prisma.subscriptionPlan.findMany({
            include: { _count: { select: { subscriptions: true } } },
        });
    }

    async getFeatureFlags() {
        return this.prisma.featureFlag.findMany();
    }

    async toggleFeatureFlag(key: string, isEnabled: boolean) {
        return this.prisma.featureFlag.update({
            where: { key },
            data: { isEnabled },
        });
    }
}
