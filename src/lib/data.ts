// Mock data for the fitness tracker application
// This file contains sample data for development and testing purposes

import { generateId } from './utils';

// Exercise data
export const exerciseTemplates = [
  // Strength Training
  {
    id: generateId(),
    name: 'Push-ups',
    category: 'strength',
    muscleGroups: ['chest', 'shoulders', 'triceps'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    instructions: [
      'Start in a plank position with hands slightly wider than shoulders',
      'Lower your body until chest nearly touches the floor',
      'Push back up to starting position',
      'Keep your core tight throughout the movement'
    ],
    tips: 'Keep your body in a straight line from head to heels',
    duration: 0,
    sets: 3,
    reps: 10,
    weight: 0,
    restTime: 60,
    calories: 5,
    isFavorite: false
  },
  {
    id: generateId(),
    name: 'Squats',
    category: 'strength',
    muscleGroups: ['quadriceps', 'glutes', 'hamstrings'],
    equipment: 'bodyweight',
    difficulty: 'beginner',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower your body as if sitting back into a chair',
      'Keep your chest up and knees behind toes',
      'Return to starting position'
    ],
    tips: 'Keep your weight on your heels and chest up',
    duration: 0,
    sets: 3,
    reps: 15,
    weight: 0,
    restTime: 60,
    calories: 8,
    isFavorite: true
  },
  {
    id: generateId(),
    name: 'Deadlifts',
    category: 'strength',
    muscleGroups: ['hamstrings', 'glutes', 'back'],
    equipment: 'barbell',
    difficulty: 'intermediate',
    instructions: [
      'Stand with feet hip-width apart, bar over mid-foot',
      'Bend at hips and knees to grip the bar',
      'Keep chest up and back straight',
      'Drive through heels to lift the bar'
    ],
    tips: 'Keep the bar close to your body throughout the movement',
    duration: 0,
    sets: 3,
    reps: 8,
    weight: 135,
    restTime: 120,
    calories: 12,
    isFavorite: true
  },
  {
    id: generateId(),
    name: 'Bench Press',
    category: 'strength',
    muscleGroups: ['chest', 'shoulders', 'triceps'],
    equipment: 'barbell',
    difficulty: 'intermediate',
    instructions: [
      'Lie on bench with feet flat on floor',
      'Grip bar slightly wider than shoulders',
      'Lower bar to chest with control',
      'Press bar back to starting position'
    ],
    tips: 'Keep your shoulder blades retracted and core tight',
    duration: 0,
    sets: 3,
    reps: 10,
    weight: 155,
    restTime: 120,
    calories: 10,
    isFavorite: false
  },

  // Cardio
  {
    id: generateId(),
    name: 'Running',
    category: 'cardio',
    muscleGroups: ['legs', 'core'],
    equipment: 'none',
    difficulty: 'beginner',
    instructions: [
      'Start with a light warm-up walk',
      'Gradually increase pace to a comfortable run',
      'Maintain steady breathing',
      'Cool down with a walk'
    ],
    tips: 'Land on the middle of your foot and maintain good posture',
    duration: 30,
    sets: 1,
    reps: 0,
    weight: 0,
    restTime: 0,
    calories: 300,
    isFavorite: true
  },
  {
    id: generateId(),
    name: 'Cycling',
    category: 'cardio',
    muscleGroups: ['legs', 'glutes'],
    equipment: 'bike',
    difficulty: 'beginner',
    instructions: [
      'Adjust bike seat to proper height',
      'Start with easy pace for warm-up',
      'Maintain steady cadence',
      'Cool down with easy spinning'
    ],
    tips: 'Keep your core engaged and shoulders relaxed',
    duration: 45,
    sets: 1,
    reps: 0,
    weight: 0,
    restTime: 0,
    calories: 400,
    isFavorite: false
  },
  {
    id: generateId(),
    name: 'Jump Rope',
    category: 'cardio',
    muscleGroups: ['legs', 'shoulders', 'core'],
    equipment: 'jump rope',
    difficulty: 'intermediate',
    instructions: [
      'Hold rope handles at hip level',
      'Jump with both feet together',
      'Land softly on balls of feet',
      'Keep elbows close to body'
    ],
    tips: 'Start with short intervals and build up endurance',
    duration: 15,
    sets: 3,
    reps: 0,
    weight: 0,
    restTime: 60,
    calories: 150,
    isFavorite: true
  },

  // Flexibility
  {
    id: generateId(),
    name: 'Yoga Flow',
    category: 'flexibility',
    muscleGroups: ['full body'],
    equipment: 'yoga mat',
    difficulty: 'beginner',
    instructions: [
      'Start in mountain pose',
      'Flow through sun salutation sequence',
      'Hold each pose for 5-8 breaths',
      'End in savasana'
    ],
    tips: 'Focus on breath and listen to your body',
    duration: 30,
    sets: 1,
    reps: 0,
    weight: 0,
    restTime: 0,
    calories: 120,
    isFavorite: true
  },
  {
    id: generateId(),
    name: 'Stretching Routine',
    category: 'flexibility',
    muscleGroups: ['full body'],
    equipment: 'none',
    difficulty: 'beginner',
    instructions: [
      'Start with gentle neck rolls',
      'Stretch major muscle groups',
      'Hold each stretch for 30 seconds',
      'Breathe deeply throughout'
    ],
    tips: 'Never force a stretch - it should feel comfortable',
    duration: 20,
    sets: 1,
    reps: 0,
    weight: 0,
    restTime: 0,
    calories: 50,
    isFavorite: false
  }
];

