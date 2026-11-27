import {
  FitnessProgram,
  MemberAccount,
  MembershipPlan,
  Trainer,
  WorkoutBlock,
} from '../types/fitora';

export const CLUB_IMAGES = {
  hero: '/src/assets/images/hero_athlete_training_1795767517247.jpg',
  aboutInterior: '/src/assets/images/about_gym_interior_1795767518404.jpg',
};

export const INITIAL_PROGRAMS: FitnessProgram[] = [
  {
    id: 'prog-strength',
    slug: 'strength-training',
    name: 'Strength Training',
    category: 'Strength',
    shortDescription: 'Build lean muscle mass, bone density, and compound barbell power.',
    fullDescription:
      'Structured progressive-overload programming built around calibrated Olympic barbells, competition plates, and precision machine work. Coaches track load progression across 8-week strength blocks tailored for Anna Nagar lifters.',
    difficulty: 'All Levels',
    duration: '60 mins',
    caloriesEstimate: '380–520 kcal',
    image: '/src/assets/images/program_strength_1795767518513.jpg',
    benefits: [
      'Progressive compound lift mastery (squat, bench, deadlift, overhead press)',
      'Joint-friendly accessory work for balanced posture and symmetry',
      'Weekly volume and RPE tracking guided by floor coaches',
      'Calibrated Eleiko-grade racks and Olympic lifting platforms',
    ],
    weeklySchedule: [
      { day: 'Monday', time: '06:30 AM · 06:30 PM', focus: 'Lower Body Force & Squat Mechanics' },
      { day: 'Wednesday', time: '06:30 AM · 06:30 PM', focus: 'Upper Body Push / Pull Hypertrophy' },
      { day: 'Friday', time: '06:30 AM · 06:30 PM', focus: 'Posterior Chain & Deadlift Technique' },
      { day: 'Saturday', time: '08:00 AM', focus: 'Full-Body Strength Benchmark' },
    ],
    leadTrainerId: 'tr-arjun',
  },
  {
    id: 'prog-cardio',
    slug: 'cardio-fitness',
    name: 'Cardio Fitness',
    category: 'Cardio',
    shortDescription: 'Improve aerobic endurance, VO2 capacity, and cardiovascular stamina.',
    fullDescription:
      'Heart-rate zoned conditioning combining non-motorized curved treadmills, air bikes, and Concept2 ergometers. Sessions alternate aerobic base building with lactate-threshold intervals for sustainable energy.',
    difficulty: 'Beginner',
    duration: '45 mins',
    caloriesEstimate: '420–600 kcal',
    image: '/src/assets/images/program_cardio_1795767519991.jpg',
    benefits: [
      'Structured Zone 2 aerobic base & Zone 4 threshold intervals',
      'Low-impact slat-belt curved treadmills reducing knee shear',
      'Real-time pacing splits across rowing, skiing, and running blocks',
      'Improved resting heart rate and recovery between lifting sets',
    ],
    weeklySchedule: [
      { day: 'Tuesday', time: '07:00 AM · 07:00 PM', focus: 'Aerobic Engine & Pacing Control' },
      { day: 'Thursday', time: '07:00 AM · 07:00 PM', focus: 'Threshold Ergometer Intervals' },
      { day: 'Saturday', time: '09:30 AM', focus: 'Long Endurance Mixed Relay' },
    ],
    leadTrainerId: 'tr-karthik',
  },
  {
    id: 'prog-yoga',
    slug: 'yoga-mobility',
    name: 'Yoga & Mobility',
    category: 'Yoga',
    shortDescription: 'Restore joint range of motion, core stability, and mental clarity.',
    fullDescription:
      'An athletic synthesis of Vinyasa breathwork, end-range joint mobility, and myofascial decompression inside our timber-and-stone quiet studio. Designed to complement heavy resistance work and desk-bound schedules.',
    difficulty: 'All Levels',
    duration: '50 mins',
    caloriesEstimate: '180–260 kcal',
    image: '/src/assets/images/program_yoga_1795767519039.jpg',
    benefits: [
      'Thoracic, hip flexor, and ankle mobility for deeper squat mechanics',
      'Controlled parasympathetic breathwork to lower training stress',
      'Isometric core integration and spinal decompression sequences',
      'Small-group mat placement with personalized alignment cues',
    ],
    weeklySchedule: [
      { day: 'Monday', time: '07:30 AM · 07:30 PM', focus: 'Athletic Flow & Hip Opening' },
      { day: 'Wednesday', time: '07:30 AM · 07:30 PM', focus: 'Spine Decompression & Shoulder Mobility' },
      { day: 'Sunday', time: '08:30 AM', focus: 'Deep Restorative Recovery Session' },
    ],
    leadTrainerId: 'tr-priya',
  },
  {
    id: 'prog-hiit',
    slug: 'hiit-conditioning',
    name: 'HIIT',
    category: 'HIIT',
    shortDescription: 'High-output turf intervals engineered for speed, power, and grit.',
    fullDescription:
      'Explosive 45-minute conditioning circuits on our indoor sprint turf featuring battle ropes, weighted sled pushes, plyometric boxes, and assault sprints with timed work-to-rest intervals.',
    difficulty: 'Advanced',
    duration: '45 mins',
    caloriesEstimate: '550–740 kcal',
    image: '/src/assets/images/program_hiit_1795767518955.jpg',
    benefits: [
      'Explosive anaerobic power output and sprint acceleration',
      'Turf sleds, battle ropes, medicine ball slams, and plyo circuits',
      'Strict timer intervals keeping heart rate peaked safely',
      'High post-exercise oxygen consumption for metabolic conditioning',
    ],
    weeklySchedule: [
      { day: 'Tuesday', time: '06:00 AM · 06:00 PM', focus: 'Metabolic Turf & Battle Rope Circuits' },
      { day: 'Thursday', time: '06:00 AM · 06:00 PM', focus: 'Sled Drive & Plyometric Power' },
      { day: 'Saturday', time: '07:30 AM', focus: 'Partner Conditioning Gauntlet' },
    ],
    leadTrainerId: 'tr-karthik',
  },
  {
    id: 'prog-weight-loss',
    slug: 'weight-loss',
    name: 'Weight Loss',
    category: 'Weight Loss',
    shortDescription: 'Sustainable fat loss combining kettlebell density and habit coaching.',
    fullDescription:
      'A science-backed body recomposition track pairing full-body resistance circuits with practical South Indian & modern macro nutrition guidance so members shed body fat while preserving lean strength.',
    difficulty: 'Intermediate',
    duration: '55 mins',
    caloriesEstimate: '460–640 kcal',
    image: '/src/assets/images/program_weight_loss_1795767520185.jpg',
    benefits: [
      'High-density kettlebell and functional circuit blocks',
      'Bi-weekly waist, composition, and energy check-ins',
      'Sustainable nutrition framework built around everyday home meals',
      'Accountability tracking inside your FITORA member portal',
    ],
    weeklySchedule: [
      { day: 'Monday', time: '08:00 AM · 05:30 PM', focus: 'Kettlebell Density & Core Conditioning' },
      { day: 'Wednesday', time: '08:00 AM · 05:30 PM', focus: 'Full-Body Metabolic Resistance' },
      { day: 'Friday', time: '08:00 AM · 05:30 PM', focus: 'Cardio-Strength Superset Matrix' },
    ],
    leadTrainerId: 'tr-meera',
  },
  {
    id: 'prog-personal-training',
    slug: 'personal-training',
    name: 'Personal Training',
    category: 'Personal Training',
    shortDescription: 'One-on-one bespoke coaching tailored to your exact biomechanics.',
    fullDescription:
      'Private one-on-one coaching in dedicated training bays. Every program starts with a 45-minute movement screen and goal audit, delivering customized daily training blocks, live form correction, and nutrition strategy.',
    difficulty: 'All Levels',
    duration: '60 mins',
    caloriesEstimate: '400–580 kcal',
    image: '/src/assets/images/program_personal_training_1795767520705.jpg',
    benefits: [
      'Comprehensive postural & movement screening before Week 1',
      'Dedicated coach spotting, load calibration, and cueing every rep',
      'Flexible session rescheduling around work and travel in Chennai',
      'Integrated macro targets and recovery protocols',
    ],
    weeklySchedule: [
      { day: 'Mon – Sat', time: '05:30 AM – 09:30 PM', focus: 'Private Scheduled 1-on-1 Slots' },
      { day: 'Sunday', time: '07:00 AM – 01:00 PM', focus: 'Assessment & Mobility Review Slots' },
    ],
    leadTrainerId: 'tr-arjun',
  },
];

