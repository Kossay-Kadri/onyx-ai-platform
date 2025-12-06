// ==========================================
// ENUMS
// ==========================================

export enum UserRole {
    GUEST = 'GUEST',
    USER = 'USER',
    ADMIN = 'ADMIN',
}

export enum StudyPackStatus {
    PENDING = 'PENDING',
    PROCESSING = 'PROCESSING',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
}

export enum StudyPackSectionType {
    SUMMARY = 'SUMMARY',
    QUIZZES = 'QUIZZES',
    VIDEOS = 'VIDEOS',
    PROJECTS = 'PROJECTS',
    EXAMS = 'EXAMS',
    ROADMAP = 'ROADMAP',
}

export enum BuilderDocumentType {
    CV = 'CV',
    COVER_LETTER = 'COVER_LETTER',
    MOTIVATION_LETTER = 'MOTIVATION_LETTER',
    PROJECT_OUTLINE = 'PROJECT_OUTLINE',
    STUDY_ROADMAP = 'STUDY_ROADMAP',
}

export enum SubscriptionStatus {
    TRIAL = 'TRIAL',
    ACTIVE = 'ACTIVE',
    PAST_DUE = 'PAST_DUE',
    CANCELLED = 'CANCELLED',
    EXPIRED = 'EXPIRED',
}

export enum QuizDifficulty {
    EASY = 'EASY',
    MEDIUM = 'MEDIUM',
    HARD = 'HARD',
    MIXED = 'MIXED',
}

export enum SummaryDetailLevel {
    SHORT = 'SHORT',
    MEDIUM = 'MEDIUM',
    DETAILED = 'DETAILED',
}

export enum SummaryStyle {
    BULLET_POINTS = 'BULLET_POINTS',
    PARAGRAPHS = 'PARAGRAPHS',
    MIXED = 'MIXED',
}

// ==========================================
// ENTITY INTERFACES
// ==========================================

export interface User {
    id: string;
    email: string;
    role: UserRole;
    emailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface UserProfile {
    id: string;
    userId: string;
    name: string;
    avatar?: string;
    title?: string;
    location?: string;
    education: Education[];
    experiences: Experience[];
    skills: Skill[];
    languages: Language[];
    certificates: Certificate[];
    socialLinks: SocialLinks;
    preferredLanguage: string;
    defaultCountry?: string;
    university?: string;
    speciality?: string;
}

export interface Education {
    id: string;
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description?: string;
}

export interface Experience {
    id: string;
    company: string;
    position: string;
    location?: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description?: string;
    bulletPoints: string[];
}

export interface Skill {
    id: string;
    name: string;
    level: number; // 1-5
    category: string;
}

export interface Language {
    name: string;
    proficiency: 'NATIVE' | 'FLUENT' | 'ADVANCED' | 'INTERMEDIATE' | 'BASIC';
}

export interface Certificate {
    id: string;
    title: string;
    issuer: string;
    date: string;
    credentialId?: string;
    credentialUrl?: string;
    fileUrl?: string;
}

export interface SocialLinks {
    linkedin?: string;
    github?: string;
    portfolio?: string;
    twitter?: string;
}

export interface StudyPack {
    id: string;
    userId: string;
    title: string;
    subject: string;
    chapter?: string;
    speciality?: string;
    language: string;
    country?: string;
    university?: string;
    status: StudyPackStatus;
    metadata?: StudyPackMetadata;
    sections: StudyPackSection[];
    createdAt: Date;
    updatedAt: Date;
}

export interface StudyPackMetadata {
    filesCount: number;
    totalUploadSize: number;
    generationTime?: number;
    selectedTargets: StudyPackSectionType[];
}

export interface StudyPackSection {
    id: string;
    studyPackId: string;
    type: StudyPackSectionType;
    content: SectionContent;
    orderIndex: number;
}

export type SectionContent =
    | SummaryContent
    | QuizzesContent
    | VideosContent
    | ProjectsContent
    | ExamsContent
    | RoadmapContent;

export interface SummaryContent {
    html: string;
    keyPoints: string[];
    definitions: { term: string; definition: string }[];
}

export interface QuizzesContent {
    questions: QuizQuestion[];
}

export interface QuizQuestion {
    id: string;
    type: 'MCQ' | 'TRUE_FALSE' | 'OPEN_ENDED';
    question: string;
    options?: string[];
    correctAnswer: string | number;
    explanation?: string;
}

export interface VideosContent {
    videos: VideoItem[];
}

export interface VideoItem {
    title: string;
    description: string;
    url: string;
    duration?: string;
    platform: string;
    thumbnail?: string;
}

export interface ProjectsContent {
    github: ProjectItem[];
    dockerhub: ProjectItem[];
    other: ProjectItem[];
}

export interface ProjectItem {
    title: string;
    description: string;
    url: string;
    techStack?: string[];
    author?: string;
    stars?: number;
    source: 'GITHUB' | 'DOCKERHUB' | 'OTHER';
}

export interface ExamsContent {
    exams: ExamItem[];
}

export interface ExamItem {
    title: string;
    year?: string;
    institution?: string;
    url: string;
    fileType?: string;
    notes?: string;
}

export interface RoadmapContent {
    phases: RoadmapPhase[];
    totalDuration: string;
}

export interface RoadmapPhase {
    id: string;
    name: string;
    description: string;
    duration: string;
    tasks: RoadmapTask[];
    resources: string[];
}

export interface RoadmapTask {
    title: string;
    description: string;
    completed: boolean;
}

export interface Project {
    id: string;
    userId: string;
    name: string;
    description?: string;
    speciality?: string;
    tags: string[];
    items: ProjectItem[];
    createdAt: Date;
    updatedAt: Date;
}

export interface ProjectItemLink {
    id: string;
    projectId: string;
    itemType: 'STUDY_PACK' | 'BUILDER_DOCUMENT';
    itemId: string;
    isMainRoadmap: boolean;
}

export interface BuilderDocument {
    id: string;
    userId: string;
    type: BuilderDocumentType;
    title: string;
    content: object;
    metadata?: object;
    createdAt: Date;
    updatedAt: Date;
}

export interface UploadedFile {
    id: string;
    userId: string;
    studyPackId?: string;
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    storageKey: string;
    createdAt: Date;
}

export interface SharedLink {
    id: string;
    userId: string;
    resourceType: 'STUDY_PACK' | 'PROJECT';
    resourceId: string;
    shareCode: string;
    accessToken: string;
    isPublic: boolean;
    expiresAt?: Date;
    createdAt: Date;
}

export interface SubscriptionPlan {
    id: string;
    name: string;
    monthlyPrice: number;
    packsPerMonth: number;
    maxUploadMB: number;
    maxFilesPerPack: number;
    maxProjects: number;
    maxBuilderDocs: number;
    queuePriority: number;
    features: string[];
    isActive: boolean;
}

export interface UserSubscription {
    id: string;
    userId: string;
    planId: string;
    plan?: SubscriptionPlan;
    status: SubscriptionStatus;
    currentPeriodStart: Date;
    currentPeriodEnd: Date;
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
}

export interface UsageStats {
    id: string;
    userId: string;
    packsThisMonth: number;
    storageUsedBytes: number;
    builderDocsCount: number;
    lastResetAt: Date;
}

export interface AdminAuditLog {
    id: string;
    adminUserId: string;
    action: string;
    targetData?: object;
    ipAddress?: string;
    createdAt: Date;
}
