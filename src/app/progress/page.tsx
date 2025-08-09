'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Target, 
  Activity, 
  Dumbbell, 
  Heart, 
  Clock, 
  Flame,
  BarChart3,
  Trophy,
  Zap,
  Timer
} from 'lucide-react';
import { ProgressCharts } from '@/components/ProgressCharts';

export const metadata: Metadata = {
  title: 'Progress Tracking - FitTracker',
  description: 'Track your fitness progress and achievements',
};

interface ProgressMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number;
  changeType: 'increase' | 'decrease';
  target?: number;
  icon: any;
  color: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'milestone' | 'streak' | 'personal_record' | 'goal_completed';
  icon: any;
}

interface WorkoutStat {
  period: string;
  workouts: number;
  duration: number;
  calories: number;
  avgHeartRate: number;
}

export default function ProgressPage() {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('all');

  // Sample progress metrics
  const progressMetrics: ProgressMetric[] = [
    {
      id: 'weight',
      name: 'Weight',
      value: 72.5,
      unit: 'kg',
      change: -2.3,
      changeType: 'decrease',
      target: 70,
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 'body_fat',
      name: 'Body Fat',
      value: 15.2,
      unit: '%',
      change: -1.8,
      changeType: 'decrease',
      target: 12,
      icon: Activity,
      color: 'text-green-600'
    },
    {
      id: 'muscle_mass',
      name: 'Muscle Mass',
      value: 58.3,
      unit: 'kg',
      change: 1.2,
      changeType: 'increase',
      target: 60,
      icon: Dumbbell,
      color: 'text-purple-600'
    },
    {
      id: 'vo2_max',
      name: 'VO2 Max',
      value: 52,
      unit: 'ml/kg/min',
      change: 3,
      changeType: 'increase',
      target: 55,
      icon: Heart,
      color: 'text-red-600'
    },
    {
      id: 'resting_hr',
      name: 'Resting HR',
      value: 58,
      unit: 'bpm',
      change: -4,
      changeType: 'decrease',
      target: 55,
      icon: Heart,
      color: 'text-pink-600'
    },
    {
      id: 'flexibility',
      name: 'Flexibility Score',
      value: 78,
      unit: '%',
      change: 8,
      changeType: 'increase',
      target: 85,
      icon: Zap,
      color: 'text-orange-600'
    }
  ];

  // Sample achievements
  const recentAchievements: Achievement[] = [
    {
      id: '1',
      title: '30-Day Streak',
      description: 'Completed workouts for 30 consecutive days',
      date: '2024-01-15',
      type: 'streak',
      icon: Flame
    },
    {
      id: '2',
      title: 'Personal Record',
      description: 'New deadlift PR: 120kg',
      date: '2024-01-12',
      type: 'personal_record',
      icon: Trophy
    },
    {
      id: '3',
      title: 'Weight Goal Achieved',
      description: 'Reached target weight of 72kg',
      date: '2024-01-10',
      type: 'goal_completed',
      icon: Target
    },
    {
      id: '4',
      title: '100 Workouts',
      description: 'Completed 100 total workouts',
      date: '2024-01-08',
      type: 'milestone',
      icon: BarChart3
    }
  ];

  // Sample workout statistics
  const workoutStats: WorkoutStat[] = [
    {
      period: 'This Week',
      workouts: 5,
      duration: 285,
      calories: 1420,
      avgHeartRate: 142
    },
    {
      period: 'Last Week',
      workouts: 4,
      duration: 240,
      calories: 1180,
      avgHeartRate: 138
    },
    {
      period: 'This Month',
      workouts: 18,
      duration: 1080,
      calories: 5640,
      avgHeartRate: 140
    },
    {
      period: 'Last Month',
      workouts: 16,
      duration: 960,
      calories: 4920,
      avgHeartRate: 136
    }
  ];

  const getAchievementColor = (type: Achievement['type']) => {
    switch (type) {
      case 'milestone':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'streak':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'personal_record':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'goal_completed':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const calculateProgress = (current: number, target?: number) => {
    if (!target) return 0;
    return Math.min((current / target) * 100, 100);
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Progress Tracking</h1>
          <p className="text-muted-foreground">Monitor your fitness journey and achievements</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
              <SelectItem value="1y">1 Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="metrics" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="metrics">Metrics</TabsTrigger>
          <TabsTrigger value="charts">Charts</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="statistics">Statistics</TabsTrigger>
        </TabsList>

        {/* Progress Metrics Tab */}
        <TabsContent value="metrics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {progressMetrics.map((metric) => {
              const Icon = metric.icon;
              const progress = calculateProgress(metric.value, metric.target);
              
              return (
                <Card key={metric.id} className="relative overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className={`h-5 w-5 ${metric.color}`} />
                        <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                      </div>
                      <Badge 
                        variant={metric.changeType === 'increase' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {metric.changeType === 'increase' ? (
                          <TrendingUp className="h-3 w-3 mr-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 mr-1" />
                        )}
                        {Math.abs(metric.change)}{metric.unit}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold">{metric.value}</span>
                      <span className="text-sm text-muted-foreground">{metric.unit}</span>
                    </div>
                    
                    {metric.target && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Progress to goal</span>
                          <span>{metric.target}{metric.unit}</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          {progress.toFixed(1)}% complete
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Charts Tab */}
        <TabsContent value="charts" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <CardTitle>Progress Charts</CardTitle>
                  <CardDescription>Visual representation of your fitness progress</CardDescription>
                </div>
                <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select metric" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Metrics</SelectItem>
                    <SelectItem value="weight">Weight</SelectItem>
                    <SelectItem value="body_fat">Body Fat</SelectItem>
                    <SelectItem value="muscle_mass">Muscle Mass</SelectItem>
                    <SelectItem value="vo2_max">VO2 Max</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <ProgressCharts timeRange={timeRange} selectedMetric={selectedMetric} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentAchievements.map((achievement) => {
              const Icon = achievement.icon;
              
              return (
                <Card key={achievement.id} className="relative overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">{achievement.title}</CardTitle>
                          <Badge className={getAchievementColor(achievement.type)}>
                            {achievement.type.replace('_', ' ')}
                          </Badge>
                        </div>
                        <CardDescription className="mt-1">
                          {achievement.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(achievement.date).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Statistics Tab */}
        <TabsContent value="statistics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {workoutStats.map((stat, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="text-lg">{stat.period}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Dumbbell className="h-4 w-4" />
                        <span>Workouts</span>
                      </div>
                      <p className="text-2xl font-bold">{stat.workouts}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>Duration</span>
                      </div>
                      <p className="text-2xl font-bold">{formatDuration(stat.duration)}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Flame className="h-4 w-4" />
                        <span>Calories</span>
                      </div>
                      <p className="text-2xl font-bold">{stat.calories.toLocaleString()}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Heart className="h-4 w-4" />
                        <span>Avg HR</span>
                      </div>
                      <p className="text-2xl font-bold">{stat.avgHeartRate} bpm</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Weekly Progress Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Progress Summary</CardTitle>
              <CardDescription>Your workout consistency over the past weeks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { week: 'This Week', completed: 5, target: 5, percentage: 100 },
                  { week: 'Last Week', completed: 4, target: 5, percentage: 80 },
                  { week: '2 Weeks Ago', completed: 6, target: 5, percentage: 120 },
                  { week: '3 Weeks Ago', completed: 3, target: 5, percentage: 60 },
                ].map((week, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{week.week}</span>
                      <span className="text-sm text-muted-foreground">
                        {week.completed}/{week.target} workouts
                      </span>
                    </div>
                    <Progress value={week.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}