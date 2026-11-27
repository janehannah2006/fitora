import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_MEMBERS,
  INITIAL_PLANS,
  INITIAL_PROGRAMS,
  INITIAL_TRAINERS,
  INITIAL_WORKOUT_BLOCKS,
} from '../data/fitoraData';
import {
  BillingCycle,
  BookingRecord,
  EnquiryRecord,
  FitnessProgram,
  MemberAccount,
  MembershipPlan,
  Trainer,
  WorkoutBlock,
} from '../types/fitora';

interface FitoraStorageState {
  programs: FitnessProgram[];
  trainers: Trainer[];
  plans: MembershipPlan[];
  members: MemberAccount[];
  bookings: BookingRecord[];
  enquiries: EnquiryRecord[];
  currentUser: MemberAccount;
  workouts: WorkoutBlock[];
}

const STORAGE_KEY = 'fitora_club_platform_v2';

const DEFAULT_BOOKINGS: BookingRecord[] = [
  {
    id: 'bk-1',
    referenceCode: 'FIT-842109',
    trainerId: 'tr-arjun',
    trainerName: 'Arjun R',
    programId: 'prog-strength',
    programName: 'Strength Training',
    date: '2026-12-02',
    timeSlot: '06:00 AM – 07:00 AM',
    memberName: 'Siddharth Menon',
    memberEmail: 'siddharth.m@fitoraclub.in',
    memberPhone: '+91 98400 22101',
    status: 'Confirmed',
    createdAt: '2026-11-26T08:30:00.000Z',
  },
  {
    id: 'bk-2',
    referenceCode: 'FIT-619344',
    trainerId: 'tr-priya',
    trainerName: 'Priya S',
    programId: 'prog-yoga',
    programName: 'Yoga & Mobility',
    date: '2026-12-04',
    timeSlot: '06:00 PM – 07:00 PM',
    memberName: 'Ananya Sundaram',
    memberEmail: 'ananya.s@fitoraclub.in',
    memberPhone: '+91 98400 22102',
    status: 'Confirmed',
    createdAt: '2026-11-25T11:15:00.000Z',
  },
];

function loadInitialState(): FitoraStorageState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<FitoraStorageState>;
      return {
        programs: parsed.programs?.length ? parsed.programs : INITIAL_PROGRAMS,
        trainers: parsed.trainers?.length ? parsed.trainers : INITIAL_TRAINERS,
        plans: parsed.plans?.length ? parsed.plans : INITIAL_PLANS,
        members: parsed.members?.length ? parsed.members : INITIAL_MEMBERS,
        bookings: parsed.bookings ?? DEFAULT_BOOKINGS,
        enquiries: parsed.enquiries ?? [],
        currentUser: parsed.currentUser || INITIAL_MEMBERS[0],
        workouts: parsed.workouts?.length ? parsed.workouts : INITIAL_WORKOUT_BLOCKS,
      };
    }
  } catch {
    // ignore storage errors and fall back to seed data
  }

  return {
    programs: INITIAL_PROGRAMS,
    trainers: INITIAL_TRAINERS,
    plans: INITIAL_PLANS,
    members: INITIAL_MEMBERS,
    bookings: DEFAULT_BOOKINGS,
    enquiries: [],
    currentUser: INITIAL_MEMBERS[0],
    workouts: INITIAL_WORKOUT_BLOCKS,
  };
}

interface FitoraContextValue {
  programs: FitnessProgram[];
  trainers: Trainer[];
  plans: MembershipPlan[];
  members: MemberAccount[];
  bookings: BookingRecord[];
  enquiries: EnquiryRecord[];
  currentUser: MemberAccount;
  workouts: WorkoutBlock[];
  updateCurrentProfile: (updates: Partial<MemberAccount>) => void;
  activateMembership: (
    planId: 'basic' | 'pro' | 'elite',
    cycle: BillingCycle,
    customer?: { name: string; email: string; phone: string }
  ) => void;
  createBooking: (
    payload: Omit<BookingRecord, 'id' | 'referenceCode' | 'status' | 'createdAt'>
  ) => BookingRecord;
  updateBookingStatus: (id: string, status: BookingRecord['status']) => void;
  deleteBooking: (id: string) => void;
  submitEnquiry: (payload: Omit<EnquiryRecord, 'id' | 'createdAt'>) => EnquiryRecord;
  toggleWorkoutExercise: (blockId: string, exerciseId: string) => void;
  completeWorkoutBlock: (blockId: string) => void;
  saveProgram: (program: FitnessProgram) => void;
  deleteProgram: (id: string) => void;
  saveTrainer: (trainer: Trainer) => void;
  deleteTrainer: (id: string) => void;
  saveMember: (member: MemberAccount) => void;
  deleteMember: (id: string) => void;
  updatePlan: (plan: MembershipPlan) => void;
}

const FitoraContext = createContext<FitoraContextValue | undefined>(undefined);

