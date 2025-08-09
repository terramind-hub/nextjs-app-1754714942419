'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Target, Plus, Calendar, TrendingUp, Trophy, Clock, Dumbbell, Heart, Zap, CheckCircle, Circle, Edit, Trash2, Flag, Star } from 'lucide-react';
import { GoalTracker } from '@/components/GoalTracker';

export const metadata: Metadata = {
  title: 'Goals - Fitness Tracker',
  description: 'Set and track your fitness goals',
};

interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'weight_loss' | 'muscle_gain' | 'endurance' | 'strength' | 'flexibility' | 'general';
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string;
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'completed' | 'paused';
  createdAt: string;
  milestones: Milestone[];
}

interface Milestone {
  id: string;
  title: string;
  targetValue: number;
  completed: boolean;
  completedAt?: string;
}

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Lose 10 pounds',
      description: 'Reduce body weight by 10 pounds through consistent exercise and healthy eating',
      category: 'weight_loss',
      targetValue: 10,
      currentValue: 6.5,
      unit: 'lbs',
      deadline: '2024-06-01',
      priority: 'high',
      status: 'active',
      createdAt: '2024-01-01',
      milestones: [
        { id: '1', title: 'Lose 2.5 lbs', targetValue: 2.5, completed: true, completedAt: '2024-01-15' },
        { id: '2', title: 'Lose 5 lbs', targetValue: 5, completed: true, completedAt: '2024-02-01' },
        { id: '3', title: 'Lose 7.5 lbs', targetValue: 7.5, completed: false },
        { id: '4', title: 'Lose 10 lbs', targetValue: 10, completed: false },
      ],
    },
    {
      id: '2',
      title: 'Bench Press 200 lbs',
      description: 'Increase bench press max to 200 pounds',
      category: 'strength',
      targetValue: 200,
      currentValue: 175,
      unit: 'lbs',
      deadline: '2024-08-01',
      priority: 'medium',
      status: 'active',
      createdAt: '2024-01-15',
      milestones: [
        { id: '1', title: 'Bench 160 lbs', targetValue: 160, completed: true, completedAt: '2024-02-01' },
        { id: '2', title: 'Bench 180 lbs', targetValue: 180, completed: false },
        { id: '3', title: 'Bench 200 lbs', targetValue: 200, completed: false },
      ],
    },
    {
      id: '3',
      title: 'Run 5K in under 25 minutes',
      description: 'Improve running endurance and speed',
      category: 'endurance',
      targetValue: 25,
      currentValue: 28.5,
      unit: 'minutes',
      deadline: '2024-05-15',
      priority: 'medium',
      status: 'active',
      createdAt: '2024-02-01',
      milestones: [
        { id: '1', title: 'Run 5K in 30 min', targetValue: 30, completed: true, completedAt: '2024-02-15' },
        { id: '2', title: 'Run 5K in 27 min', targetValue: 27, completed: false },
        { id: '3', title: 'Run 5K in 25 min', targetValue: 25, completed: false },
      ],
    },
  ]);

  const [activeTab, setActiveTab] = useState('active');
  const [isAddGoalOpen, setIsAddGoalOpen] = useState(false);
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'general' as Goal['category'],
    targetValue: 0,
    unit: '',
    deadline: '',
    priority: 'medium' as Goal['priority'],
  });

  const goalCategories = [
    { value: 'weight_loss', label: 'Weight Loss', icon: TrendingUp, color: 'bg-red-500' },
    { value: 'muscle_gain', label: 'Muscle Gain', icon: Dumbbell, color: 'bg-blue-500' },
    { value: 'endurance', label: 'Endurance', icon: Heart, color: 'bg-green-500' },
    { value: 'strength', label: 'Strength', icon: Zap, color: 'bg-yellow-500' },
    { value: 'flexibility', label: 'Flexibility', icon: Circle, color: 'bg-purple-500' },
    { value: 'general', label: 'General', icon: Target, color: 'bg-gray-500' },
  ];

  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800',
  };

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800',
    paused: 'bg-gray-100 text-gray-800',
  };

  const filteredGoals = goals.filter(goal => {
    if (activeTab === 'active') return goal.status === 'active';
    if (activeTab === 'completed') return goal.status === 'completed';
    if (activeTab === 'all') return true;
    return true;
  });

  const getCategoryIcon = (category: Goal['category']) => {
    const categoryData = goalCategories.find(cat => cat.value === category);
    return categoryData ? categoryData.icon : Target;
  };

  const getCategoryColor = (category: Goal['category']) => {
    const categoryData = goalCategories.find(cat => cat.value === category);
    return categoryData ? categoryData.color : 'bg-gray-500';
  };

  const calculateProgress = (goal: Goal) => {
    if (goal.category === 'endurance' && goal.unit === 'minutes') {
      // For time-based goals where lower is better
      const improvement = Math.max(0, goal.currentValue - goal.targetValue);
      const totalImprovement = goal.currentValue; // Assuming starting from current value
      return Math.min(100, Math.max(0, (improvement / totalImprovement) * 100));
    }
    return Math.min(100, (goal.currentValue / goal.targetValue) * 100);
  };

  const handleAddGoal = () => {
    if (newGoal.title && newGoal.targetValue > 0) {
      const goal: Goal = {
        id: Date.now().toString(),
        ...newGoal,
        currentValue: 0,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        milestones: [],
      };
      setGoals([...goals, goal]);
      setNewGoal({
        title: '',
        description: '',
        category: 'general',
        targetValue: 0,
        unit: '',
        deadline: '',
        priority: 'medium',
      });
      setIsAddGoalOpen(false);
    }
  };

  const handleDeleteGoal = (goalId: string) => {
    setGoals(goals.filter(goal => goal.id !== goalId));
  };

  const handleCompleteGoal = (goalId: string) => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, status: 'completed' as const, currentValue: goal.targetValue }
        : goal
    ));
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const completedGoals = goals.filter(goal => goal.status === 'completed').length;
  const activeGoals = goals.filter(goal => goal.status === 'active').length;
  const totalProgress = goals.length > 0 
    ? goals.reduce((sum, goal) => sum + calculateProgress(goal), 0) / goals.length 
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Goals</h1>
          <p className="text-muted-foreground">Set and track your fitness goals</p>
        </div>
        <Dialog open={isAddGoalOpen} onOpenChange={setIsAddGoalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Goal</DialogTitle>
              <DialogDescription>
                Create a new fitness goal to track your progress.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Goal Title</Label>
                <Input
                  id="title"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  placeholder="e.g., Lose 10 pounds"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  placeholder="Describe your goal in detail..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={newGoal.category} onValueChange={(value: Goal['category']) => setNewGoal({ ...newGoal, category: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {goalCategories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select value={newGoal.priority} onValueChange={(value: Goal['priority']) => setNewGoal({ ...newGoal, priority: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="targetValue">Target Value</Label>
                  <Input
                    id="targetValue"
                    type="number"
                    value={newGoal.targetValue || ''}
                    onChange={(e) => setNewGoal({ ...newGoal, targetValue: parseFloat(e.target.value) || 0 })}
                    placeholder="0"
                  />
                </div>
                <div>
                  <Label htmlFor="unit">Unit</Label>
                  <Input
                    id="unit"
                    value={newGoal.unit}
                    onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                    placeholder="lbs, minutes, reps..."
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="deadline">Deadline</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddGoalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddGoal}>Add Goal</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Goals</p>
                <p className="text-2xl font-bold">{goals.length}</p>
              </div>
              <Target className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Goals</p>
                <p className="text-2xl font-bold">{activeGoals}</p>
              </div>
              <Flag className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{completedGoals}</p>
              </div>
              <Trophy className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Progress</p>
                <p className="text-2xl font-bold">{totalProgress.toFixed(0)}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Goals</CardTitle>
          <CardDescription>
            Track your progress towards achieving your fitness goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="active">Active ({activeGoals})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({completedGoals})</TabsTrigger>
              <TabsTrigger value="all">All ({goals.length})</TabsTrigger>
            </TabsList>
            <TabsContent value={activeTab} className="mt-6">
              <div className="space-y-4">
                {filteredGoals.length === 0 ? (
                  <div className="text-center py-8">
                    <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No goals found</h3>
                    <p className="text-muted-foreground mb-4">
                      {activeTab === 'active' 
                        ? "You don't have any active goals. Create your first goal to get started!"
                        : activeTab === 'completed'
                        ? "You haven't completed any goals yet. Keep working towards your active goals!"
                        : "You haven't created any goals yet. Start by adding your first fitness goal!"
                      }
                    </p>
                    <Button onClick={() => setIsAddGoalOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Your First Goal
                    </Button>
                  </div>
                ) : (
                  filteredGoals.map((goal) => {
                    const CategoryIcon = getCategoryIcon(goal.category);
                    const progress = calculateProgress(goal);
                    const daysRemaining = getDaysRemaining(goal.deadline);
                    
                    return (
                      <Card key={goal.id} className="goal-card">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-lg ${getCategoryColor(goal.category)}`}>
                                <CategoryIcon className="h-5 w-5 text-white" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-lg">{goal.title}</h3>
                                <p className="text-muted-foreground text-sm">{goal.description}</p>
                                <div className="flex items-center gap-2 mt-2">
                                  <Badge variant="secondary" className={priorityColors[goal.priority]}>
                                    {goal.priority}
                                  </Badge>
                                  <Badge variant="secondary" className={statusColors[goal.status]}>
                                    {goal.status}
                                  </Badge>
                                  <Badge variant="outline">
                                    {goalCategories.find(cat => cat.value === goal.category)?.label}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {goal.status === 'active' && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleCompleteGoal(goal.id)}
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeleteGoal(goal.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div>
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium">Progress</span>
                                <span className="text-sm text-muted-foreground">
                                  {goal.currentValue} / {goal.targetValue} {goal.unit}
                                </span>
                              </div>
                              <Progress value={progress} className="h-2" />
                              <div className="flex justify-between items-center mt-1">
                                <span className="text-xs text-muted-foreground">
                                  {progress.toFixed(1)}% complete
                                </span>
                                {goal.deadline && (
                                  <span className={`text-xs ${daysRemaining < 7 ? 'text-red-500' : 'text-muted-foreground'}`}>
                                    {daysRemaining > 0 ? `${daysRemaining} days left` : 'Overdue'}
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            {goal.milestones.length > 0 && (
                              <div>
                                <h4 className="text-sm font-medium mb-2">Milestones</h4>
                                <div className="space-y-2">
                                  {goal.milestones.map((milestone) => (
                                    <div key={milestone.id} className="flex items-center gap-2">
                                      {milestone.completed ? (
                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                      ) : (
                                        <Circle className="h-4 w-4 text-muted-foreground" />
                                      )}
                                      <span className={`text-sm ${milestone.completed ? 'line-through text-muted-foreground' : ''}`}>
                                        {milestone.title}
                                      </span>
                                      {milestone.completed && milestone.completedAt && (
                                        <Badge variant="outline" className="text-xs">
                                          {new Date(milestone.completedAt).toLocaleDateString()}
                                        </Badge>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Goal Tracker Component */}
      <div className="mt-8">
        <GoalTracker />
      </div>
    </div>
  );
}