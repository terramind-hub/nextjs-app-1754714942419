'use client';

import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  Target, 
  TrendingUp, 
  Calendar, 
  Dumbbell, 
  Heart,
  Clock,
  Flame,
  Trophy,
  Plus
} from 'lucide-react';
import Link from 'next/link';
import { DashboardMetrics } from '@/components/DashboardMetrics';

export const metadata: Metadata = {
  title: 'Dashboard - FitTracker',
  description: 'Your fitness dashboard with metrics and progress overview',
};

export default function DashboardPage() {
  // Mock data - in a real app, this would come from your data layer
  const todaysWorkouts = [
    {
      id: 1,
      name: 'Morning Cardio',
      type: 'Cardio',
      duration: 30,
      calories: 250,
      completed: true,
    },
    {
      id: 2,
      name: 'Upper Body Strength',
      type: 'Strength',
      duration: 45,
      calories: 180,
      completed: false,
    },
  ];

  const recentAchievements = [
    {
      id: 1,
      title: 'Weekly Goal Reached',
      description: 'Completed 5 workouts this week',
      date: '2024-01-15',
      type: 'weekly',
    },
    {
      id: 2,
      title: 'Personal Best',
      description: 'New record: 10km run in 45 minutes',
      date: '2024-01-14',
      type: 'personal',
    },
    {
      id: 3,
      title: 'Consistency Streak',
      description: '7 days workout streak',
      date: '2024-01-13',
      type: 'streak',
    },
  ];

  const weeklyGoals = [
    {
      id: 1,
      title: 'Workout Sessions',
      current: 4,
      target: 5,
      unit: 'sessions',
    },
    {
      id: 2,
      title: 'Calories Burned',
      current: 1200,
      target: 1500,
      unit: 'calories',
    },
    {
      id: 3,
      title: 'Active Minutes',
      current: 180,
      target: 250,
      unit: 'minutes',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your fitness overview for today.
          </p>
        </div>
        <Link href="/workouts">
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Log Workout
          </Button>
        </Link>
      </div>

      {/* Dashboard Metrics Component */}
      <DashboardMetrics />

      {/* Today's Workouts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Workouts
            </CardTitle>
            <CardDescription>
              Your scheduled workouts for today
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {todaysWorkouts.length > 0 ? (
              todaysWorkouts.map((workout) => (
                <div
                  key={workout.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      {workout.type === 'Cardio' ? (
                        <Heart className="h-4 w-4 text-primary" />
                      ) : (
                        <Dumbbell className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium">{workout.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {workout.duration} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame className="h-3 w-3" />
                          {workout.calories} cal
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge variant={workout.completed ? 'default' : 'secondary'}>
                    {workout.completed ? 'Completed' : 'Pending'}
                  </Badge>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No workouts scheduled for today</p>
                <Link href="/workouts">
                  <Button variant="outline" className="mt-2">
                    Schedule a Workout
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Recent Achievements
            </CardTitle>
            <CardDescription>
              Your latest fitness milestones
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className="flex items-start gap-3 p-3 border rounded-lg"
              >
                <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                  <Trophy className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(achievement.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Weekly Goals Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Weekly Goals Progress
          </CardTitle>
          <CardDescription>
            Track your progress towards this week's fitness goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            {weeklyGoals.map((goal) => {
              const progress = (goal.current / goal.target) * 100;
              return (
                <div key={goal.id} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">{goal.title}</h4>
                    <span className="text-sm text-muted-foreground">
                      {goal.current}/{goal.target} {goal.unit}
                    </span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {Math.round(progress)}% complete
                    </span>
                    <span className="text-muted-foreground">
                      {goal.target - goal.current} {goal.unit} remaining
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Jump to the most common tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/workouts">
              <Button variant="outline" className="w-full justify-start gap-2 h-auto p-4">
                <Dumbbell className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">Log Workout</div>
                  <div className="text-sm text-muted-foreground">Record your exercise</div>
                </div>
              </Button>
            </Link>
            <Link href="/exercises">
              <Button variant="outline" className="w-full justify-start gap-2 h-auto p-4">
                <Activity className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">Browse Exercises</div>
                  <div className="text-sm text-muted-foreground">Find new workouts</div>
                </div>
              </Button>
            </Link>
            <Link href="/progress">
              <Button variant="outline" className="w-full justify-start gap-2 h-auto p-4">
                <TrendingUp className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">View Progress</div>
                  <div className="text-sm text-muted-foreground">Check your stats</div>
                </div>
              </Button>
            </Link>
            <Link href="/goals">
              <Button variant="outline" className="w-full justify-start gap-2 h-auto p-4">
                <Target className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium">Set Goals</div>
                  <div className="text-sm text-muted-foreground">Plan your targets</div>
                </div>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}