export const INITIAL_TRAINERS: Trainer[] = [
  {
    id: 'tr-arjun',
    slug: 'arjun-r',
    name: 'Arjun R',
    specialization: 'Strength & Conditioning',
    experienceYears: 9,
    shortBio:
      'Former collegiate powerlifter focused on barbell biomechanics, pain-free hypertrophy, and athletic force production.',
    fullBio:
      'Arjun leads FITORA’s strength architecture in Anna Nagar. Over nine years of coaching competitive athletes and working professionals, he has specialized in building strong backs, resilient knees, and measurable strength milestones.',
    rating: 4.9,
    sessionCountLabel: '210+ Sessions',
    image: '/src/assets/images/trainer_arjun_1795767520877.jpg',
    expertise: [
      'Barbell Squat, Bench & Deadlift Technique',
      'Hypertrophy Periodization',
      'Post-Rehab Return to Lifting',
      'Athletic Force & Power Development',
    ],
    certifications: [
      'Certified Strength & Conditioning Specialist (NSCA-CSCS)',
      'Olympic Weightlifting Level 2 Coach',
      'Sports Nutrition Foundations Certificate',
    ],
    availableSlots: ['06:00 AM – 07:00 AM', '08:00 AM – 09:00 AM', '05:30 PM – 06:30 PM', '07:00 PM – 08:00 PM'],
    programSlugs: ['strength-training', 'personal-training'],
  },
  {
    id: 'tr-priya',
    slug: 'priya-s',
    name: 'Priya S',
    specialization: 'Yoga & Mobility',
    experienceYears: 7,
    shortBio:
      'Blends traditional Ashtanga alignment with modern joint-mobility science to unlock fluid, injury-resistant movement.',
    fullBio:
      'Trained across Chennai and Mysuru, Priya bridges classical breath-led yoga with evidence-based articular mobility. Her sessions help heavy lifters move deeper into squats and help desk professionals eliminate neck and lower-back stiffness.',
    rating: 4.9,
    sessionCountLabel: '290+ Sessions',
    image: '/src/assets/images/trainer_priya_1795767521634.jpg',
    expertise: [
      'End-Range Joint Mobility',
      'Vinyasa & Ashtanga Sequencing',
      'Pranayama & Stress Recovery',
      'Spine & Pelvic Alignment',
    ],
    certifications: [
      'Registered Yoga Instructor (RYT 500-Hour)',
      'Functional Range Conditioning Specialist',
      'Pre & Post-Natal Movement Coach',
    ],
    availableSlots: ['06:30 AM – 07:30 AM', '09:00 AM – 10:00 AM', '06:00 PM – 07:00 PM', '07:30 PM – 08:30 PM'],
    programSlugs: ['yoga-mobility', 'personal-training'],
  },
  {
    id: 'tr-karthik',
    slug: 'karthik-v',
    name: 'Karthik V',
    specialization: 'HIIT & Cardio Conditioning',
    experienceYears: 8,
    shortBio:
      'Endurance runner and turf specialist coaching metabolic threshold blocks, sprint mechanics, and high-output stamina.',
    fullBio:
      'Karthik brings structured energy-system training to every conditioning class at FITORA. Whether preparing members for their first 10K along Marina Beach or maximizing anaerobic output on the turf, his pacing protocols deliver crisp results.',
    rating: 4.9,
    sessionCountLabel: '410+ Sessions',
    image: '/src/assets/images/trainer_karthik_1795767545704.jpg',
    expertise: [
      'HIIT Turf & Sled Conditioning',
      'VO2 Max & Threshold Pacing',
      'Running Mechanics & Footwork',
      'Kettlebell & Battle Rope Intervals',
    ],
    certifications: [
      'Metabolic Conditioning Specialist (ACE)',
      'Track & Sprint Mechanics Coach',
      'First Aid & AED Certified Responder',
    ],
    availableSlots: ['05:45 AM – 06:45 AM', '07:15 AM – 08:15 AM', '06:00 PM – 07:00 PM', '08:00 PM – 09:00 PM'],
    programSlugs: ['hiit-conditioning', 'cardio-fitness'],
  },
  {
    id: 'tr-meera',
    slug: 'meera-k',
    name: 'Meera K',
    specialization: 'Functional Training & Weight Loss',
    experienceYears: 6,
    shortBio:
      'Specializes in sustainable body recomposition, kettlebell flow, and realistic everyday Indian macro planning.',
    fullBio:
      'Meera coaches busy founders, parents, and students through lasting body recomposition. By combining efficient 50-minute resistance circuits with practical South Indian dietary tweaks, she builds habits that stick well beyond 12 weeks.',
    rating: 4.8,
    sessionCountLabel: '300+ Sessions',
    image: '/src/assets/images/trainer_meera_1795767522375.jpg',
    expertise: [
      'Sustainable Body Recomposition',
      'Kettlebell & Functional Circuits',
      'Habit & Macro Nutrition Coaching',
      'Women’s Strength Foundations',
    ],
    certifications: [
      'Functional Strength & Kettlebell Coach (SFG)',
      'Precision Nutrition Level 1 Certified',
      'Body Composition & Lifestyle Strategist',
    ],
    availableSlots: ['07:00 AM – 08:00 AM', '10:00 AM – 11:00 AM', '05:00 PM – 06:00 PM', '06:30 PM – 07:30 PM'],
    programSlugs: ['weight-loss', 'personal-training', 'strength-training'],
  },
];

