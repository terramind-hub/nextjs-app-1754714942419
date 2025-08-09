import { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Activity, Target, TrendingUp, Calendar, Dumbbell, Heart } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'FitTracker - Your Personal Fitness Journey',
  description: 'Track your workouts, monitor progress, and achieve your fitness goals with FitTracker.',
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-2 bg-primary/10 rounded-full px-4 py-2">
                <Activity className="h-6 w-6 text-primary" />
                <span className="text-primary font-semibold">FitTracker</span>
              </div>
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Your Fitness Journey
              <span className="block text-primary">Starts Here</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Track workouts, monitor progress, and achieve your fitness goals with our comprehensive fitness tracking platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg px-8 py-3">
                <Link href="/dashboard">Get Started</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-3">
                <Link href="/exercises">Browse Exercises</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Everything You Need to Stay Fit
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Comprehensive tools to track, analyze, and improve your fitness journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Dashboard Feature */}
            <Card className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <Activity className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <CardTitle>Dashboard Overview</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Get a comprehensive view of your fitness metrics, recent workouts, and progress at a glance.
                </CardDescription>
                <div className="mt-4">
                  <Button asChild variant="ghost" className="p-0 h-auto">
                    <Link href="/dashboard" className="text-primary hover:text-primary/80">
                      View Dashboard →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Workout Tracking */}
            <Card className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                    <Dumbbell className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <CardTitle>Workout Tracking</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Log your workouts with detailed exercise tracking, sets, reps, and weights for complete records.
                </CardDescription>
                <div className="mt-4">
                  <Button asChild variant="ghost" className="p-0 h-auto">
                    <Link href="/workouts" className="text-primary hover:text-primary/80">
                      Track Workouts →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Progress Analytics */}
            <Card className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <CardTitle>Progress Analytics</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Visualize your progress with detailed charts and statistics to stay motivated and on track.
                </CardDescription>
                <div className="mt-4">
                  <Button asChild variant="ghost" className="p-0 h-auto">
                    <Link href="/progress" className="text-primary hover:text-primary/80">
                      View Progress →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Exercise Library */}
            <Card className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                    <Heart className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <CardTitle>Exercise Library</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Explore hundreds of exercises across different categories with detailed instructions and tips.
                </CardDescription>
                <div className="mt-4">
                  <Button asChild variant="ghost" className="p-0 h-auto">
                    <Link href="/exercises" className="text-primary hover:text-primary/80">
                      Browse Exercises →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Goal Setting */}
            <Card className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                    <Target className="h-6 w-6 text-red-600 dark:text-red-400" />
                  </div>
                  <CardTitle>Goal Setting</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Set personalized fitness goals and track your achievements with milestone celebrations.
                </CardDescription>
                <div className="mt-4">
                  <Button asChild variant="ghost" className="p-0 h-auto">
                    <Link href="/goals" className="text-primary hover:text-primary/80">
                      Set Goals →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Profile Management */}
            <Card className="group hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
                    <Calendar className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <CardTitle>Profile & Settings</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Customize your profile, preferences, and app settings for a personalized experience.
                </CardDescription>
                <div className="mt-4">
                  <Button asChild variant="ghost" className="p-0 h-auto">
                    <Link href="/profile" className="text-primary hover:text-primary/80">
                      Manage Profile →
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Start Your Journey Today
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Join thousands of users who are already achieving their fitness goals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-gray-600 dark:text-gray-300">Exercises Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-gray-600 dark:text-gray-300">Workouts Logged</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-gray-600 dark:text-gray-300">Goal Achievement Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-gray-600 dark:text-gray-300">Progress Tracking</div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="text-lg px-8 py-3">
              <Link href="/dashboard">Start Tracking Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}