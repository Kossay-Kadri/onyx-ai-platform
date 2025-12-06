import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Create Subscription Plans
    const freePlan = await prisma.subscriptionPlan.upsert({
        where: { name: 'Free' },
        update: {},
        create: {
            name: 'Free',
            monthlyPrice: 0,
            packsPerMonth: 3,
            maxUploadMB: 25,
            maxFilesPerPack: 5,
            maxProjects: 2,
            maxBuilderDocs: 3,
            queuePriority: 1,
            features: ['Basic Study Pack', 'Summary only', 'Limited exports'],
            isActive: true,
        },
    });

    const studentProPlan = await prisma.subscriptionPlan.upsert({
        where: { name: 'Student Pro' },
        update: {},
        create: {
            name: 'Student Pro',
            monthlyPrice: 9,
            packsPerMonth: 15,
            maxUploadMB: 100,
            maxFilesPerPack: 15,
            maxProjects: 10,
            maxBuilderDocs: 20,
            queuePriority: 2,
            features: [
                'Full Study Pack sections',
                'PDF exports',
                'CV Builder',
                'Share links',
            ],
            isActive: true,
        },
    });

    const powerUserPlan = await prisma.subscriptionPlan.upsert({
        where: { name: 'Power User' },
        update: {},
        create: {
            name: 'Power User',
            monthlyPrice: 24,
            packsPerMonth: 50,
            maxUploadMB: 250,
            maxFilesPerPack: 25,
            maxProjects: 50,
            maxBuilderDocs: 100,
            queuePriority: 3,
            features: [
                'All Student Pro features',
                'Priority queue',
                'Advanced Builder tools',
                'API access',
            ],
            isActive: true,
        },
    });

    const teamPlan = await prisma.subscriptionPlan.upsert({
        where: { name: 'Team / Faculty' },
        update: {},
        create: {
            name: 'Team / Faculty',
            monthlyPrice: 99,
            packsPerMonth: 999,
            maxUploadMB: 500,
            maxFilesPerPack: 25,
            maxProjects: 999,
            maxBuilderDocs: 999,
            queuePriority: 4,
            features: [
                'All Power User features',
                'Multi-seat',
                'Team dashboard',
                'Analytics',
                'Priority support',
            ],
            isActive: true,
        },
    });

    console.log('✅ Created subscription plans');

    // Create Admin User
    const adminPassword = await bcrypt.hash('Admin123!', 10);
    const adminUser = await prisma.user.upsert({
        where: { email: 'admin@onyx-ai.com' },
        update: {},
        create: {
            email: 'admin@onyx-ai.com',
            passwordHash: adminPassword,
            role: 'ADMIN',
            emailVerified: true,
            profile: {
                create: {
                    name: 'Onyx Admin',
                    preferredLanguage: 'en',
                },
            },
        },
    });

    // Create Demo User
    const demoPassword = await bcrypt.hash('Demo123!', 10);
    const demoUser = await prisma.user.upsert({
        where: { email: 'demo@onyx-ai.com' },
        update: {},
        create: {
            email: 'demo@onyx-ai.com',
            passwordHash: demoPassword,
            role: 'USER',
            emailVerified: true,
            profile: {
                create: {
                    name: 'Demo Student',
                    title: 'Computer Science Student',
                    university: 'University of Technology',
                    speciality: 'Software Engineering',
                    preferredLanguage: 'en',
                    education: [
                        {
                            id: '1',
                            institution: 'University of Technology',
                            degree: "Bachelor's",
                            field: 'Computer Science',
                            startDate: '2021-09-01',
                            current: true,
                        },
                    ],
                    skills: [
                        { id: '1', name: 'JavaScript', level: 4, category: 'Programming' },
                        { id: '2', name: 'Python', level: 3, category: 'Programming' },
                        { id: '3', name: 'React', level: 4, category: 'Frameworks' },
                    ],
                },
            },
            subscription: {
                create: {
                    planId: studentProPlan.id,
                    status: 'ACTIVE',
                    currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                },
            },
            usageStats: {
                create: {
                    packsThisMonth: 2,
                    storageUsedBytes: 15000000,
                    builderDocsCount: 1,
                },
            },
        },
    });

    console.log('✅ Created users:', {
        admin: adminUser.email,
        demo: demoUser.email,
    });

    // Create Demo Study Pack
    const demoStudyPack = await prisma.studyPack.create({
        data: {
            userId: demoUser.id,
            title: 'Introduction to Machine Learning',
            subject: 'Machine Learning',
            chapter: 'Foundations',
            speciality: 'Artificial Intelligence',
            language: 'en',
            status: 'COMPLETED',
            metadata: {
                filesCount: 2,
                totalUploadSize: 5000000,
                generationTime: 45,
                selectedTargets: ['SUMMARY', 'QUIZZES', 'VIDEOS', 'ROADMAP'],
            },
            sections: {
                create: [
                    {
                        type: 'SUMMARY',
                        orderIndex: 0,
                        content: {
                            html: '<h2>Machine Learning Fundamentals</h2><p>Machine learning is a subset of artificial intelligence...</p>',
                            keyPoints: [
                                'ML is a subset of AI',
                                'Three types: supervised, unsupervised, reinforcement',
                                'Key algorithms: linear regression, decision trees, neural networks',
                            ],
                            definitions: [
                                {
                                    term: 'Supervised Learning',
                                    definition: 'Learning from labeled training data',
                                },
                                {
                                    term: 'Feature',
                                    definition: 'An input variable used for prediction',
                                },
                            ],
                        },
                    },
                    {
                        type: 'QUIZZES',
                        orderIndex: 1,
                        content: {
                            questions: [
                                {
                                    id: '1',
                                    type: 'MCQ',
                                    question: 'What type of learning uses labeled data?',
                                    options: ['Supervised', 'Unsupervised', 'Reinforcement', 'Transfer'],
                                    correctAnswer: 0,
                                    explanation: 'Supervised learning uses labeled data to train models.',
                                },
                                {
                                    id: '2',
                                    type: 'TRUE_FALSE',
                                    question: 'Neural networks are inspired by biological neurons.',
                                    correctAnswer: 'true',
                                },
                            ],
                        },
                    },
                    {
                        type: 'VIDEOS',
                        orderIndex: 2,
                        content: {
                            videos: [
                                {
                                    title: 'Machine Learning Basics',
                                    description: 'Introduction to core ML concepts',
                                    url: 'https://example.com/ml-intro',
                                    duration: '15:30',
                                    platform: 'YouTube',
                                },
                            ],
                        },
                    },
                    {
                        type: 'ROADMAP',
                        orderIndex: 3,
                        content: {
                            phases: [
                                {
                                    id: '1',
                                    name: 'Foundations',
                                    description: 'Learn Python and math basics',
                                    duration: '2 weeks',
                                    tasks: [
                                        { title: 'Python programming', description: 'Complete Python basics', completed: false },
                                        { title: 'Linear algebra', description: 'Matrices and vectors', completed: false },
                                    ],
                                    resources: ['Python crash course', 'Khan Academy linear algebra'],
                                },
                            ],
                            totalDuration: '8 weeks',
                        },
                    },
                ],
            },
        },
    });

    console.log('✅ Created demo study pack:', demoStudyPack.title);

    // Create Demo Project
    const demoProject = await prisma.project.create({
        data: {
            userId: demoUser.id,
            name: 'AI Learning Path',
            description: 'My journey to learn artificial intelligence',
            speciality: 'Artificial Intelligence',
            tags: ['AI', 'ML', 'Deep Learning'],
            items: {
                create: [
                    {
                        itemType: 'STUDY_PACK',
                        itemId: demoStudyPack.id,
                        isMainRoadmap: true,
                    },
                ],
            },
        },
    });

    console.log('✅ Created demo project:', demoProject.name);

    // Create Feature Flags
    await prisma.featureFlag.createMany({
        data: [
            { name: 'EXAMS_SEARCH', enabled: true, description: 'Enable exam paper search' },
            { name: 'PROJECTS_SEARCH', enabled: true, description: 'Enable GitHub/DockerHub search' },
            { name: 'ADVANCED_BUILDER', enabled: true, description: 'Enable advanced builder tools' },
            { name: 'TEAM_FEATURES', enabled: false, description: 'Enable team/faculty features' },
        ],
        skipDuplicates: true,
    });

    console.log('✅ Created feature flags');

    console.log('🎉 Database seeding completed!');
}

main()
    .catch((e) => {
        console.error('❌ Seeding error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