export const INITIAL_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    audience: 'For independent daily lifters',
    monthlyPrice: 1999,
    features: [
      'Gym access (all days)',
      'Basic equipment & free-weight floor',
      'Locker & shower facility',
      'Initial fitness assessment',
    ],
    limits: {
      clubAccess: '05:30 AM – 10:30 PM Daily',
      groupClasses: 'Pay-per-drop-in',
      coachingSessions: '1 onboarding assessment',
      nutritionCheckins: 'General starter guide',
      bodyScans: 'Quarterly scan',
    },
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'For consistent group & guided training',
    monthlyPrice: 2999,
    popular: true,
    features: [
      'All Basic features included',
      'Unlimited group fitness classes',
      'Monthly diet consultation',
      'Digital progress tracking',
      'Priority trainer floor support',
    ],
    limits: {
      clubAccess: 'All-hours priority entry',
      groupClasses: 'Unlimited (HIIT, Yoga, Cardio)',
      coachingSessions: '2 floor technique reviews / mo',
      nutritionCheckins: 'Monthly 1-on-1 review',
      bodyScans: 'Monthly composition scan',
    },
  },
  {
    id: 'elite',
    name: 'Elite',
    audience: 'For accelerated 1-on-1 transformation',
    monthlyPrice: 4999,
    features: [
      'All Pro features included',
      '4 private personal training sessions / mo',
      'Custom periodized workout plan',
      'Tailored nutrition & macro plan',
      'Bi-weekly body composition analysis',
    ],
    limits: {
      clubAccess: 'All-hours + recovery lounge',
      groupClasses: 'Unlimited priority booking',
      coachingSessions: '4 private 1-on-1 sessions / mo',
      nutritionCheckins: 'Weekly coach macro check-in',
      bodyScans: 'Bi-weekly body composition analysis',
    },
  },
];

