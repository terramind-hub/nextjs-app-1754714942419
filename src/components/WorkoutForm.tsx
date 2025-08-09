'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Minus, Clock, Target, Dumbbell, Heart, Zap, Save, X } from 'lucide-react';

interface Exercise {
  id: string;
  name: string;
  sets?: number;
  reps?: number;
  weight?: number;
  duration?: number;
  distance?: number;
  calories?: number;
  restTime?: number;
  notes?: string;
}

interface WorkoutFormProps {
  onSubmit: (workout: any) => void;
  onCancel?: () => void;
  initialData?: any;
  isEditing?: boolean;
}

export default function WorkoutForm({ onSubmit, onCancel, initialData, isEditing = false }: WorkoutFormProps) {
  const [workoutData, setWorkoutData] = useState({
    name: initialData?.name || '',
    type: initialData?.type || '',
    duration: initialData?.duration || '',
    calories: initialData?.calories || '',
    notes: initialData?.notes || '',
    exercises: initialData?.exercises || []
  });

  const [currentExercise, setCurrentExercise] = useState<Exercise>({
    id: '',
    name: '',
    sets: 1,
    reps: 10,
    weight: 0,
    duration: 0,
    distance: 0,
    calories: 0,
    restTime: 60,
    notes: ''
  });

  const [showExerciseForm, setShowExerciseForm] = useState(false);
  const [editingExerciseIndex, setEditingExerciseIndex] = useState<number | null>(null);

  const workoutTypes = [
    { value: 'strength', label: 'Strength Training', icon: Dumbbell },
    { value: 'cardio', label: 'Cardio', icon: Heart },
    { value: 'flexibility', label: 'Flexibility', icon: Zap },
    { value: 'sports', label: 'Sports', icon: Target },
    { value: 'other', label: 'Other', icon: Clock }
  ];

  const exerciseTemplates = [
    { name: 'Push-ups', type: 'strength', defaultSets: 3, defaultReps: 15 },
    { name: 'Squats', type: 'strength', defaultSets: 3, defaultReps: 20 },
    { name: 'Plank', type: 'strength', defaultDuration: 60 },
    { name: 'Running', type: 'cardio', defaultDuration: 1800 },
    { name: 'Cycling', type: 'cardio', defaultDuration: 2400 },
    { name: 'Burpees', type: 'cardio', defaultSets: 3, defaultReps: 10 },
    { name: 'Yoga Flow', type: 'flexibility', defaultDuration: 1800 },
    { name: 'Stretching', type: 'flexibility', defaultDuration: 900 }
  ];

  const handleInputChange = (field: string, value: string | number) => {
    setWorkoutData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleExerciseChange = (field: string, value: string | number) => {
    setCurrentExercise(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addExercise = () => {
    if (!currentExercise.name.trim()) return;

    const exercise = {
      ...currentExercise,
      id: Date.now().toString()
    };

    if (editingExerciseIndex !== null) {
      const updatedExercises = [...workoutData.exercises];
      updatedExercises[editingExerciseIndex] = exercise;
      setWorkoutData(prev => ({
        ...prev,
        exercises: updatedExercises
      }));
      setEditingExerciseIndex(null);
    } else {
      setWorkoutData(prev => ({
        ...prev,
        exercises: [...prev.exercises, exercise]
      }));
    }

    resetExerciseForm();
    setShowExerciseForm(false);
  };

  const editExercise = (index: number) => {
    const exercise = workoutData.exercises[index];
    setCurrentExercise(exercise);
    setEditingExerciseIndex(index);
    setShowExerciseForm(true);
  };

  const removeExercise = (index: number) => {
    setWorkoutData(prev => ({
      ...prev,
      exercises: prev.exercises.filter((_, i) => i !== index)
    }));
  };

  const resetExerciseForm = () => {
    setCurrentExercise({
      id: '',
      name: '',
      sets: 1,
      reps: 10,
      weight: 0,
      duration: 0,
      distance: 0,
      calories: 0,
      restTime: 60,
      notes: ''
    });
  };

  const selectExerciseTemplate = (template: any) => {
    setCurrentExercise(prev => ({
      ...prev,
      name: template.name,
      sets: template.defaultSets || prev.sets,
      reps: template.defaultReps || prev.reps,
      duration: template.defaultDuration || prev.duration
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!workoutData.name.trim() || !workoutData.type) {
      return;
    }

    const workout = {
      ...workoutData,
      id: initialData?.id || Date.now().toString(),
      date: initialData?.date || new Date().toISOString().split('T')[0],
      duration: parseInt(workoutData.duration) || 0,
      calories: parseInt(workoutData.calories) || 0
    };

    onSubmit(workout);
  };

  const getWorkoutTypeIcon = (type: string) => {
    const workoutType = workoutTypes.find(t => t.value === type);
    return workoutType?.icon || Clock;
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {workoutData.type && (
            <>
              {(() => {
                const Icon = getWorkoutTypeIcon(workoutData.type);
                return <Icon className="h-5 w-5" />;
              })()}
            </>
          )}
          {isEditing ? 'Edit Workout' : 'Create New Workout'}
        </CardTitle>
        <CardDescription>
          {isEditing ? 'Update your workout details' : 'Add a new workout to your fitness journey'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Workout Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="workout-name">Workout Name *</Label>
              <Input
                id="workout-name"
                type="text"
                placeholder="e.g., Morning Run, Chest Day"
                value={workoutData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="workout-type">Workout Type *</Label>
              <Select
                value={workoutData.type}
                onValueChange={(value) => handleInputChange('type', value)}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select workout type" />
                </SelectTrigger>
                <SelectContent>
                  {workoutTypes.map((type) => {
                    const Icon = type.icon;
                    return (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4" />
                          {type.label}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Input
                id="duration"
                type="number"
                placeholder="30"
                value={workoutData.duration}
                onChange={(e) => handleInputChange('duration', e.target.value)}
                min="1"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="calories">Calories Burned</Label>
              <Input
                id="calories"
                type="number"
                placeholder="250"
                value={workoutData.calories}
                onChange={(e) => handleInputChange('calories', e.target.value)}
                min="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Add any notes about your workout..."
              value={workoutData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              rows={3}
            />
          </div>

          {/* Exercises Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Exercises</Label>
              <Dialog open={showExerciseForm} onOpenChange={setShowExerciseForm}>
                <DialogTrigger asChild>
                  <Button type="button" variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Exercise
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>
                      {editingExerciseIndex !== null ? 'Edit Exercise' : 'Add Exercise'}
                    </DialogTitle>
                    <DialogDescription>
                      Add details for your exercise
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    {/* Exercise Templates */}
                    <div className="space-y-2">
                      <Label>Quick Select</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {exerciseTemplates.map((template, index) => (
                          <Button
                            key={index}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => selectExerciseTemplate(template)}
                            className="text-xs"
                          >
                            {template.name}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="exercise-name">Exercise Name *</Label>
                      <Input
                        id="exercise-name"
                        type="text"
                        placeholder="e.g., Push-ups, Squats"
                        value={currentExercise.name}
                        onChange={(e) => handleExerciseChange('name', e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="sets">Sets</Label>
                        <Input
                          id="sets"
                          type="number"
                          value={currentExercise.sets}
                          onChange={(e) => handleExerciseChange('sets', parseInt(e.target.value) || 0)}
                          min="1"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reps">Reps</Label>
                        <Input
                          id="reps"
                          type="number"
                          value={currentExercise.reps}
                          onChange={(e) => handleExerciseChange('reps', parseInt(e.target.value) || 0)}
                          min="1"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="weight">Weight (lbs)</Label>
                        <Input
                          id="weight"
                          type="number"
                          value={currentExercise.weight}
                          onChange={(e) => handleExerciseChange('weight', parseInt(e.target.value) || 0)}
                          min="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="duration">Duration (sec)</Label>
                        <Input
                          id="duration"
                          type="number"
                          value={currentExercise.duration}
                          onChange={(e) => handleExerciseChange('duration', parseInt(e.target.value) || 0)}
                          min="0"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="distance">Distance (miles)</Label>
                        <Input
                          id="distance"
                          type="number"
                          step="0.1"
                          value={currentExercise.distance}
                          onChange={(e) => handleExerciseChange('distance', parseFloat(e.target.value) || 0)}
                          min="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="rest-time">Rest Time (sec)</Label>
                        <Input
                          id="rest-time"
                          type="number"
                          value={currentExercise.restTime}
                          onChange={(e) => handleExerciseChange('restTime', parseInt(e.target.value) || 0)}
                          min="0"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="exercise-notes">Notes</Label>
                      <Textarea
                        id="exercise-notes"
                        placeholder="Exercise notes..."
                        value={currentExercise.notes}
                        onChange={(e) => handleExerciseChange('notes', e.target.value)}
                        rows={2}
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button type="button" onClick={addExercise} className="flex-1">
                        <Save className="h-4 w-4 mr-2" />
                        {editingExerciseIndex !== null ? 'Update' : 'Add'} Exercise
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setShowExerciseForm(false);
                          resetExerciseForm();
                          setEditingExerciseIndex(null);
                        }}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Exercise List */}
            {workoutData.exercises.length > 0 && (
              <div className="space-y-2">
                {workoutData.exercises.map((exercise: Exercise, index: number) => (
                  <Card key={exercise.id || index} className="p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium">{exercise.name}</h4>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {exercise.sets && exercise.reps && (
                            <Badge variant="secondary" className="text-xs">
                              {exercise.sets} × {exercise.reps}
                            </Badge>
                          )}
                          {exercise.weight && exercise.weight > 0 && (
                            <Badge variant="secondary" className="text-xs">
                              {exercise.weight} lbs
                            </Badge>
                          )}
                          {exercise.duration && exercise.duration > 0 && (
                            <Badge variant="secondary" className="text-xs">
                              {Math.floor(exercise.duration / 60)}:{(exercise.duration % 60).toString().padStart(2, '0')}
                            </Badge>
                          )}
                          {exercise.distance && exercise.distance > 0 && (
                            <Badge variant="secondary" className="text-xs">
                              {exercise.distance} mi
                            </Badge>
                          )}
                          {exercise.restTime && exercise.restTime > 0 && (
                            <Badge variant="outline" className="text-xs">
                              Rest: {exercise.restTime}s
                            </Badge>
                          )}
                        </div>
                        {exercise.notes && (
                          <p className="text-sm text-muted-foreground mt-1">{exercise.notes}</p>
                        )}
                      </div>
                      <div className="flex gap-1 ml-2">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => editExercise(index)}
                        >
                          Edit
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeExercise(index)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              {isEditing ? 'Update Workout' : 'Save Workout'}
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}