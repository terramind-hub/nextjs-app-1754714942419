import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function to merge Tailwind CSS classes with clsx
 * Handles conditional classes and removes conflicts
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format duration in seconds to human readable format
 */
export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`
  }
  
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  
  if (minutes < 60) {
    return remainingSeconds > 0 ? `${minutes}m ${remainingSeconds}s` : `${minutes}m`
  }
  
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  
  if (remainingMinutes > 0) {
    return `${hours}h ${remainingMinutes}m`
  }
  
  return `${hours}h`
}

/**
 * Format time in HH:MM:SS format
 */
export function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  
  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  
  return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

/**
 * Calculate calories burned based on activity type, duration, and weight
 */
export function calculateCalories(
  activityType: string,
  durationMinutes: number,
  weightKg: number = 70
): number {
  // MET (Metabolic Equivalent of Task) values for different activities
  const metValues: Record<string, number> = {
    'strength': 6.0,
    'cardio': 8.0,
    'flexibility': 2.5,
    'sports': 7.0,
    'running': 11.0,
    'cycling': 8.0,
    'swimming': 10.0,
    'walking': 3.5,
    'yoga': 3.0,
    'pilates': 3.0,
    'hiit': 12.0,
    'crossfit': 10.0
  }
  
  const met = metValues[activityType.toLowerCase()] || 5.0
  
  // Calories = MET × weight (kg) × time (hours)
  return Math.round(met * weightKg * (durationMinutes / 60))
}

/**
 * Calculate BMI (Body Mass Index)
 */
export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightM = heightCm / 100
  return Number((weightKg / (heightM * heightM)).toFixed(1))
}

/**
 * Get BMI category based on BMI value
 */
export function getBMICategory(bmi: number): {
  category: string
  color: string
  description: string
} {
  if (bmi < 18.5) {
    return {
      category: 'Underweight',
      color: 'text-blue-600',
      description: 'Below normal weight'
    }
  } else if (bmi < 25) {
    return {
      category: 'Normal',
      color: 'text-green-600',
      description: 'Healthy weight range'
    }
  } else if (bmi < 30) {
    return {
      category: 'Overweight',
      color: 'text-yellow-600',
      description: 'Above normal weight'
    }
  } else {
    return {
      category: 'Obese',
      color: 'text-red-600',
      description: 'Significantly above normal weight'
    }
  }
}

/**
 * Calculate age from birth date
 */
export function calculateAge(birthDate: string): number {
  const today = new Date()
  const birth = new Date(birthDate)
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  
  return age
}

/**
 * Format date to readable string
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

/**
 * Format date to relative time (e.g., "2 days ago")
 */
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) {
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    if (diffHours === 0) {
      const diffMinutes = Math.floor(diffMs / (1000 * 60))
      return diffMinutes <= 1 ? 'Just now' : `${diffMinutes} minutes ago`
    }
    return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`
  } else if (diffDays === 1) {
    return 'Yesterday'
  } else if (diffDays < 7) {
    return `${diffDays} days ago`
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7)
    return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`
  } else if (diffDays < 365) {
    const months = Math.floor(diffDays / 30)
    return months === 1 ? '1 month ago' : `${months} months ago`
  } else {
    const years = Math.floor(diffDays / 365)
    return years === 1 ? '1 year ago' : `${years} years ago`
  }
}

/**
 * Calculate days remaining until a target date
 */
export function getDaysRemaining(targetDate: string): number {
  const today = new Date()
  const target = new Date(targetDate)
  const diffTime = target.getTime() - today.getTime()
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
}

/**
 * Calculate progress percentage
 */
export function calculateProgress(current: number, target: number): number {
  if (target <= 0) return 0
  return Math.min(Math.round((current / target) * 100), 100)
}

/**
 * Generate a random ID
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

/**
 * Debounce function to limit function calls
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout)
    }
    
    timeout = setTimeout(() => {
      func(...args)
    }, wait)
  }
}

/**
 * Clamp a number between min and max values
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/**
 * Convert weight between units
 */
export function convertWeight(weight: number, from: 'kg' | 'lbs', to: 'kg' | 'lbs'): number {
  if (from === to) return weight
  
  if (from === 'kg' && to === 'lbs') {
    return Number((weight * 2.20462).toFixed(1))
  } else {
    return Number((weight / 2.20462).toFixed(1))
  }
}

/**
 * Convert height between units
 */
export function convertHeight(height: number, from: 'cm' | 'ft', to: 'cm' | 'ft'): number {
  if (from === to) return height
  
  if (from === 'cm' && to === 'ft') {
    return Number((height / 30.48).toFixed(1))
  } else {
    return Number((height * 30.48).toFixed(0))
  }
}

/**
 * Get workout intensity color
 */
export function getIntensityColor(intensity: string): string {
  const colors: Record<string, string> = {
    'low': 'text-green-600 bg-green-50',
    'moderate': 'text-yellow-600 bg-yellow-50',
    'high': 'text-orange-600 bg-orange-50',
    'very high': 'text-red-600 bg-red-50'
  }
  
  return colors[intensity.toLowerCase()] || 'text-gray-600 bg-gray-50'
}

/**
 * Get difficulty color
 */
export function getDifficultyColor(difficulty: string): string {
  const colors: Record<string, string> = {
    'beginner': 'text-green-600 bg-green-50',
    'intermediate': 'text-yellow-600 bg-yellow-50',
    'advanced': 'text-red-600 bg-red-50'
  }
  
  return colors[difficulty.toLowerCase()] || 'text-gray-600 bg-gray-50'
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Validate phone number format
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/
  return phoneRegex.test(phone)
}

/**
 * Format number with commas
 */
export function formatNumber(num: number): string {
  return num.toLocaleString()
}

/**
 * Get percentage change between two values
 */
export function getPercentageChange(oldValue: number, newValue: number): number {
  if (oldValue === 0) return newValue > 0 ? 100 : 0
  return Number(((newValue - oldValue) / oldValue * 100).toFixed(1))
}