// Sample workout data
export const sampleWorkouts = [
  {
    id: generateId(),
    name: 'Upper Body Strength',
    type: 'strength',
    duration: 45,
    exercises: [
      {
        id: generateId(),
        name: 'Push-ups',
        sets: 3,
        reps: 12,
        weight: 0,
        restTime: 60,
        notes: 'Focus on form'
      },
      {
        id: generateId(),
        name: 'Bench Press',
        sets: 3,
        reps: 10,
        weight: 155,
        restTime: 120,
        notes: 'Increase weight next session'
      },
      {
        id: generateId(),
        name: 'Pull-ups',
        sets: 3,
        reps: 8,
        weight: 0,
        restTime: 90,
        notes: 'Use assistance if needed'
      }
    ],
    date: new Date().toISOString().split('T')[0],
    completed: true,
    calories: 250,
    notes: 'Great session, felt strong'
  },
  {
    id: generateId(),
    name: 'Morning Cardio',
    type: 'cardio',
    duration: 30,
    exercises: [
      {
        id: generateId(),
        name: 'Running',
        sets: 1,
        reps: 0,
        weight: 0,
        restTime: 0,
        notes: 'Steady pace'
      }
    ],
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    completed: true,
    calories: 300,
    notes: 'Beautiful morning run'
  },
  {
    id: generateId(),
    name: 'Leg Day',
    type: 'strength',
    duration: 60,
    exercises: [
      {
        id: generateId(),
        name: 'Squats',
        sets: 4,
        reps: 12,
        weight: 185,
        restTime: 120,
        notes: 'Deep squats'
      },
      {
        id: generateId(),
        name: 'Deadlifts',
        sets: 3,
        reps: 8,
        weight: 225,
        restTime: 150,
        notes: 'Focus on form'
      },
      {
        id: generateId(),
        name: 'Lunges',
        sets: 3,
        reps: 10,
        weight: 0,
        restTime: 60,
        notes: 'Each leg'
      }
    ],
    date: new Date(Date.now() - 172800000).toISOString().split('T')[0],
    completed: true,
    calories: 400,
    notes: 'Challenging but rewarding'
  }
];

// Progress data for charts
export const progressData = {
  weight: [
    { date: '2024-01-01', value: 180 },
    { date: '2024-01-08', value: 179.5 },
    { date: '2024-01-15', value: 179 },
    { date: '2024-01-22', value: 178.5 },
    { date: '2024-01-29', value: 178 },
    { date: '2024-02-05', value: 177.5 },
    { date: '2024-02-12', value: 177 },
    { date: '2024-02-19', value: 176.5 },
    { date: '2024-02-26', value: 176 }
  ],
  workouts: [
    { date: '2024-01-01', value: 3 },
    { date: '2024-01-08', value: 4 },
    { date: '2024-01-15', value: 5 },
    { date: '2024-01-22', value: 4 },
    { date: '2024-01-29', value: 6 },
    { date: '2024-02-05', value: 5 },
    { date: '2024-02-12', value: 7 },
    { date: '2024-02-19', value: 6 },
    { date: '2024-02-26', value: 8 }
  ],
  calories: [
    { date: '2024-01-01', value: 2200 },
    { date: '2024-01-08', value: 2150 },
    { date: '2024-01-15', value: 2100 },
    { date: '2024-01-22', value: 2050 },
    { date: '2024-01-29', value: 2000 },
    { date: '2024-02-05', value: 1950 },
    { date: '2024-02-12', value: 1900 },
    { date: '2024-02-19', value: 1850 },
    { date: '2024-02-26', value: 1800 }
  ],
  strength: [
    { date: '2024-01-01', value: 135 },
    { date: '2024-01-08', value: 140 },
    { date: '2024-01-15', value: 145 },
    { date: '2024-01-22', value: 150 },
    { date: '2024-01-29', value: 155 },
    { date: '2024-02-05', value: 160 },
    { date: '2024-02-12', value: 165 },
    { date: '2024-02-19', value: 170 },
    { date: '2024-02-26', value: 175 }
  ]
};

