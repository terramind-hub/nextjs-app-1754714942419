'use client';

import { useState } from 'react';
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
import { Target, Plus, Calendar, TrendingUp, Trophy, Clock, Dumbbell, Heart, Zap, CheckCircle, Circle, Edit, Trash2, Flag, Star, BarChart3, Timer, Activity } from 'lucide-react';

interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'strength' | 'cardio' | 'weight' | 'endurance' | 'flexibility' | 'nutrition';
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'completed' | 'paused';
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string;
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

interface GoalTrackerProps {
  goals?: Goal[];
  onGoalUpdate?: (goal: Goal) => void;
  onGoalDelete?: (goalId: string) => void;
  onGoalComplete?: (goalId: string) => void;
}

export default function GoalTracker({ 
  goals = [], 
  onGoalUpdate, 
  onGoalDelete, 
  onGoalComplete 
}: GoalTrackerProps) {
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');

  const [newGoal, setNewGoal] = useState<Partial<Goal>>({
    title: '',
    description: '',
    category: 'strength',
    priority: 'medium',
    status: 'active',
    targetValue: 0,
    currentValue: 0,
    unit: '',
    deadline: '',
    milestones: []
  });

  const goalCategories = [
    { value: 'strength', label: 'Strength Training', icon: Dumbbell, color: 'bg-red-500' },
    { value: 'cardio', label: 'Cardiovascular', icon: Heart, color: 'bg-pink-500' },
    { value: 'weight', label: 'Weight Management', icon: Target, color: 'bg-blue-500' },
    { value: 'endurance', label: 'Endurance', icon: Timer, color: 'bg-green-500' },
    { value: 'flexibility', label: 'Flexibility', icon: Activity, color: 'bg-purple-500' },
    { value: 'nutrition', label: 'Nutrition', icon: Zap, color: 'bg-orange-500' }
  ];

  const priorityColors = {
    low: 'bg-gray-500',
    medium: 'bg-yellow-500',
    high: 'bg-red-500'
  };

  const statusColors = {
    active: 'bg-blue-500',
    completed: 'bg-green-500',
    paused: 'bg-gray-500'
  };

  // Filter goals based on selected filters
  const filteredGoals = goals.filter(goal => {
    const matchesCategory = filterCategory === 'all' || goal.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || goal.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || goal.priority === filterPriority;
    return matchesCategory && matchesStatus && matchesPriority;
  });

  const getCategoryIcon = (category: string) => {
    const categoryData = goalCategories.find(cat => cat.value === category);
    return categoryData ? categoryData.icon : Target;
  };

  const getCategoryColor = (category: string) => {
    const categoryData = goalCategories.find(cat => cat.value === category);
    return categoryData ? categoryData.color : 'bg-gray-500';
  };

  const calculateProgress = (goal: Goal) => {
    if (goal.targetValue === 0) return 0;
    return Math.min((goal.currentValue / goal.targetValue) * 100, 100);
  };

  const handleAddGoal = () => {
    if (newGoal.title && newGoal.targetValue && newGoal.deadline) {
      const goal: Goal = {
        id: Date.now().toString(),
        title: newGoal.title,
        description: newGoal.description || '',
        category: newGoal.category as Goal['category'],
        priority: newGoal.priority as Goal['priority'],
        status: 'active',
        targetValue: newGoal.targetValue,
        currentValue: 0,
        unit: newGoal.unit || '',
        deadline: newGoal.deadline,
        createdAt: new Date().toISOString(),
        milestones: []
      };

      onGoalUpdate?.(goal);
      setNewGoal({
        title: '',
        description: '',
        category: 'strength',
        priority: 'medium',
        status: 'active',
        targetValue: 0,
        currentValue: 0,
        unit: '',
        deadline: '',
        milestones: []
      });
      setIsAddDialogOpen(false);
    }
  };

  const handleUpdateProgress = (goalId: string, newValue: number) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal && onGoalUpdate) {
      const updatedGoal = { ...goal, currentValue: newValue };
      if (newValue >= goal.targetValue && goal.status !== 'completed') {
        updatedGoal.status = 'completed';
        onGoalComplete?.(goalId);
      }
      onGoalUpdate(updatedGoal);
    }
  };

  const getDaysRemaining = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const completedGoals = filteredGoals.filter(goal => goal.status === 'completed').length;
  const activeGoals = filteredGoals.filter(goal => goal.status === 'active').length;
  const totalProgress = filteredGoals.length > 0 
    ? filteredGoals.reduce((sum, goal) => sum + calculateProgress(goal), 0) / filteredGoals.length 
    : 0;

  return (
    <div className="space-y-6">
      {/* Goal Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Goals</p>
                <p className="text-2xl font-bold">{filteredGoals.length}</p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Goals</p>
                <p className="text-2xl font-bold">{activeGoals}</p>
              </div>
              <Flag className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{completedGoals}</p>
              </div>
              <Trophy className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Progress</p>
                <p className="text-2xl font-bold">{Math.round(totalProgress)}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Add Goal */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {goalCategories.map(category => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
              <DialogDescription>
                Set a new fitness goal to track your progress.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="goal-title">Goal Title</Label>
                <Input
                  id="goal-title"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                  placeholder="e.g., Bench Press 200 lbs"
                />
              </div>

              <div>
                <Label htmlFor="goal-description">Description</Label>
                <Textarea
                  id="goal-description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                  placeholder="Describe your goal..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="goal-category">Category</Label>
                  <Select 
                    value={newGoal.category} 
                    onValueChange={(value) => setNewGoal({ ...newGoal, category: value as Goal['category'] })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {goalCategories.map(category => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="goal-priority">Priority</Label>
                  <Select 
                    value={newGoal.priority} 
                    onValueChange={(value) => setNewGoal({ ...newGoal, priority: value as Goal['priority'] })}
                  >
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
                  <Label htmlFor="goal-target">Target Value</Label>
                  <Input
                    id="goal-target"
                    type="number"
                    value={newGoal.targetValue}
                    onChange={(e) => setNewGoal({ ...newGoal, targetValue: Number(e.target.value) })}
                    placeholder="200"
                  />
                </div>

                <div>
                  <Label htmlFor="goal-unit">Unit</Label>
                  <Input
                    id="goal-unit"
                    value={newGoal.unit}
                    onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                    placeholder="lbs, kg, miles, etc."
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="goal-deadline">Deadline</Label>
                <Input
                  id="goal-deadline"
                  type="date"
                  value={newGoal.deadline}
                  onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button onClick={handleAddGoal} className="flex-1">
                  Create Goal
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGoals.map((goal) => {
          const CategoryIcon = getCategoryIcon(goal.category);
          const progress = calculateProgress(goal);
          const daysRemaining = getDaysRemaining(goal.deadline);

          return (
            <Card key={goal.id} className="goal-card">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${getCategoryColor(goal.category)}`}>
                      <CategoryIcon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{goal.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {goal.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedGoal(goal);
                        setIsEditDialogOpen(true);
                      }}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onGoalDelete?.(goal.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2 mt-2">
                  <Badge 
                    variant="secondary" 
                    className={`${priorityColors[goal.priority]} text-white`}
                  >
                    {goal.priority}
                  </Badge>
                  <Badge 
                    variant="secondary" 
                    className={`${statusColors[goal.status]} text-white`}
                  >
                    {goal.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Progress */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>{goal.currentValue} {goal.unit}</span>
                    <span>{goal.targetValue} {goal.unit}</span>
                  </div>
                </div>

                {/* Update Progress */}
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Current value"
                    value={goal.currentValue}
                    onChange={(e) => handleUpdateProgress(goal.id, Number(e.target.value))}
                    className="flex-1"
                  />
                  <Button
                    size="sm"
                    onClick={() => onGoalComplete?.(goal.id)}
                    disabled={goal.status === 'completed'}
                  >
                    {goal.status === 'completed' ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                {/* Deadline */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Deadline</span>
                  </div>
                  <span className={daysRemaining < 7 ? 'text-red-500 font-medium' : ''}>
                    {daysRemaining > 0 ? `${daysRemaining} days left` : 'Overdue'}
                  </span>
                </div>

                {/* Milestones */}
                {goal.milestones && goal.milestones.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Milestones</p>
                    <div className="space-y-1">
                      {goal.milestones.slice(0, 3).map((milestone) => (
                        <div key={milestone.id} className="flex items-center gap-2 text-sm">
                          {milestone.completed ? (
                            <CheckCircle className="h-3 w-3 text-green-500" />
                          ) : (
                            <Circle className="h-3 w-3 text-muted-foreground" />
                          )}
                          <span className={milestone.completed ? 'line-through text-muted-foreground' : ''}>
                            {milestone.title}
                          </span>
                        </div>
                      ))}
                      {goal.milestones.length > 3 && (
                        <p className="text-xs text-muted-foreground">
                          +{goal.milestones.length - 3} more milestones
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredGoals.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No goals found</h3>
            <p className="text-muted-foreground mb-4">
              {goals.length === 0 
                ? "Start by creating your first fitness goal to track your progress."
                : "Try adjusting your filters to see more goals."
              }
            </p>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}