// Core fitness tracking types and interfaces

export type WorkoutType = 'strength' | 'cardio' | 'flexibility' | 'sports' | 'other';

export type ExerciseCategory = 'strength' | 'cardio' | 'flexibility' | 'sports' | 'functional' | 'balance';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export type IntensityLevel = 'low' | 'moderate' | 'high' | 'very-high';

export type GoalType = 'weight-loss' | 'muscle-gain' | 'endurance' | 'strength' | 'flexibility' | 'general-fitness';

export type GoalStatus = 'active' | 'completed' | 'paused' | 'cancelled';

export type GoalPriority = 'low' | 'medium' | 'high' | 'critical';

export type EquipmentType = 'none' | 'dumbbells' | 'barbell' | 'resistance-bands' | 'kettlebell' | 'machine' | 'cardio-equipment' | 'bodyweight' | 'other';

export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'arms' | 'legs' | 'core' | 'glutes' | 'calves' | 'full-body';

export type AchievementType = 'workout-streak' | 'weight-milestone' | 'distance-milestone' | 'time-milestone' | 'strength-milestone' | 'consistency' | 'goal-completion';

export type MetricType = 'weight' | 'body-fat' | 'muscle-mass' | 'bmi' | 'measurements' | 'performance';

export type UnitSystem = 'metric' | 'imperial';

export type WeightUnit = 'kg' | 'lbs';

export type DistanceUnit = 'km' | 'miles';

export type HeightUnit = 'cm' | 'ft-in';

// Exercise related interfaces
export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  muscleGroups: MuscleGroup[];
  equipment: EquipmentType[];
  difficulty: DifficultyLevel;
  instructions: string[];
  tips?: string[];
  sets?: number;
  reps?: number;
  weight?: number;
  duration?: number; // in seconds
  distance?: number; // in meters/km
  restTime?: number; // in seconds
  calories?: number;
  notes?: string;
  isFavorite?: boolean;
  videoUrl?: string;
  imageUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Workout related interfaces
export interface Workout {
  id: string;
  name: string;
  type: WorkoutType;
  description?: string;
  exercises: Exercise[];
  duration: number; // in minutes
  calories: number;
  intensity: IntensityLevel;
  date: Date;
  notes?: string;
  isCompleted: boolean;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  type: WorkoutType;
  description?: string;
  exercises: Omit<Exercise, 'id'>[];
  estimatedDuration: number;
  estimatedCalories: number;
  difficulty: DifficultyLevel;
  tags: string[];
  isPublic: boolean;
  createdBy?: string;
  createdAt: Date;
}

// Goal related interfaces
export interface Goal {
  id: string;
  title: string;
  description?: string;
  type: GoalType;
  status: GoalStatus;
  priority: GoalPriority;
  targetValue: number;
  currentValue: number;
  unit: string;
  startDate: Date;
  targetDate: Date;
  completedDate?: Date;
  milestones: Milestone[];
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Milestone {
  id: string;
  title: string;
  description?: string;
  targetValue: number;
  isCompleted: boolean;
  completedDate?: Date;
  reward?: string;
}

// Progress tracking interfaces
export interface ProgressEntry {
  id: string;
  date: Date;
  type: MetricType;
  value: number;
  unit: string;
  notes?: string;
  createdAt: Date;
}

export interface BodyMeasurement {
  id: string;
  date: Date;
  weight?: number;
  bodyFat?: number;
  muscleMass?: number;
  bmi?: number;
  measurements: {
    chest?: number;
    waist?: number;
    hips?: number;
    biceps?: number;
    thighs?: number;
    neck?: number;
  };
  notes?: string;
  createdAt: Date;
}

export interface PerformanceMetric {
  id: string;
  exerciseId: string;
  exerciseName: string;
  date: Date;
  sets: {
    reps: number;
    weight?: number;
    duration?: number;
    distance?: number;
    restTime?: number;
  }[];
  personalRecord?: boolean;
  notes?: string;
  createdAt: Date;
}

// Achievement and streak interfaces
export interface Achievement {
  id: string;
  title: string;
  description: string;
  type: AchievementType;
  icon: string;
  requirement: number;
  progress: number;
  isUnlocked: boolean;
  unlockedDate?: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
}

export interface Streak {
  id: string;
  type: 'workout' | 'goal' | 'habit';
  current: number;
  longest: number;
  lastActivity: Date;
  isActive: boolean;
}

// User profile interfaces
export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  height?: number;
  weight?: number;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  fitnessGoals: GoalType[];
  preferredUnits: UnitSystem;
  timezone: string;
  avatar?: string;
  bio?: string;
  isPublic: boolean;
  joinDate: Date;
  lastActive: Date;
  preferences: UserPreferences;
  stats: UserStats;
}

export interface UserPreferences {
  notifications: NotificationSettings;
  privacy: PrivacySettings;
  workout: WorkoutPreferences;
  display: DisplayPreferences;
}