export function FitoraProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<FitoraStorageState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const updateCurrentProfile = (updates: Partial<MemberAccount>) => {
    setState((prev) => {
      const updated = { ...prev.currentUser, ...updates };
      return {
        ...prev,
        currentUser: updated,
        members: prev.members.map((m) => (m.id === updated.id ? updated : m)),
      };
    });
  };

  const activateMembership = (
    planId: 'basic' | 'pro' | 'elite',
    cycle: BillingCycle,
    customer?: { name: string; email: string; phone: string }
  ) => {
    const daysMap: Record<BillingCycle, number> = {
      monthly: 30,
      quarterly: 90,
      annual: 365,
    };

    setState((prev) => {
      const targetUser: MemberAccount = {
        ...prev.currentUser,
        activePlanId: planId,
        billingCycle: cycle,
        remainingDays: daysMap[cycle],
        status: 'Active',
        ...(customer
          ? {
              name: customer.name || prev.currentUser.name,
              email: customer.email || prev.currentUser.email,
              phone: customer.phone || prev.currentUser.phone,
            }
          : {}),
      };

      const exists = prev.members.some((m) => m.id === targetUser.id);
      return {
        ...prev,
        currentUser: targetUser,
        members: exists
          ? prev.members.map((m) => (m.id === targetUser.id ? targetUser : m))
          : [targetUser, ...prev.members],
      };
    });
  };

  const createBooking = (
    payload: Omit<BookingRecord, 'id' | 'referenceCode' | 'status' | 'createdAt'>
  ): BookingRecord => {
    const refDigits = Math.floor(100000 + Math.random() * 900000);
    const record: BookingRecord = {
      ...payload,
      id: `bk-${Date.now()}`,
      referenceCode: `FIT-${refDigits}`,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      bookings: [record, ...prev.bookings],
    }));
    return record;
  };

  const updateBookingStatus = (id: string, status: BookingRecord['status']) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
    }));
  };

  const deleteBooking = (id: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((b) => b.id !== id),
    }));
  };

  const submitEnquiry = (payload: Omit<EnquiryRecord, 'id' | 'createdAt'>): EnquiryRecord => {
    const enquiry: EnquiryRecord = {
      ...payload,
      id: `enq-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      enquiries: [enquiry, ...prev.enquiries],
    }));
    return enquiry;
  };

  const toggleWorkoutExercise = (blockId: string, exerciseId: string) => {
    setState((prev) => ({
      ...prev,
      workouts: prev.workouts.map((block) =>
        block.id === blockId
          ? {
              ...block,
              exercises: block.exercises.map((ex) =>
                ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex
              ),
            }
          : block
      ),
    }));
  };

  const completeWorkoutBlock = (blockId: string) => {
    setState((prev) => {
      const updatedWorkouts = prev.workouts.map((block) =>
        block.id === blockId
          ? {
              ...block,
              exercises: block.exercises.map((ex) => ({ ...ex, completed: true })),
            }
          : block
      );
      const nextCompleted = prev.currentUser.completedWorkouts + 1;
      const nextProgress = Math.min(100, prev.currentUser.fitnessProgressPct + 3);
      const updatedUser: MemberAccount = {
        ...prev.currentUser,
        completedWorkouts: nextCompleted,
        fitnessProgressPct: nextProgress,
      };
      return {
        ...prev,
        workouts: updatedWorkouts,
        currentUser: updatedUser,
        members: prev.members.map((m) => (m.id === updatedUser.id ? updatedUser : m)),
      };
    });
  };

  const saveProgram = (program: FitnessProgram) => {
    setState((prev) => {
      const exists = prev.programs.some((p) => p.id === program.id);
      return {
        ...prev,
        programs: exists
          ? prev.programs.map((p) => (p.id === program.id ? program : p))
          : [program, ...prev.programs],
      };
    });
  };

  const deleteProgram = (id: string) => {
    setState((prev) => ({
      ...prev,
      programs: prev.programs.filter((p) => p.id !== id),
    }));
  };

  const saveTrainer = (trainer: Trainer) => {
    setState((prev) => {
      const exists = prev.trainers.some((t) => t.id === trainer.id);
      return {
        ...prev,
        trainers: exists
          ? prev.trainers.map((t) => (t.id === trainer.id ? trainer : t))
          : [trainer, ...prev.trainers],
      };
    });
  };

  const deleteTrainer = (id: string) => {
    setState((prev) => ({
      ...prev,
      trainers: prev.trainers.filter((t) => t.id !== id),
    }));
  };

  const saveMember = (member: MemberAccount) => {
    setState((prev) => {
      const exists = prev.members.some((m) => m.id === member.id);
      return {
        ...prev,
        members: exists
          ? prev.members.map((m) => (m.id === member.id ? member : m))
          : [member, ...prev.members],
        currentUser:
          prev.currentUser.id === member.id ? member : prev.currentUser,
      };
    });
  };

  const deleteMember = (id: string) => {
    setState((prev) => ({
      ...prev,
      members: prev.members.filter((m) => m.id !== id),
    }));
  };

  const updatePlan = (plan: MembershipPlan) => {
    setState((prev) => ({
      ...prev,
      plans: prev.plans.map((p) => (p.id === plan.id ? plan : p)),
    }));
  };

  return (
    <FitoraContext.Provider
      value={{
        programs: state.programs,
        trainers: state.trainers,
        plans: state.plans,
        members: state.members,
        bookings: state.bookings,
        enquiries: state.enquiries,
        currentUser: state.currentUser,
        workouts: state.workouts,
        updateCurrentProfile,
        activateMembership,
        createBooking,
        updateBookingStatus,
        deleteBooking,
        submitEnquiry,
        toggleWorkoutExercise,
        completeWorkoutBlock,
        saveProgram,
        deleteProgram,
        saveTrainer,
        deleteTrainer,
        saveMember,
        deleteMember,
        updatePlan,
      }}
    >
      {children}
    </FitoraContext.Provider>
  );
}

export function useFitora() {
  const ctx = useContext(FitoraContext);
  if (!ctx) {
    throw new Error('useFitora must be used inside FitoraProvider');
  }
  return ctx;
}
