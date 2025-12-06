import {
    UserRole,
    StudyPackStatus,
    StudyPackSectionType,
    BuilderDocumentType,
    QuizDifficulty,
    SummaryDetailLevel,
    SummaryStyle,
} from './entities';

// ==========================================
// AUTH DTOs
// ==========================================

export interface RegisterDTO {
    email: string;
    password: string;
    name: string;
}

export interface LoginDTO {
    email: string;
    password: string;
}

export interface AuthResponseDTO {
    user: UserDTO;
    accessToken: string;
    refreshToken?: string;
}

export interface UserDTO {
    id: string;
    email: string;
    role: UserRole;
    emailVerified: boolean;
    profile?: UserProfileDTO;
}

export interface UserProfileDTO {
    name: string;
    avatar?: string;
    title?: string;
    preferredLanguage: string;
    university?: string;
    speciality?: string;
}

// ==========================================
// STUDY PACK DTOs
// ==========================================

export interface CreateStudyPackDTO {
    subject: string;
    chapter?: string;
    speciality?: string;
    language: string;
    country?: string;
    university?: string;
    targets: StudyPackTargetsDTO;
    fileIds: string[];
}

export interface StudyPackTargetsDTO {
    summary?: SummaryOptionsDTO;
    quizzes?: QuizzesOptionsDTO;
    videos?: VideosOptionsDTO;
    projects?: ProjectsOptionsDTO;
    exams?: ExamsOptionsDTO;
    roadmap?: boolean;
}

export interface SummaryOptionsDTO {
    enabled: boolean;
    detailLevel: SummaryDetailLevel;
    style: SummaryStyle;
}

export interface QuizzesOptionsDTO {
    enabled: boolean;
    numberOfQuestions: number;
    difficulty: QuizDifficulty;
    includeMultipleChoice: boolean;
    includeTrueFalse: boolean;
    includeOpenEnded?: boolean;
}

export interface VideosOptionsDTO {
    enabled: boolean;
    count: number;
    preferLongForm?: boolean;
    preferShortForm?: boolean;
}

export interface ProjectsOptionsDTO {
    enabled: boolean;
    count: number;
    includeGitHub: boolean;
    includeDockerHub: boolean;
    includeOther: boolean;
}

export interface ExamsOptionsDTO {
    enabled: boolean;
    count: number;
}

export interface StudyPackResponseDTO {
    id: string;
    title: string;
    subject: string;
    chapter?: string;
    speciality?: string;
    language: string;
    country?: string;
    university?: string;
    status: StudyPackStatus;
    sections: StudyPackSectionDTO[];
    createdAt: string;
}

export interface StudyPackSectionDTO {
    id: string;
    type: StudyPackSectionType;
    content: object;
    orderIndex: number;
}

export interface StudyPackListItemDTO {
    id: string;
    title: string;
    subject: string;
    chapter?: string;
    speciality?: string;
    status: StudyPackStatus;
    sectionsCount: number;
    createdAt: string;
}

// ==========================================
// GENERATION PROGRESS DTOs
// ==========================================

export interface GenerationProgressDTO {
    studyPackId: string;
    currentStep: number;
    totalSteps: number;
    steps: GenerationStepDTO[];
}

export interface GenerationStepDTO {
    name: string;
    status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
    progress?: number;
    error?: string;
}

// ==========================================
// PROJECT DTOs
// ==========================================

export interface CreateProjectDTO {
    name: string;
    description?: string;
    speciality?: string;
    tags?: string[];
}

export interface AddProjectItemDTO {
    itemType: 'STUDY_PACK' | 'BUILDER_DOCUMENT';
    itemId: string;
    isMainRoadmap?: boolean;
}

export interface ProjectResponseDTO {
    id: string;
    name: string;
    description?: string;
    speciality?: string;
    tags: string[];
    items: ProjectItemDTO[];
    createdAt: string;
}

export interface ProjectItemDTO {
    id: string;
    itemType: 'STUDY_PACK' | 'BUILDER_DOCUMENT';
    itemId: string;
    itemTitle: string;
    isMainRoadmap: boolean;
}

// ==========================================
// BUILDER DTOs
// ==========================================

export interface GenerateCVDTO {
    templateId: string;
    sections: CVSectionSelection;
    targetRole?: string;
    optimizeForATS?: boolean;
}

export interface CVSectionSelection {
    includeEducation: boolean;
    includeExperiences: boolean;
    includeSkills: boolean;
    includeProjects: boolean;
    includeCertificates: boolean;
    includeLanguages: boolean;
    selectedEducationIds?: string[];
    selectedExperienceIds?: string[];
    selectedSkillIds?: string[];
    selectedCertificateIds?: string[];
}

export interface GenerateCoverLetterDTO {
    targetPosition: string;
    company: string;
    jobDescription?: string;
    cvDocumentId?: string;
}

export interface GenerateOutlineDTO {
    domain: string;
    subject: string;
    constraints?: string;
    tools?: string[];
    complexity: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
}

export interface BuilderDocumentResponseDTO {
    id: string;
    type: BuilderDocumentType;
    title: string;
    content: object;
    createdAt: string;
}

// ==========================================
// FILE UPLOAD DTOs
// ==========================================

export interface UploadResponseDTO {
    id: string;
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
}

// ==========================================
// SHARE DTOs
// ==========================================

export interface CreateShareLinkDTO {
    resourceType: 'STUDY_PACK' | 'PROJECT';
    resourceId: string;
    expiresIn?: number; // hours
}

export interface ShareLinkResponseDTO {
    shareCode: string;
    shareUrl: string;
    expiresAt?: string;
}

// ==========================================
// ADMIN DTOs
// ==========================================

export interface AdminUserDTO {
    id: string;
    email: string;
    role: UserRole;
    emailVerified: boolean;
    profile?: UserProfileDTO;
    subscription?: AdminUserSubscriptionDTO;
    usage?: AdminUserUsageDTO;
    createdAt: string;
}

export interface AdminUserSubscriptionDTO {
    planName: string;
    status: string;
    currentPeriodEnd: string;
}

export interface AdminUserUsageDTO {
    packsThisMonth: number;
    storageUsedBytes: number;
    builderDocsCount: number;
}

export interface UpdateUserRoleDTO {
    role: UserRole;
}

export interface AdminAnalyticsDTO {
    totalUsers: number;
    activeUsers: number;
    packsGeneratedToday: number;
    packsGeneratedThisWeek: number;
    builderDocsCreated: number;
    errorRate: number;
    mrr: number;
    subscriptionsByPlan: { [planName: string]: number };
}

// ==========================================
// PAGINATION
// ==========================================

export interface PaginationDTO {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface PaginatedResponseDTO<T> {
    data: T[];
    pagination: PaginationDTO;
}