// Goals data
export const sampleGoals = [
  {
    id: generateId(),
    title: 'Lose 10 pounds',
    description: 'Reach target weight of 170 lbs through consistent exercise and nutrition',
    category: 'weight',
    priority: 'high',
    status: 'active',
    targetValue: 170,
    currentValue: 176,
    unit: 'lbs',
    deadline: '2024-06-01',
    createdAt: '2024-01-01',
    milestones: [
      {
        id: generateId(),
        title: 'Lose first 5 pounds',
        targetValue: 175,
        completed: true,
        completedAt: '2024-02-15'
      },
      {
        id: generateId(),
        title: 'Reach 172 lbs',
        targetValue: 172,
        completed: false,
        completedAt: null
      }
    ]
  },
  {
    id: generateId(),
    title: 'Run 5K under 25 minutes',
    description: 'Improve running speed and endurance to complete 5K in under 25 minutes',
    category: 'cardio',
    priority: 'medium',
    status: 'active',
    targetValue: 25,
    currentValue: 28,
    unit: 'minutes',
    deadline: '2024-05-01',
    createdAt: '2024-01-15',
    milestones: [
      {
        id: generateId(),
        title: 'Run 5K under 30 minutes',
        targetValue: 30,
        completed: true,
        completedAt: '2024-02-01'
      },
      {
        id: generateId(),
        title: 'Run 5K under 27 minutes',
        targetValue: 27,
        completed: false,
        completedAt: null
      }
    ]
  },
  {
    id: generateId(),
    title: 'Bench Press 200 lbs',
    description: 'Increase bench press strength to lift 200 lbs for 1 rep max',
    category: 'strength',
    priority: 'high',
    status: 'active',
    targetValue: 200,
    currentValue: 175,
    unit: 'lbs',
    deadline: '2024-08-01',
    createdAt: '2024-01-01',
    milestones: [
      {
        id: generateId(),
        title: 'Bench Press 180 lbs',
        targetValue: 180,
        completed: true,
        completedAt: '2024-02-10'
      },
      {
        id: generateId(),
        title: 'Bench Press 190 lbs',
        targetValue: 190,
        completed: false,
        completedAt: null
      }
    ]
  },
  {
    id: generateId(),
    title: 'Workout 5 times per week',
    description: 'Maintain consistent workout schedule with 5 sessions per week',
    category: 'general',
    priority: 'medium',
    status: 'active',
    targetValue: 5,
    currentValue: 4,
    unit: 'workouts/week',
    deadline: '2024-12-31',
    createdAt: '2024-01-01',
    milestones: [
      {
        id: generateId(),
        title: 'Workout 3 times per week',
        targetValue: 3,
        completed: true,
        completedAt: '2024-01-20'
      },
      {
        id: generateId(),
        title: 'Workout 4 times per week',
        targetValue: 4,
        completed: true,
        completedAt: '2024-02-15'
      }
    ]
  }
];

// User profile data
export const defaultUserProfile = {
  id: generateId(),
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  dateOfBirth: '1990-05-15',
  gender: 'male',
  height: 70, // inches
  weight: 176, // pounds
  fitnessLevel: 'intermediate',
  goals: ['weight_loss', 'strength_building'],
  preferredWorkoutTime: 'morning',
  workoutFrequency: 4,
  avatar: null,
  location: 'San Francisco, CA',
  joinedAt: '2024-01-01',
  totalWorkouts: 45,
  totalCaloriesBurned: 12500,
  currentStreak: 7,
  longestStreak: 14,
  achievements: [
    {
      id: generateId(),
      title: 'First Workout',
      description: 'Completed your first workout',
      icon: 'trophy',
      unlockedAt: '2024-01-01',
      category: 'milestone'
    },
    {
      id: generateId(),
      title: '10 Workouts',
      description: 'Completed 10 workouts',
      icon: 'target',
      unlockedAt: '2024-01-15',
      category: 'milestone'
    },
    {
      id: generateId(),
      title: 'Week Warrior',
      description: 'Worked out 7 days in a row',
      icon: 'flame',
      unlockedAt: '2024-02-01',
      category: 'streak'
    },
    {
      id: generateId(),
      title: 'Strength Builder',
      description: 'Increased bench press by 25 lbs',
      icon: 'dumbbell',
      unlockedAt: '2024-02-10',
      category: 'strength'
    }
  ]
};

