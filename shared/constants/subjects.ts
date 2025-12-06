import { Speciality } from './specialities';

// Mapping of specialities to their common subjects
export const SUBJECTS_BY_SPECIALITY: Record<string, string[]> = {
    "Computer Science": [
        "Algorithms", "Data Structures", "Operating Systems", "Computer Networks",
        "Database Systems", "Software Engineering", "Computer Architecture",
        "Programming Languages", "Compiler Design", "Web Development",
        "Mobile Development", "Cloud Computing", "Distributed Systems"
    ],
    "Data Science": [
        "Machine Learning", "Deep Learning", "Statistical Analysis", "Data Mining",
        "Data Visualization", "Big Data Analytics", "Predictive Modeling",
        "Natural Language Processing", "Computer Vision", "Time Series Analysis"
    ],
    "Artificial Intelligence": [
        "Machine Learning", "Deep Learning", "Neural Networks", "Expert Systems",
        "Natural Language Processing", "Computer Vision", "Robotics",
        "Knowledge Representation", "Planning and Decision Making", "AI Ethics"
    ],
    "Mathematics": [
        "Calculus", "Linear Algebra", "Differential Equations", "Probability",
        "Statistics", "Discrete Mathematics", "Number Theory", "Abstract Algebra",
        "Real Analysis", "Complex Analysis", "Topology", "Geometry"
    ],
    "Physics": [
        "Classical Mechanics", "Quantum Mechanics", "Thermodynamics",
        "Electromagnetism", "Optics", "Nuclear Physics", "Particle Physics",
        "Solid State Physics", "Astrophysics", "Relativity"
    ],
    "Chemistry": [
        "Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry",
        "Analytical Chemistry", "Biochemistry", "Polymer Chemistry",
        "Environmental Chemistry", "Industrial Chemistry", "Medicinal Chemistry"
    ],
    "Biology": [
        "Cell Biology", "Molecular Biology", "Genetics", "Ecology", "Evolution",
        "Anatomy", "Physiology", "Microbiology", "Botany", "Zoology",
        "Marine Biology", "Neurobiology"
    ],
    "Medicine": [
        "Anatomy", "Physiology", "Pathology", "Pharmacology", "Microbiology",
        "Immunology", "Clinical Medicine", "Surgery", "Pediatrics", "Psychiatry",
        "Radiology", "Emergency Medicine", "Internal Medicine"
    ],
    "Business Administration": [
        "Financial Management", "Marketing Management", "Human Resource Management",
        "Operations Management", "Strategic Management", "Organizational Behavior",
        "Business Ethics", "International Business", "Entrepreneurship"
    ],
    "Economics": [
        "Microeconomics", "Macroeconomics", "Econometrics", "Development Economics",
        "International Economics", "Labor Economics", "Public Economics",
        "Monetary Economics", "Financial Economics"
    ],
    "Psychology": [
        "Cognitive Psychology", "Developmental Psychology", "Social Psychology",
        "Clinical Psychology", "Abnormal Psychology", "Personality Psychology",
        "Neuropsychology", "Educational Psychology", "Industrial Psychology"
    ],
    "Law": [
        "Constitutional Law", "Criminal Law", "Civil Law", "Contract Law",
        "Property Law", "Corporate Law", "International Law", "Tax Law",
        "Environmental Law", "Intellectual Property Law"
    ],
    "Mechanical Engineering": [
        "Thermodynamics", "Fluid Mechanics", "Heat Transfer", "Machine Design",
        "Manufacturing Processes", "Control Systems", "Robotics", "CAD/CAM",
        "Materials Science", "Automotive Engineering"
    ],
    "Electrical Engineering": [
        "Circuit Analysis", "Electromagnetics", "Signal Processing",
        "Control Systems", "Power Systems", "Electronics", "Digital Systems",
        "Communication Systems", "Microprocessors", "VLSI Design"
    ],
    "Civil Engineering": [
        "Structural Analysis", "Geotechnical Engineering", "Transportation Engineering",
        "Water Resources", "Construction Management", "Environmental Engineering",
        "Surveying", "Building Materials", "Concrete Technology"
    ],
    "English Literature": [
        "Poetry", "Drama", "Fiction", "Literary Criticism", "Literary Theory",
        "Shakespeare Studies", "American Literature", "British Literature",
        "World Literature", "Modernist Literature", "Postcolonial Literature"
    ],
    "History": [
        "Ancient History", "Medieval History", "Modern History", "World History",
        "European History", "American History", "Asian History", "African History",
        "Military History", "Social History", "Economic History"
    ],
    "Philosophy": [
        "Ethics", "Metaphysics", "Epistemology", "Logic", "Political Philosophy",
        "Philosophy of Mind", "Philosophy of Science", "Ancient Philosophy",
        "Modern Philosophy", "Contemporary Philosophy"
    ],
    "Political Science": [
        "International Relations", "Comparative Politics", "Political Theory",
        "Public Administration", "Public Policy", "Political Economy",
        "Geopolitics", "Diplomacy", "Human Rights"
    ],
    "Sociology": [
        "Social Theory", "Social Stratification", "Research Methods",
        "Sociology of Education", "Urban Sociology", "Criminology",
        "Medical Sociology", "Sociology of Family", "Gender Studies"
    ],
    "Anthropology": [
        "Cultural Anthropology", "Biological Anthropology", "Archaeology",
        "Linguistic Anthropology", "Social Anthropology", "Forensic Anthropology"
    ],
    "Education": [
        "Curriculum and Instruction", "Educational Psychology", "Special Education",
        "Educational Leadership", "Early Childhood Education", "Higher Education",
        "Instructional Technology", "Adult Education"
    ],
    "Nursing": [
        "Fundamentals of Nursing", "Medical-Surgical Nursing", "Pediatric Nursing",
        "Maternal-Child Nursing", "Psychiatric Nursing", "Community Health Nursing",
        "Critical Care Nursing", "Nursing Leadership"
    ],
    "Dentistry": [
        "Oral Anatomy", "Dental Materials", "Oral Pathology", "Periodontics",
        "Orthodontics", "Prosthodontics", "Endodontics", "Oral Surgery",
        "Pediatric Dentistry"
    ],
    "Architecture": [
        "Architectural Design", "History of Architecture", "Building Construction",
        "Urban Planning", "Landscape Architecture", "Sustainable Design",
        "Interior Design", "Structural Systems"
    ],
    "Art & Design": [
        "Graphic Design", "Illustration", "Photography", "Fine Arts",
        "Art History", "Fashion Design", "Industrial Design", "Animation",
        "User Experience Design"
    ],
    "Communications": [
        "Journalism", "Public Relations", "Mass Communication", "Digital Media",
        "Broadcast Media", "Interpersonal Communication", "Advertising",
        "Media Studies"
    ],
    "Environmental Science": [
        "Ecology", "Environmental Policy", "Climate Change", "Conservation Biology",
        "Environmental Chemistry", "Sustainability", "Geology", "Oceanography"
    ],
    "Agriculture": [
        "Agronomy", "Horticulture", "Soil Science", "Plant Pathology",
        "Entomology", "Agricultural Economics", "Animal Science", "Forestry"
    ],
};

// Helper function to get subjects for a speciality
export function getSubjectsForSpeciality(speciality: string): string[] {
    return SUBJECTS_BY_SPECIALITY[speciality] || [];
}

// Get all unique subjects
export const ALL_SUBJECTS = Array.from(
    new Set(Object.values(SUBJECTS_BY_SPECIALITY).flat())
).sort();
