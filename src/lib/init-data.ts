// Helper to initialize sample data for development
import { sampleWorkouts, sampleGoals, defaultUserProfile } from './data';

export function initializeSampleData() {
  // This can be used to populate localStorage or database with sample data
  if (typeof window !== 'undefined') {
    const existingWorkouts = localStorage.getItem('fitness-workouts');
    if (!existingWorkouts) {
      localStorage.setItem('fitness-workouts', JSON.stringify(sampleWorkouts));
    }
    
    const existingGoals = localStorage.getItem('fitness-goals');
    if (!existingGoals) {
      localStorage.setItem('fitness-goals', JSON.stringify(sampleGoals));
    }
    
    const existingProfile = localStorage.getItem('fitness-profile');
    if (!existingProfile) {
      localStorage.setItem('fitness-profile', JSON.stringify(defaultUserProfile));
    }
  }
}
