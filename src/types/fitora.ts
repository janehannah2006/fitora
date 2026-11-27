export type ProgramCategory =
  | 'Strength'
  | 'Cardio'
  | 'Yoga'
  | 'HIIT'
  | 'Weight Loss'
  | 'Personal Training';

export interface WeeklyScheduleItem {
  day: string;
  time: string;
  focus: string;
}

export interface FitnessProgram {
  id: string;
  slug: string;
  name: string;
  category: ProgramCategory;
  shortDescription: string;
  fullDescription: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  duration: string;
  caloriesEstimate: string;
  image: string;
  benefits: string[];
  weeklySchedule: WeeklyScheduleItem[];
  leadTrainerId: string;
}

export interface Trainer {
  id: string;
  slug: string;
  name: string;
  specialization: string;
  experienceYears: number;
  shortBio: string;
  fullBio: string;
  rating: number;
  sessionCountLabel: string;
  image: string;
  expertise: string[];
  certifications: string[];
  availableSlots: string[];
  programSlugs: string[];
}

export type BillingCycle = 'monthly' | 'quarterly' | 'annual';

export interface MembershipPlan {
  id: 'basic' | 'pro' | 'elite';
  name: string;
  audience: string;
  monthlyPrice: number;
  popular?: boolean;
  features: string[];
  limits: {
    clubAccess: string;
    groupClasses: string;
    coachingSessions: string;
    nutritionCheckins: string;
    bodyScans: string;
  };
}

export interface BookingRecord {
  id: string;
  referenceCode: string;
  trainerId: string;
  trainerName: string;
  programId: string;
  programName: string;
  date: string;
  timeSlot: string;
  memberName: string;
  memberEmail: string;
  memberPhone: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export type UserRole = 'member' | 'admin';

export interface MemberAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  activePlanId: 'basic' | 'pro' | 'elite';
  billingCycle: BillingCycle;
  remainingDays: number;
  completedWorkouts: number;
  totalPlannedSessions: number;
  fitnessProgressPct: number;
  goal: string;
  joinedDate: string;
  status: 'Active' | 'Paused';
}

export interface WorkoutExercise {
  id: string;
  name: string;
  sets: string;
  rest: string;
  completed: boolean;
}

export interface WorkoutBlock {
  id: string;
  title: string;
  durationMinutes: number;
  focus: string;
  exercises: WorkoutExercise[];
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  createdAt: string;
}
