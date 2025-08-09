'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, Calendar, Target, Activity, Dumbbell, Heart, Clock, Flame, BarChart3, Trophy, Zap, Timer, Weight, Ruler } from 'lucide-react';

interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

interface ProgressMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number;
  changeType: 'increase' | 'decrease';
  data: ChartDataPoint[];
  icon: any;
  color: string;
}

interface ProgressChartsProps {
  timeRange?: '7d' | '30d' | '90d' | '1y';
  selectedMetrics?: string[];
}

export default function ProgressCharts({ timeRange = '30d', selectedMetrics }: ProgressChartsProps) {
  const [selectedTimeRange, setSelectedTimeRange] = useState(timeRange);
  const [activeTab, setActiveTab] = useState('overview');

  // Sample progress data
  const progressMetrics: ProgressMetric[] = [
    {
      id: 'weight',
      name: 'Weight',
      value: 75.2,
      unit: 'kg',
      change: -2.3,
      changeType: 'decrease',
      icon: Weight,
      color: 'bg-blue-500',
      data: [
        { date: '2024-01-01', value: 77.5 },
        { date: '2024-01-08', value: 77.2 },
        { date: '2024-01-15', value: 76.8 },
        { date: '2024-01-22', value: 76.3 },
        { date: '2024-01-29', value: 75.9 },
        { date: '2024-02-05', value: 75.5 },
        { date: '2024-02-12', value: 75.2 },
      ]
    },
    {
      id: 'strength',
      name: 'Strength Score',
      value: 85,
      unit: 'pts',
      change: 12,
      changeType: 'increase',
      icon: Dumbbell,
      color: 'bg-red-500',
      data: [
        { date: '2024-01-01', value: 73 },
        { date: '2024-01-08', value: 75 },
        { date: '2024-01-15', value: 78 },
        { date: '2024-01-22', value: 80 },
        { date: '2024-01-29', value: 82 },
        { date: '2024-02-05', value: 84 },
        { date: '2024-02-12', value: 85 },
      ]
    },
    {
      id: 'cardio',
      name: 'Cardio Endurance',
      value: 78,
      unit: 'pts',
      change: 8,
      changeType: 'increase',
      icon: Heart,
      color: 'bg-green-500',
      data: [
        { date: '2024-01-01', value: 70 },
        { date: '2024-01-08', value: 72 },
        { date: '2024-01-15', value: 74 },
        { date: '2024-01-22', value: 75 },
        { date: '2024-01-29', value: 76 },
        { date: '2024-02-05', value: 77 },
        { date: '2024-02-12', value: 78 },
      ]
    },
    {
      id: 'calories',
      name: 'Daily Calories Burned',
      value: 2450,
      unit: 'cal',
      change: 150,
      changeType: 'increase',
      icon: Flame,
      color: 'bg-orange-500',
      data: [
        { date: '2024-01-01', value: 2300 },
        { date: '2024-01-08', value: 2320 },
        { date: '2024-01-15', value: 2350 },
        { date: '2024-01-22', value: 2380 },
        { date: '2024-01-29', value: 2400 },
        { date: '2024-02-05', value: 2420 },
        { date: '2024-02-12', value: 2450 },
      ]
    },
    {
      id: 'workouts',
      name: 'Weekly Workouts',
      value: 5,
      unit: 'sessions',
      change: 1,
      changeType: 'increase',
      icon: Activity,
      color: 'bg-purple-500',
      data: [
        { date: '2024-01-01', value: 4 },
        { date: '2024-01-08', value: 4 },
        { date: '2024-01-15', value: 4 },
        { date: '2024-01-22', value: 5 },
        { date: '2024-01-29', value: 5 },
        { date: '2024-02-05', value: 5 },
        { date: '2024-02-12', value: 5 },
      ]
    },
    {
      id: 'duration',
      name: 'Avg Workout Duration',
      value: 65,
      unit: 'min',
      change: 5,
      changeType: 'increase',
      icon: Clock,
      color: 'bg-indigo-500',
      data: [
        { date: '2024-01-01', value: 60 },
        { date: '2024-01-08', value: 61 },
        { date: '2024-01-15', value: 62 },
        { date: '2024-01-22', value: 63 },
        { date: '2024-01-29', value: 64 },
        { date: '2024-02-05', value: 64 },
        { date: '2024-02-12', value: 65 },
      ]
    }
  ];

  const workoutTypeData = [
    { type: 'Strength', sessions: 12, percentage: 40, color: 'bg-red-500' },
    { type: 'Cardio', sessions: 9, percentage: 30, color: 'bg-green-500' },
    { type: 'Flexibility', sessions: 6, percentage: 20, color: 'bg-blue-500' },
    { type: 'HIIT', sessions: 3, percentage: 10, color: 'bg-orange-500' },
  ];

  const bodyMetrics = [
    { name: 'Body Fat', current: 15.2, target: 12.0, unit: '%', progress: 78 },
    { name: 'Muscle Mass', current: 68.5, target: 72.0, unit: 'kg', progress: 65 },
    { name: 'BMI', current: 22.8, target: 21.5, unit: '', progress: 85 },
    { name: 'Waist', current: 82, target: 78, unit: 'cm', progress: 70 },
  ];

  const achievements = [
    { name: 'Consistency Champion', description: '30 days workout streak', date: '2024-02-10', icon: Trophy },
    { name: 'Strength Milestone', description: 'Deadlift 2x bodyweight', date: '2024-02-08', icon: Dumbbell },
    { name: 'Cardio Beast', description: '10K run under 45 minutes', date: '2024-02-05', icon: Heart },
    { name: 'Early Bird', description: '20 morning workouts', date: '2024-02-01', icon: Clock },
  ];

  const filteredMetrics = selectedMetrics 
    ? progressMetrics.filter(metric => selectedMetrics.includes(metric.id))
    : progressMetrics;

  const SimpleChart = ({ data, color }: { data: ChartDataPoint[], color: string }) => {
    const maxValue = Math.max(...data.map(d => d.value));
    const minValue = Math.min(...data.map(d => d.value));
    const range = maxValue - minValue;

    return (
      <div className="h-24 flex items-end space-x-1">
        {data.map((point, index) => {
          const height = range > 0 ? ((point.value - minValue) / range) * 100 : 50;
          return (
            <div
              key={index}
              className={`flex-1 ${color} rounded-t opacity-70 hover:opacity-100 transition-opacity`}
              style={{ height: `${Math.max(height, 10)}%` }}
              title={`${point.date}: ${point.value}`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Progress Charts</h2>
        <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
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

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="body">Body Metrics</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMetrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <Card key={metric.id}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{metric.name}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-baseline space-x-2">
                        <span className="text-2xl font-bold">{metric.value}</span>
                        <span className="text-sm text-muted-foreground">{metric.unit}</span>
                        <Badge 
                          variant={metric.changeType === 'increase' ? 'default' : 'secondary'}
                          className="ml-auto"
                        >
                          {metric.changeType === 'increase' ? (
                            <TrendingUp className="h-3 w-3 mr-1" />
                          ) : (
                            <TrendingDown className="h-3 w-3 mr-1" />
                          )}
                          {Math.abs(metric.change)}{metric.unit}
                        </Badge>
                      </div>
                      <SimpleChart data={metric.data} color={metric.color} />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Workout Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Workout Distribution</CardTitle>
              <CardDescription>Breakdown of workout types over the selected period</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {workoutTypeData.map((workout) => (
                  <div key={workout.type} className="flex items-center space-x-4">
                    <div className={`w-4 h-4 rounded ${workout.color}`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">{workout.type}</span>
                        <span className="text-sm text-muted-foreground">
                          {workout.sessions} sessions ({workout.percentage}%)
                        </span>
                      </div>
                      <Progress value={workout.percentage} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="body" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bodyMetrics.map((metric) => (
              <Card key={metric.name}>
                <CardHeader>
                  <CardTitle className="text-lg">{metric.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Current</span>
                      <span className="text-2xl font-bold">
                        {metric.current}{metric.unit}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Target</span>
                      <span className="text-sm">
                        {metric.target}{metric.unit}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Progress</span>
                        <span className="text-sm">{metric.progress}%</span>
                      </div>
                      <Progress value={metric.progress} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Strength Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Dumbbell className="h-5 w-5" />
                  <span>Strength Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Bench Press</span>
                    <span className="font-medium">85kg → 95kg</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Squat</span>
                    <span className="font-medium">120kg → 135kg</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Deadlift</span>
                    <span className="font-medium">140kg → 155kg</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Pull-ups</span>
                    <span className="font-medium">8 → 12 reps</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cardio Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5" />
                  <span>Cardio Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">5K Run Time</span>
                    <span className="font-medium">25:30 → 23:45</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Resting HR</span>
                    <span className="font-medium">68 → 62 bpm</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">VO2 Max</span>
                    <span className="font-medium">45 → 48 ml/kg/min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Weekly Distance</span>
                    <span className="font-medium">15km → 22km</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center space-y-0 pb-2">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{achievement.name}</CardTitle>
                        <CardDescription>{achievement.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Achieved on {achievement.date}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Achievement Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Achievement Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24</div>
                  <div className="text-sm text-muted-foreground">Total Achievements</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">8</div>
                  <div className="text-sm text-muted-foreground">This Month</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">156</div>
                  <div className="text-sm text-muted-foreground">Total Points</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">Gold</div>
                  <div className="text-sm text-muted-foreground">Current Tier</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}