export interface NotificationSettings {
  workoutReminders: boolean;
  goalDeadlines: boolean;
  achievements: boolean;
  weeklyProgress: boolean;
  socialUpdates: boolean;
  email: boolean;
  push: boolean;
  sms: boolean;
}

export interface PrivacySettings {
  profileVisibility: 'public' | 'friends' | 'private';
  workoutVisibility: 'public' | 'friends' | 'private';
  progressVisibility: 'public' | 'friends' | 'private';
  allowFriendRequests: boolean;
  showOnlineStatus: boolean;
  dataSharing: boolean;
}

export interface WorkoutPreferences {
  defaultRestTime: number;
  autoStartTimer: boolean;
  playWorkoutMusic: boolean;
  voiceCoaching: boolean;
  formReminders: boolean;
  progressPhotos: boolean;
}

export interface DisplayPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  firstDayOfWeek: 'sunday' | 'monday';
  chartType: 'line' | 'bar' | 'area';
}

export interface UserStats {
  totalWorkouts: number;
  totalDuration: number; // in minutes
  totalCalories: number;
  currentStreak: number;
  longestStreak: number;
  averageWorkoutsPerWeek: number;
  favoriteWorkoutType: WorkoutType;
  totalAchievements: number;
  level: number;
  experience: number;
  joinedChallenges: number;
  completedGoals: number;
}

// Dashboard and analytics interfaces
export interface DashboardMetric {
  id: string;
  title: string;
  value: number | string;
  unit?: string;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  period: 'today' | 'week' | 'month' | 'year';
  icon: string;
  color: string;
  target?: number;
  progress?: number;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
  category?: string;
}

export interface AnalyticsData {
  workoutFrequency: ChartDataPoint[];
  caloriesBurned: ChartDataPoint[];
  strengthProgress: ChartDataPoint[];
  bodyWeight: ChartDataPoint[];
  workoutDuration: ChartDataPoint[];
  exerciseDistribution: {
    category: ExerciseCategory;
    count: number;
    percentage: number;
  }[];
  monthlyStats: {
    month: string;
    workouts: number;
    calories: number;
    duration: number;
    avgIntensity: number;
  }[];
}

// Social and community interfaces
export interface Friend {
  id: string;
  userId: string;
  friendId: string;
  status: 'pending' | 'accepted' | 'blocked';
  createdAt: Date;
  acceptedAt?: Date;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'individual' | 'group';
  category: ExerciseCategory;
  startDate: Date;
  endDate: Date;
  target: number;
  unit: string;
  participants: string[];
  leaderboard: {
    userId: string;
    progress: number;
    rank: number;
  }[];
  isActive: boolean;
  createdBy: string;
  createdAt: Date;
}

// Nutrition interfaces (basic for fitness tracking)
export interface NutritionEntry {
  id: string;
  date: Date;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  water: number; // in ml
  notes?: string;
  createdAt: Date;
}

// Utility types
export type SortOrder = 'asc' | 'desc';

export type FilterOptions = {
  dateRange?: {
    start: Date;
    end: Date;
  };
  workoutType?: WorkoutType[];
  difficulty?: DifficultyLevel[];
  category?: ExerciseCategory[];
  equipment?: EquipmentType[];
  muscleGroups?: MuscleGroup[];
  intensity?: IntensityLevel[];
  status?: GoalStatus[];
  priority?: GoalPriority[];
};

export type SortOptions = {
  field: string;
  order: SortOrder;
};

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: SortOrder;
  search?: string;
  filters?: FilterOptions;
}

// Form types
export interface WorkoutFormData {
  name: string;
  type: WorkoutType;
  description?: string;
  exercises: Omit<Exercise, 'id'>[];
  date: Date;
  notes?: string;
}

export interface ExerciseFormData {
  name: string;
  category: ExerciseCategory;
  muscleGroups: MuscleGroup[];
  equipment: EquipmentType[];
  difficulty: DifficultyLevel;
  instructions: string[];
  tips?: string[];
  videoUrl?: string;
  imageUrl?: string;
}

export interface GoalFormData {
  title: string;
  description?: string;
  type: GoalType;
  priority: GoalPriority;
  targetValue: number;
  unit: string;
  targetDate: Date;
  milestones?: Omit<Milestone, 'id' | 'isCompleted' | 'completedDate'>[];
}

// Validation schemas (for use with form libraries)
export interface ValidationError {
  field: string;
  message: string;
}

export interface FormState<T> {
  data: T;
  errors: ValidationError[];
  isValid: boolean;
  isSubmitting: boolean;
  isDirty: boolean;
}

// Export all types for easy importing
export type {
  // Re-export all the types for convenience
  WorkoutType,
  ExerciseCategory,
  DifficultyLevel,
  IntensityLevel,
  GoalType,
  GoalStatus,
  GoalPriority,
  EquipmentType,
  MuscleGroup,
  AchievementType,
  MetricType,
  UnitSystem,
  WeightUnit,
  DistanceUnit,
  HeightUnit,
  SortOrder,
};