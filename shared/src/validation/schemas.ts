import { z } from 'zod';

// ==========================================
// AUTH SCHEMAS
// ==========================================

export const registerSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z
        .string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    name: z.string().min(2, 'Name must be at least 2 characters').max(100),
});

export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
});

// ==========================================
// STUDY PACK SCHEMAS
// ==========================================

export const summaryOptionsSchema = z.object({
    enabled: z.boolean(),
    detailLevel: z.enum(['SHORT', 'MEDIUM', 'DETAILED']),
    style: z.enum(['BULLET_POINTS', 'PARAGRAPHS', 'MIXED']),
});

export const quizzesOptionsSchema = z.object({
    enabled: z.boolean(),
    numberOfQuestions: z.number().min(5).max(50).default(10),
    difficulty: z.enum(['EASY', 'MEDIUM', 'HARD', 'MIXED']),
    includeMultipleChoice: z.boolean().default(true),
    includeTrueFalse: z.boolean().default(true),
    includeOpenEnded: z.boolean().optional(),
});

export const videosOptionsSchema = z.object({
    enabled: z.boolean(),
    count: z.number().min(1).max(20).default(5),
    preferLongForm: z.boolean().optional(),
    preferShortForm: z.boolean().optional(),
});

export const projectsOptionsSchema = z.object({
    enabled: z.boolean(),
    count: z.number().min(1).max(20).default(10),
    includeGitHub: z.boolean().default(true),
    includeDockerHub: z.boolean().default(true),
    includeOther: z.boolean().default(true),
});

export const examsOptionsSchema = z.object({
    enabled: z.boolean(),
    count: z.number().min(5).max(20).default(10),
});

export const studyPackTargetsSchema = z.object({
    summary: summaryOptionsSchema.optional(),
    quizzes: quizzesOptionsSchema.optional(),
    videos: videosOptionsSchema.optional(),
    projects: projectsOptionsSchema.optional(),
    exams: examsOptionsSchema.optional(),
    roadmap: z.boolean().optional(),
});

export const createStudyPackSchema = z.object({
    subject: z.string().min(2, 'Subject is required'),
    chapter: z.string().optional(),
    speciality: z.string().optional(),
    language: z.string().min(2, 'Language is required'),
    country: z.string().optional(),
    university: z.string().optional(),
    targets: studyPackTargetsSchema,
    fileIds: z.array(z.string()).max(25, 'Maximum 25 files allowed'),
});

// ==========================================
// PROJECT SCHEMAS
// ==========================================

export const createProjectSchema = z.object({
    name: z.string().min(2, 'Name is required').max(100),
    description: z.string().max(500).optional(),
    speciality: z.string().optional(),
    tags: z.array(z.string()).max(10).optional(),
});

export const addProjectItemSchema = z.object({
    itemType: z.enum(['STUDY_PACK', 'BUILDER_DOCUMENT']),
    itemId: z.string().uuid(),
    isMainRoadmap: z.boolean().optional(),
});

// ==========================================
// BUILDER SCHEMAS
// ==========================================

export const cvSectionSelectionSchema = z.object({
    includeEducation: z.boolean(),
    includeExperiences: z.boolean(),
    includeSkills: z.boolean(),
    includeProjects: z.boolean(),
    includeCertificates: z.boolean(),
    includeLanguages: z.boolean(),
    selectedEducationIds: z.array(z.string()).optional(),
    selectedExperienceIds: z.array(z.string()).optional(),
    selectedSkillIds: z.array(z.string()).optional(),
    selectedCertificateIds: z.array(z.string()).optional(),
});

export const generateCVSchema = z.object({
    templateId: z.string(),
    sections: cvSectionSelectionSchema,
    targetRole: z.string().optional(),
    optimizeForATS: z.boolean().optional(),
});

export const generateCoverLetterSchema = z.object({
    targetPosition: z.string().min(2),
    company: z.string().min(2),
    jobDescription: z.string().optional(),
    cvDocumentId: z.string().uuid().optional(),
});

export const generateOutlineSchema = z.object({
    domain: z.string().min(2),
    subject: z.string().min(2),
    constraints: z.string().optional(),
    tools: z.array(z.string()).optional(),
    complexity: z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']),
});

// ==========================================
// PROFILE SCHEMAS
// ==========================================

export const educationSchema = z.object({
    id: z.string().uuid().optional(),
    institution: z.string().min(2),
    degree: z.string().min(2),
    field: z.string().min(2),
    startDate: z.string(),
    endDate: z.string().optional(),
    current: z.boolean(),
    description: z.string().optional(),
});

export const experienceSchema = z.object({
    id: z.string().uuid().optional(),
    company: z.string().min(2),
    position: z.string().min(2),
    location: z.string().optional(),
    startDate: z.string(),
    endDate: z.string().optional(),
    current: z.boolean(),
    description: z.string().optional(),
    bulletPoints: z.array(z.string()),
});

export const skillSchema = z.object({
    id: z.string().uuid().optional(),
    name: z.string().min(1),
    level: z.number().min(1).max(5),
    category: z.string(),
});

export const certificateSchema = z.object({
    id: z.string().uuid().optional(),
    title: z.string().min(2),
    issuer: z.string().min(2),
    date: z.string(),
    credentialId: z.string().optional(),
    credentialUrl: z.string().url().optional(),
    fileUrl: z.string().optional(),
});

export const updateProfileSchema = z.object({
    name: z.string().min(2).max(100).optional(),
    avatar: z.string().url().optional(),
    title: z.string().max(100).optional(),
    location: z.string().max(100).optional(),
    education: z.array(educationSchema).optional(),
    experiences: z.array(experienceSchema).optional(),
    skills: z.array(skillSchema).optional(),
    languages: z.array(z.object({
        name: z.string(),
        proficiency: z.enum(['NATIVE', 'FLUENT', 'ADVANCED', 'INTERMEDIATE', 'BASIC']),
    })).optional(),
    certificates: z.array(certificateSchema).optional(),
    socialLinks: z.object({
        linkedin: z.string().url().optional(),
        github: z.string().url().optional(),
        portfolio: z.string().url().optional(),
        twitter: z.string().url().optional(),
    }).optional(),
    preferredLanguage: z.string().optional(),
    defaultCountry: z.string().optional(),
    university: z.string().optional(),
    speciality: z.string().optional(),
});

// ==========================================
// SHARE SCHEMAS
// ==========================================

export const createShareLinkSchema = z.object({
    resourceType: z.enum(['STUDY_PACK', 'PROJECT']),
    resourceId: z.string().uuid(),
    expiresIn: z.number().min(1).max(720).optional(), // max 30 days
});

// ==========================================
// ADMIN SCHEMAS
// ==========================================

export const updateUserRoleSchema = z.object({
    role: z.enum(['USER', 'ADMIN']),
});

export const suspendUserSchema = z.object({
    reason: z.string().min(10),
});

// Type exports
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateStudyPackInput = z.infer<typeof createStudyPackSchema>;
export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type GenerateCVInput = z.infer<typeof generateCVSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
