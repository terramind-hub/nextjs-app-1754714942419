'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Activity, Target, TrendingUp, Calendar, Dumbbell, Heart, Clock, Flame, Trophy, Zap, Timer, BarChart3 } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: React.ComponentType<any>;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  progress?: number;
  badge?: {
    text: string;
    variant: 'default' | 'secondary' | 'destructive' | 'outline';
  };
}

interface DashboardMetric {
  id: string;
  title: string;
  value: string | number;
  description: string;
  icon: React.ComponentType<any>;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  progress?: number;
  badge?: {
    text: string;
    variant: 'default' | 'secondary' | 'destructive' | 'outline';
  };
}

function MetricCard({ title, value, description, icon: Icon, trend, progress, badge }: MetricCardProps) {
  return (
    <Card className="metric-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="flex items-center gap-2">
          {badge && (
            <Badge variant={badge.variant} className="text-xs">
              {badge.text}
            </Badge>
          )}
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold metric-value">{value}</div>
        <p className="text-xs text-muted-foreground metric-label">{description}</p>
        
        {trend && (
          <div className={`flex items-center pt-1 text-xs metric-change ${trend.isPositive ? 'positive' : 'negative'}`}>
            <TrendingUp className={`mr-1 h-3 w-3 ${trend.isPositive ? 'text-green-500' : 'text-red-500 rotate-180'}`} />
            <span className={trend.isPositive ? 'text-green-500' : 'text-red-500'}>
              {trend.isPositive ? '+' : ''}{trend.value}%
            </span>
            <span className="text-muted-foreground ml-1">from last week</span>
          </div>
        )}
        
        {progress !== undefined && (
          <div className="pt-2">
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground mt-1">{progress}% of weekly goal</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function DashboardMetrics() {
  const metrics: DashboardMetric[] = [
    {
      id: 'workouts-completed',
      title: 'Workouts This Week',
      value: 4,
      description: 'Total completed sessions',
      icon: Dumbbell,
      trend: {
        value: 25,
        isPositive: true
      },
      progress: 80,
      badge: {
        text: 'On Track',
        variant: 'default'
      }
    },
    {
      id: 'calories-burned',
      title: 'Calories Burned',
      value: '2,847',
      description: 'This week total',
      icon: Flame,
      trend: {
        value: 12,
        isPositive: true
      },
      progress: 71
    },
    {
      id: 'active-minutes',
      title: 'Active Minutes',
      value: '287',
      description: 'Weekly activity time',
      icon: Clock,
      trend: {
        value: 8,
        isPositive: true
      },
      progress: 95,
      badge: {
        text: 'Excellent',
        variant: 'default'
      }
    },
    {
      id: 'heart-rate',
      title: 'Avg Heart Rate',
      value: '142 bpm',
      description: 'During workouts',
      icon: Heart,
      trend: {
        value: 3,
        isPositive: false
      }
    },
    {
      id: 'strength-progress',
      title: 'Strength Score',
      value: '847',
      description: 'Personal record points',
      icon: Trophy,
      trend: {
        value: 15,
        isPositive: true
      },
      badge: {
        text: 'New PR',
        variant: 'default'
      }
    },
    {
      id: 'consistency',
      title: 'Workout Streak',
      value: '12 days',
      description: 'Current active streak',
      icon: Target,
      badge: {
        text: 'Hot Streak',
        variant: 'secondary'
      }
    },
    {
      id: 'energy-level',
      title: 'Energy Level',
      value: '8.4/10',
      description: 'Average this week',
      icon: Zap,
      trend: {
        value: 5,
        isPositive: true
      }
    },
    {
      id: 'workout-duration',
      title: 'Avg Duration',
      value: '47 min',
      description: 'Per workout session',
      icon: Timer,
      trend: {
        value: 2,
        isPositive: true
      }
    }
  ];

  // Calculate summary stats
  const totalWorkouts = metrics.find(m => m.id === 'workouts-completed')?.value as number || 0;
  const totalCalories = parseInt((metrics.find(m => m.id === 'calories-burned')?.value as string || '0').replace(',', ''));
  const activeMinutes = parseInt(metrics.find(m => m.id === 'active-minutes')?.value as string || '0');
  const currentStreak = parseInt((metrics.find(m => m.id === 'consistency')?.value as string || '0').split(' ')[0]);

  return (
    <div className="space-y-6">
      {/* Quick Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Weekly Summary
          </CardTitle>
          <CardDescription>
            Your fitness performance at a glance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{totalWorkouts}</div>
              <div className="text-sm text-muted-foreground">Workouts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{totalCalories.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Calories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{activeMinutes}</div>
              <div className="text-sm text-muted-foreground">Minutes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{currentStreak}</div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            description={metric.description}
            icon={metric.icon}
            trend={metric.trend}
            progress={metric.progress}
            badge={metric.badge}
          />
        ))}
      </div>

      {/* Weekly Goals Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Weekly Goals Progress
          </CardTitle>
          <CardDescription>
            Track your progress towards weekly fitness targets
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Workout Sessions (4/5)</span>
              <span>80%</span>
            </div>
            <Progress value={80} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Calories Burned (2,847/4,000)</span>
              <span>71%</span>
            </div>
            <Progress value={71} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Active Minutes (287/300)</span>
              <span>95%</span>
            </div>
            <Progress value={95} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Strength Training (3/3)</span>
              <span>100%</span>
            </div>
            <Progress value={100} className="h-2" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}