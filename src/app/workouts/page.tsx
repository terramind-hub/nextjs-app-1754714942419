'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Calendar, Clock, Dumbbell, Heart, Target, Edit, Trash2, Play, Pause, RotateCcw } from 'lucide-react';
import { WorkoutForm } from '@/components/WorkoutForm';

export const metadata: Metadata = {
  title: 'Workouts - FitTracker',
  description: 'Track and manage your workouts',
};

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  restTime?: number;
}

interface Workout {
  id: string;
  name: string;
  date: string;
  duration: number;
  type: 'strength' | 'cardio' | 'flexibility' | 'mixed';
  exercises: Exercise[];
  notes?: string;
  calories?: number;
  completed: boolean;
}

export default function WorkoutsPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([
    {
      id: '1',
      name: 'Upper Body Strength',
      date: '2024-01-15',
      duration: 45,
      type: 'strength',
      exercises: [
        { id: '1', name: 'Bench Press', sets: 3, reps: 10, weight: 135 },
        { id: '2', name: 'Pull-ups', sets: 3, reps: 8 },
        { id: '3', name: 'Shoulder Press', sets: 3, reps: 12, weight: 65 },
      ],
      notes: 'Great session, felt strong today',
      calories: 320,
      completed: true,
    },
    {
      id: '2',
      name: 'Morning Cardio',
      date: '2024-01-14',
      duration: 30,
      type: 'cardio',
      exercises: [
        { id: '4', name: 'Treadmill Run', sets: 1, reps: 1, duration: 30 },
      ],
      calories: 280,
      completed: true,
    },
    {
      id: '3',
      name: 'Leg Day',
      date: '2024-01-13',
      duration: 60,
      type: 'strength',
      exercises: [
        { id: '5', name: 'Squats', sets: 4, reps: 12, weight: 185 },
        { id: '6', name: 'Deadlifts', sets: 3, reps: 8, weight: 225 },
        { id: '7', name: 'Leg Press', sets: 3, reps: 15, weight: 270 },
      ],
      completed: true,
    },
  ]);

  const [activeTab, setActiveTab] = useState('all');
  const [isWorkoutFormOpen, setIsWorkoutFormOpen] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [workoutTimer, setWorkoutTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const filteredWorkouts = workouts.filter(workout => {
    if (activeTab === 'all') return true;
    return workout.type === activeTab;
  });

  const getWorkoutTypeIcon = (type: string) => {
    switch (type) {
      case 'strength':
        return <Dumbbell className="h-4 w-4" />;
      case 'cardio':
        return <Heart className="h-4 w-4" />;
      case 'flexibility':
        return <Target className="h-4 w-4" />;
      default:
        return <Dumbbell className="h-4 w-4" />;
    }
  };

  const getWorkoutTypeColor = (type: string) => {
    switch (type) {
      case 'strength':
        return 'bg-blue-500';
      case 'cardio':
        return 'bg-red-500';
      case 'flexibility':
        return 'bg-green-500';
      case 'mixed':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const handleAddWorkout = (workoutData: Omit<Workout, 'id'>) => {
    const newWorkout: Workout = {
      ...workoutData,
      id: Date.now().toString(),
    };
    setWorkouts([newWorkout, ...workouts]);
    setIsWorkoutFormOpen(false);
  };

  const handleEditWorkout = (workoutData: Omit<Workout, 'id'>) => {
    if (editingWorkout) {
      setWorkouts(workouts.map(w => 
        w.id === editingWorkout.id 
          ? { ...workoutData, id: editingWorkout.id }
          : w
      ));
      setEditingWorkout(null);
      setIsWorkoutFormOpen(false);
    }
  };

  const handleDeleteWorkout = (workoutId: string) => {
    setWorkouts(workouts.filter(w => w.id !== workoutId));
  };

  const startWorkout = (workout: Workout) => {
    setActiveWorkout(workout);
    setWorkoutTimer(0);
    setIsTimerRunning(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Workouts</h1>
          <p className="text-muted-foreground">Track and manage your fitness routines</p>
        </div>
        <Dialog open={isWorkoutFormOpen} onOpenChange={setIsWorkoutFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingWorkout(null)}>
              <Plus className="h-4 w-4 mr-2" />
              New Workout
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingWorkout ? 'Edit Workout' : 'Create New Workout'}
              </DialogTitle>
              <DialogDescription>
                {editingWorkout 
                  ? 'Update your workout details and exercises'
                  : 'Plan your workout by adding exercises and setting targets'
                }
              </DialogDescription>
            </DialogHeader>
            <WorkoutForm
              workout={editingWorkout}
              onSubmit={editingWorkout ? handleEditWorkout : handleAddWorkout}
              onCancel={() => {
                setIsWorkoutFormOpen(false);
                setEditingWorkout(null);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Active Workout Timer */}
      {activeWorkout && (
        <Card className="mb-6 border-primary">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">Active Workout</CardTitle>
                <CardDescription>{activeWorkout.name}</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-2xl font-mono font-bold">
                  {formatTime(workoutTimer)}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                >
                  {isTimerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setActiveWorkout(null);
                    setWorkoutTimer(0);
                    setIsTimerRunning(false);
                  }}
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>
      )}

      {/* Workout Filters */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="strength">Strength</TabsTrigger>
          <TabsTrigger value="cardio">Cardio</TabsTrigger>
          <TabsTrigger value="flexibility">Flexibility</TabsTrigger>
          <TabsTrigger value="mixed">Mixed</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Workouts Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredWorkouts.map((workout) => (
          <Card key={workout.id} className="workout-card">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${getWorkoutTypeColor(workout.type)}`}>
                    {getWorkoutTypeIcon(workout.type)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{workout.name}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      {new Date(workout.date).toLocaleDateString()}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditingWorkout(workout);
                      setIsWorkoutFormOpen(true);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteWorkout(workout.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{workout.duration} min</span>
                  </div>
                  {workout.calories && (
                    <div className="flex items-center gap-1">
                      <span>{workout.calories} cal</span>
                    </div>
                  )}
                  <Badge variant={workout.completed ? 'default' : 'secondary'}>
                    {workout.completed ? 'Completed' : 'Planned'}
                  </Badge>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Exercises ({workout.exercises.length})</h4>
                  <div className="space-y-1">
                    {workout.exercises.slice(0, 3).map((exercise) => (
                      <div key={exercise.id} className="text-sm text-muted-foreground">
                        {exercise.name} - {exercise.sets}x{exercise.reps}
                        {exercise.weight && ` @ ${exercise.weight}lbs`}
                      </div>
                    ))}
                    {workout.exercises.length > 3 && (
                      <div className="text-sm text-muted-foreground">
                        +{workout.exercises.length - 3} more exercises
                      </div>
                    )}
                  </div>
                </div>

                {workout.notes && (
                  <div>
                    <h4 className="font-medium mb-1">Notes</h4>
                    <p className="text-sm text-muted-foreground">{workout.notes}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  {!workout.completed && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => startWorkout(workout)}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Start Workout
                    </Button>
                  )}
                  <Button variant="outline" size="sm" className="flex-1">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredWorkouts.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Dumbbell className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">No workouts found</h3>
            <p className="text-muted-foreground mb-4">
              {activeTab === 'all' 
                ? "You haven't created any workouts yet. Start by adding your first workout!"
                : `No ${activeTab} workouts found. Try a different category or create a new workout.`
              }
            </p>
            <Button onClick={() => setIsWorkoutFormOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Workout
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}