// Notification settings
export const defaultNotificationSettings = {
  workoutReminders: true,
  goalDeadlines: true,
  achievements: true,
  weeklyProgress: true,
  socialUpdates: false,
  emailNotifications: true,
  pushNotifications: true,
  reminderTime: '08:00',
  reminderDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']
};

// Privacy settings
export const defaultPrivacySettings = {
  profileVisibility: 'friends',
  workoutVisibility: 'private',
  progressVisibility: 'friends',
  achievementVisibility: 'public',
  allowFriendRequests: true,
  showOnlineStatus: true,
  dataSharing: false,
  analyticsOptOut: false
};

// Dashboard metrics
export const dashboardMetrics = {
  todayWorkouts: 1,
  weeklyWorkouts: 4,
  monthlyWorkouts: 16,
  totalWorkouts: 45,
  todayCalories: 350,
  weeklyCalories: 1400,
  monthlyCalories: 5600,
  totalCalories: 12500,
  currentStreak: 7,
  longestStreak: 14,
  activeGoals: 4,
  completedGoals: 2,
  totalActiveMinutes: 1250,
  averageWorkoutDuration: 45,
  favoriteExercise: 'Squats',
  strongestLift: 'Deadlift - 225 lbs'
};

// Equipment options
export const equipmentOptions = [
  'none',
  'bodyweight',
  'dumbbells',
  'barbell',
  'resistance_bands',
  'kettlebell',
  'medicine_ball',
  'pull_up_bar',
  'yoga_mat',
  'bike',
  'treadmill',
  'rowing_machine',
  'jump_rope',
  'foam_roller',
  'stability_ball',
  'cable_machine',
  'smith_machine',
  'leg_press',
  'lat_pulldown',
  'bench'
];

// Muscle groups
export const muscleGroups = [
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
  'forearms',
  'core',
  'abs',
  'quadriceps',
  'hamstrings',
  'glutes',
  'calves',
  'full_body',
  'legs',
  'arms',
  'upper_body',
  'lower_body'
];

// Workout types
export const workoutTypes = [
  'strength',
  'cardio',
  'flexibility',
  'sports',
  'martial_arts',
  'dance',
  'swimming',
  'cycling',
  'running',
  'hiking',
  'yoga',
  'pilates',
  'crossfit',
  'powerlifting',
  'bodybuilding',
  'calisthenics',
  'circuit',
  'hiit',
  'stretching',
  'rehabilitation'
];

// Exercise categories with metadata
export const exerciseCategories = {
  strength: {
    name: 'Strength Training',
    description: 'Build muscle and increase strength',
    color: 'blue',
    icon: 'dumbbell'
  },
  cardio: {
    name: 'Cardiovascular',
    description: 'Improve heart health and endurance',
    color: 'red',
    icon: 'heart'
  },
  flexibility: {
    name: 'Flexibility',
    description: 'Improve mobility and reduce tension',
    color: 'green',
    icon: 'zap'
  },
  sports: {
    name: 'Sports',
    description: 'Sport-specific training and activities',
    color: 'orange',
    icon: 'target'
  }
};

// Achievement templates
export const achievementTemplates = [
  {
    id: 'first_workout',
    title: 'First Steps',
    description: 'Complete your first workout',
    icon: 'play',
    category: 'milestone',
    requirement: { type: 'workout_count', value: 1 }
  },
  {
    id: 'workout_streak_7',
    title: 'Week Warrior',
    description: 'Work out 7 days in a row',
    icon: 'flame',
    category: 'streak',
    requirement: { type: 'streak', value: 7 }
  },
  {
    id: 'workout_count_50',
    title: 'Half Century',
    description: 'Complete 50 workouts',
    icon: 'trophy',
    category: 'milestone',
    requirement: { type: 'workout_count', value: 50 }
  },
  {
    id: 'calories_1000',
    title: 'Calorie Crusher',
    description: 'Burn 1000 calories in a single day',
    icon: 'flame',
    category: 'performance',
    requirement: { type: 'daily_calories', value: 1000 }
  },
  {
    id: 'goal_achiever',
    title: 'Goal Achiever',
    description: 'Complete your first fitness goal',
    icon: 'target',
    category: 'goal',
    requirement: { type: 'goals_completed', value: 1 }
  }
];

// Export all data as a single object for easy importing
export const fitnessData = {
  exerciseTemplates,
  sampleWorkouts,
  progressData,
  sampleGoals,
  defaultUserProfile,
  defaultNotificationSettings,
  defaultPrivacySettings,
  dashboardMetrics,
  equipmentOptions,
  muscleGroups,
  workoutTypes,
  exerciseCategories,
  achievementTemplates
};