export const MEMBER_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Vikram Narayanan',
    role: 'Product Architect · Anna Nagar West',
    program: 'Strength Training & Pro Plan',
    before: 'Struggled with recurring lower-back stiffness after 10-hour desk days.',
    change: 'Trained 4 mornings a week with Arjun focusing on hip mobility and progressive deadlifts.',
    outcome: 'Added 45 kg to his deadlift in 14 weeks with zero morning back tension.',
  },
  {
    id: 'test-2',
    name: 'Divya Subramanian',
    role: 'Pediatric Dentist · Kilpauk',
    program: 'Weight Loss & Functional Circuits',
    before: 'Found crash diets unsustainable and felt exhausted during late clinic shifts.',
    change: 'Paired Meera’s 55-minute kettlebell sessions with realistic protein upgrades to home meals.',
    outcome: 'Dropped 7.4 kg of body fat over 16 weeks while sustaining afternoon energy.',
  },
  {
    id: 'test-3',
    name: 'Rohan Krishnamurthy',
    role: 'Marathon Runner · Shenoy Nagar',
    program: 'Cardio Fitness & Yoga Mobility',
    before: 'Hit a recurring pace plateau at 15 km with tight calves and poor sleep recovery.',
    change: 'Integrated Karthik’s threshold ergometer intervals alongside Priya’s Sunday mobility flow.',
    outcome: 'Shaved 9 minutes off his half-marathon time across one training cycle.',
  },
];

export const WEEKLY_ACTIVITY_DATA = [
  { day: 'Mon', minutes: 62, calories: 480 },
  { day: 'Tue', minutes: 45, calories: 540 },
  { day: 'Wed', minutes: 55, calories: 410 },
  { day: 'Thu', minutes: 48, calories: 590 },
  { day: 'Fri', minutes: 64, calories: 510 },
  { day: 'Sat', minutes: 50, calories: 430 },
  { day: 'Sun', minutes: 35, calories: 220 },
];

