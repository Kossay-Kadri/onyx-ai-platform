
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    console.log('Starting platform reset...');

    // 1. Delete all data (Order matters if cascade isn't perfect, but schema has Cascade)
    // We delete "Leaf" nodes first to be safe, though Cascade handles most.
    await prisma.adminAuditLog.deleteMany();
    await prisma.featureFlag.deleteMany();
    await prisma.sharedLink.deleteMany();
    await prisma.studyPackSection.deleteMany();
    await prisma.studyPack.deleteMany();
    await prisma.project.deleteMany();
    await prisma.builderDocument.deleteMany();
    await prisma.subscription.deleteMany();
    await prisma.userProfile.deleteMany();
    await prisma.user.deleteMany();

    console.log('All data cleared.');

    // 2. Create Admin User
    const email = 'kossay11kossay@gmail.com';
    const passwordRaw = 'kossay061102';
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(passwordRaw, salt);

    const user = await prisma.user.create({
        data: {
            email,
            passwordHash,
            role: 'ADMIN',
            name: 'Admin User',
            profile: {
                create: {
                    bio: 'System Administrator',
                    title: 'Super Admin'
                }
            }
        }
    });

    console.log(`Admin user created: ${user.email} (ID: ${user.id})`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