export const MONTHLY_PROGRESS_DATA = [
  { month: 'Jun', sessions: 12, strengthIndex: 64 },
  { month: 'Jul', sessions: 15, strengthIndex: 69 },
  { month: 'Aug', sessions: 17, strengthIndex: 74 },
  { month: 'Sep', sessions: 16, strengthIndex: 79 },
  { month: 'Oct', sessions: 19, strengthIndex: 85 },
  { month: 'Nov', sessions: 21, strengthIndex: 91 },
];

export const CONSISTENCY_DATA = [
  { week: 'Wk 1', adherence: 75 },
  { week: 'Wk 2', adherence: 82 },
  { week: 'Wk 3', adherence: 88 },
  { week: 'Wk 4', adherence: 94 },
];

export const ADMIN_REVENUE_DATA = [
  { month: 'Jun', revenue: 428000, newMembers: 24 },
  { month: 'Jul', revenue: 465000, newMembers: 29 },
  { month: 'Aug', revenue: 512000, newMembers: 33 },
  { month: 'Sep', revenue: 548000, newMembers: 36 },
  { month: 'Oct', revenue: 594000, newMembers: 41 },
  { month: 'Nov', revenue: 642000, newMembers: 47 },
];

export const INITIAL_WORKOUT_BLOCKS: WorkoutBlock[] = [
  {
    id: 'wb-chest',
    title: 'Chest & Triceps Strength',
    durationMinutes: 45,
    focus: 'Upper Push Hypertrophy',
    exercises: [
      { id: 'ex-1', name: 'Incline Dumbbell Press', sets: '4 × 8–10 reps', rest: '90s rest', completed: true },
      { id: 'ex-2', name: 'Barbell Bench Press', sets: '4 × 6–8 reps', rest: '120s rest', completed: false },
      { id: 'ex-3', name: 'Weighted Parallel Bar Dips', sets: '3 × 10 reps', rest: '75s rest', completed: false },
      { id: 'ex-4', name: 'Cable Overhead Triceps Extension', sets: '3 × 12–15 reps', rest: '60s rest', completed: false },
    ],
  },
  {
    id: 'wb-hiit',
    title: 'Cardio (HIIT) Finisher',
    durationMinutes: 20,
    focus: 'Anaerobic Turf Conditioning',
    exercises: [
      { id: 'ex-5', name: 'Battle Rope Alternating Slams', sets: '5 × 30s on / 30s off', rest: '30s rest', completed: false },
      { id: 'ex-6', name: 'Turf Prowler Sled Push', sets: '4 × 20m sprint', rest: '45s rest', completed: false },
    ],
  },
  {
    id: 'wb-core',
    title: 'Core & Spine Stability',
    durationMinutes: 15,
    focus: 'Anti-Rotation Control',
    exercises: [
      { id: 'ex-7', name: 'Hanging Leg Raises', sets: '3 × 12 reps', rest: '45s rest', completed: false },
      { id: 'ex-8', name: 'Pallof Press Hold', sets: '3 × 25s / side', rest: '30s rest', completed: false },
    ],
  },
];

export const INITIAL_MEMBERS: MemberAccount[] = [
  {
    id: 'mem-1',
    name: 'Siddharth Menon',
    email: 'siddharth.m@fitoraclub.in',
    phone: '+91 98400 22101',
    role: 'admin',
    activePlanId: 'pro',
    billingCycle: 'monthly',
    remainingDays: 27,
    completedWorkouts: 12,
    totalPlannedSessions: 16,
    fitnessProgressPct: 72,
    goal: 'Build lean upper-body strength & 5K conditioning',
    joinedDate: '2026-08-14',
    status: 'Active',
  },
  {
    id: 'mem-2',
    name: 'Ananya Sundaram',
    email: 'ananya.s@fitoraclub.in',
    phone: '+91 98400 22102',
    role: 'member',
    activePlanId: 'elite',
    billingCycle: 'quarterly',
    remainingDays: 64,
    completedWorkouts: 19,
    totalPlannedSessions: 22,
    fitnessProgressPct: 86,
    goal: 'Athletic mobility & strength symmetry',
    joinedDate: '2026-06-03',
    status: 'Active',
  },
  {
    id: 'mem-3',
    name: 'Pranav Natarajan',
    email: 'pranav.n@fitoraclub.in',
    phone: '+91 98400 22103',
    role: 'member',
    activePlanId: 'basic',
    billingCycle: 'annual',
    remainingDays: 215,
    completedWorkouts: 9,
    totalPlannedSessions: 14,
    fitnessProgressPct: 64,
    goal: 'Consistent morning strength routine',
    joinedDate: '2026-09-20',
    status: 'Active',
  },
];
