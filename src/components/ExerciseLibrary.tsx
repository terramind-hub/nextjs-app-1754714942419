'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Plus, Dumbbell, Heart, Zap, Target, Clock, BarChart3, BookOpen, Star, Play, Edit, Trash2, Eye, Timer, Activity } from 'lucide-react';

interface Exercise {
  id: string;
  name: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  equipment: string[];
  muscleGroups: string[];
  description: string;
  instructions: string[];
  duration?: number;
  sets?: number;
  reps?: number;
  calories?: number;
  isFavorite: boolean;
}

interface ExerciseLibraryProps {
  onSelectExercise?: (exercise: Exercise) => void;
  selectedExercises?: Exercise[];
  showSelection?: boolean;
}

export default function ExerciseLibrary({ onSelectExercise, selectedExercises = [], showSelection = false }: ExerciseLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [exercises, setExercises] = useState<Exercise[]>([
    {
      id: '1',
      name: 'Push-ups',
      category: 'strength',
      difficulty: 'beginner',
      equipment: ['bodyweight'],
      muscleGroups: ['chest', 'shoulders', 'triceps'],
      description: 'A classic bodyweight exercise that targets the chest, shoulders, and triceps.',
      instructions: [
        'Start in a plank position with hands slightly wider than shoulders',
        'Lower your body until chest nearly touches the floor',
        'Push back up to starting position',
        'Keep your core engaged throughout the movement'
      ],
      sets: 3,
      reps: 12,
      calories: 50,
      isFavorite: true
    },
    {
      id: '2',
      name: 'Running',
      category: 'cardio',
      difficulty: 'intermediate',
      equipment: ['none'],
      muscleGroups: ['legs', 'core'],
      description: 'Cardiovascular exercise that improves endurance and burns calories.',
      instructions: [
        'Start with a 5-minute warm-up walk',
        'Maintain a steady pace you can sustain',
        'Focus on proper breathing rhythm',
        'Cool down with a 5-minute walk'
      ],
      duration: 30,
      calories: 300,
      isFavorite: false
    },
    {
      id: '3',
      name: 'Squats',
      category: 'strength',
      difficulty: 'beginner',
      equipment: ['bodyweight'],
      muscleGroups: ['quadriceps', 'glutes', 'hamstrings'],
      description: 'Fundamental lower body exercise targeting the legs and glutes.',
      instructions: [
        'Stand with feet shoulder-width apart',
        'Lower your body as if sitting back into a chair',
        'Keep your chest up and knees behind toes',
        'Return to standing position'
      ],
      sets: 3,
      reps: 15,
      calories: 60,
      isFavorite: true
    },
    {
      id: '4',
      name: 'Yoga Flow',
      category: 'flexibility',
      difficulty: 'intermediate',
      equipment: ['yoga mat'],
      muscleGroups: ['full body'],
      description: 'Dynamic sequence of yoga poses to improve flexibility and mindfulness.',
      instructions: [
        'Begin in mountain pose',
        'Flow through sun salutation sequence',
        'Hold each pose for 5-8 breaths',
        'End in savasana for relaxation'
      ],
      duration: 45,
      calories: 150,
      isFavorite: false
    },
    {
      id: '5',
      name: 'Deadlifts',
      category: 'strength',
      difficulty: 'advanced',
      equipment: ['barbell', 'weights'],
      muscleGroups: ['hamstrings', 'glutes', 'back'],
      description: 'Compound exercise that targets the posterior chain muscles.',
      instructions: [
        'Stand with feet hip-width apart, bar over mid-foot',
        'Hinge at hips and knees to grip the bar',
        'Keep chest up and back straight',
        'Drive through heels to lift the bar'
      ],
      sets: 4,
      reps: 8,
      calories: 80,
      isFavorite: false
    },
    {
      id: '6',
      name: 'Cycling',
      category: 'cardio',
      difficulty: 'intermediate',
      equipment: ['bicycle'],
      muscleGroups: ['legs', 'core'],
      description: 'Low-impact cardiovascular exercise that builds leg strength.',
      instructions: [
        'Adjust bike seat to proper height',
        'Start with moderate resistance',
        'Maintain steady cadence',
        'Gradually increase intensity'
      ],
      duration: 60,
      calories: 400,
      isFavorite: true
    }
  ]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [newExercise, setNewExercise] = useState<Partial<Exercise>>({
    name: '',
    category: 'strength',
    difficulty: 'beginner',
    equipment: [],
    muscleGroups: [],
    description: '',
    instructions: [''],
    isFavorite: false
  });

  const exerciseCategories = [
    { id: 'all', name: 'All Categories', icon: BookOpen },
    { id: 'strength', name: 'Strength', icon: Dumbbell },
    { id: 'cardio', name: 'Cardio', icon: Heart },
    { id: 'flexibility', name: 'Flexibility', icon: Zap },
    { id: 'sports', name: 'Sports', icon: Target }
  ];

  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  };

  const equipmentOptions = ['none', 'bodyweight', 'dumbbells', 'barbell', 'weights', 'resistance bands', 'yoga mat', 'bicycle', 'treadmill'];
  const muscleGroupOptions = ['chest', 'shoulders', 'triceps', 'biceps', 'back', 'core', 'legs', 'quadriceps', 'hamstrings', 'glutes', 'calves', 'full body'];

  // Filter exercises based on search and filters
  const filteredExercises = exercises.filter(exercise => {
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.muscleGroups.some(group => group.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || exercise.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || exercise.difficulty === selectedDifficulty;
    const matchesEquipment = selectedEquipment === 'all' || exercise.equipment.includes(selectedEquipment);
    const matchesFavorites = !showFavoritesOnly || exercise.isFavorite;

    return matchesSearch && matchesCategory && matchesDifficulty && matchesEquipment && matchesFavorites;
  });

  const toggleFavorite = (exerciseId: string) => {
    setExercises(prev => prev.map(exercise =>
      exercise.id === exerciseId ? { ...exercise, isFavorite: !exercise.isFavorite } : exercise
    ));
  };

  const getCategoryIcon = (category: string) => {
    const categoryData = exerciseCategories.find(cat => cat.id === category);
    return categoryData ? categoryData.icon : BookOpen;
  };

  const handleAddExercise = () => {
    if (newExercise.name && newExercise.description) {
      const exercise: Exercise = {
        id: Date.now().toString(),
        name: newExercise.name,
        category: newExercise.category || 'strength',
        difficulty: newExercise.difficulty || 'beginner',
        equipment: newExercise.equipment || [],
        muscleGroups: newExercise.muscleGroups || [],
        description: newExercise.description,
        instructions: newExercise.instructions?.filter(inst => inst.trim()) || [],
        sets: newExercise.sets,
        reps: newExercise.reps,
        duration: newExercise.duration,
        calories: newExercise.calories,
        isFavorite: false
      };

      setExercises(prev => [...prev, exercise]);
      setNewExercise({
        name: '',
        category: 'strength',
        difficulty: 'beginner',
        equipment: [],
        muscleGroups: [],
        description: '',
        instructions: [''],
        isFavorite: false
      });
      setIsAddDialogOpen(false);
    }
  };

  const handleSelectExercise = (exercise: Exercise) => {
    if (onSelectExercise) {
      onSelectExercise(exercise);
    }
  };

  const isExerciseSelected = (exerciseId: string) => {
    return selectedExercises.some(ex => ex.id === exerciseId);
  };

  const addInstruction = () => {
    setNewExercise(prev => ({
      ...prev,
      instructions: [...(prev.instructions || []), '']
    }));
  };

  const updateInstruction = (index: number, value: string) => {
    setNewExercise(prev => ({
      ...prev,
      instructions: prev.instructions?.map((inst, i) => i === index ? value : inst) || []
    }));
  };

  const removeInstruction = (index: number) => {
    setNewExercise(prev => ({
      ...prev,
      instructions: prev.instructions?.filter((_, i) => i !== index) || []
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold">Exercise Library</h2>
          <p className="text-muted-foreground">
            Browse and discover exercises for your workouts
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Exercise
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Exercise</DialogTitle>
              <DialogDescription>
                Create a custom exercise for your workout library
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="exercise-name">Exercise Name</Label>
                  <Input
                    id="exercise-name"
                    value={newExercise.name || ''}
                    onChange={(e) => setNewExercise(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter exercise name"
                  />
                </div>
                <div>
                  <Label htmlFor="exercise-category">Category</Label>
                  <Select
                    value={newExercise.category}
                    onValueChange={(value) => setNewExercise(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {exerciseCategories.slice(1).map(category => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="exercise-difficulty">Difficulty</Label>
                  <Select
                    value={newExercise.difficulty}
                    onValueChange={(value: 'beginner' | 'intermediate' | 'advanced') => 
                      setNewExercise(prev => ({ ...prev, difficulty: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="exercise-calories">Calories (optional)</Label>
                  <Input
                    id="exercise-calories"
                    type="number"
                    value={newExercise.calories || ''}
                    onChange={(e) => setNewExercise(prev => ({ ...prev, calories: parseInt(e.target.value) || undefined }))}
                    placeholder="Estimated calories"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="exercise-description">Description</Label>
                <Textarea
                  id="exercise-description"
                  value={newExercise.description || ''}
                  onChange={(e) => setNewExercise(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the exercise"
                  rows={3}
                />
              </div>

              <div>
                <Label>Instructions</Label>
                <div className="space-y-2">
                  {newExercise.instructions?.map((instruction, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={instruction}
                        onChange={(e) => updateInstruction(index, e.target.value)}
                        placeholder={`Step ${index + 1}`}
                      />
                      {newExercise.instructions!.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeInstruction(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addInstruction}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Step
                  </Button>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddExercise}>
                  Add Exercise
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search exercises..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="category-filter">Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {exerciseCategories.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="difficulty-filter">Difficulty</Label>
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="equipment-filter">Equipment</Label>
              <Select value={selectedEquipment} onValueChange={setSelectedEquipment}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Equipment</SelectItem>
                  {equipmentOptions.map(equipment => (
                    <SelectItem key={equipment} value={equipment}>
                      {equipment.charAt(0).toUpperCase() + equipment.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <Button
              variant={showFavoritesOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            >
              <Star className={`h-4 w-4 mr-2 ${showFavoritesOnly ? 'fill-current' : ''}`} />
              Favorites Only
            </Button>
            <Badge variant="secondary">
              {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''} found
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Exercise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExercises.map((exercise) => {
          const CategoryIcon = getCategoryIcon(exercise.category);
          const isSelected = isExerciseSelected(exercise.id);
          
          return (
            <Card 
              key={exercise.id} 
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => showSelection && handleSelectExercise(exercise)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <CategoryIcon className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">{exercise.name}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(exercise.id);
                      }}
                    >
                      <Star className={`h-4 w-4 ${exercise.isFavorite ? 'fill-current text-yellow-500' : ''}`} />
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedExercise(exercise);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <CategoryIcon className="h-5 w-5" />
                            {exercise.name}
                          </DialogTitle>
                          <DialogDescription>
                            {exercise.description}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-2">
                            <Badge className={difficultyColors[exercise.difficulty]}>
                              {exercise.difficulty}
                            </Badge>
                            <Badge variant="outline">
                              {exercise.category}
                            </Badge>
                            {exercise.calories && (
                              <Badge variant="outline">
                                <Flame className="h-3 w-3 mr-1" />
                                {exercise.calories} cal
                              </Badge>
                            )}
                          </div>

                          {exercise.muscleGroups.length > 0 && (
                            <div>
                              <h4 className="font-semibold mb-2">Target Muscles</h4>
                              <div className="flex flex-wrap gap-1">
                                {exercise.muscleGroups.map(muscle => (
                                  <Badge key={muscle} variant="secondary" className="text-xs">
                                    {muscle}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {exercise.equipment.length > 0 && (
                            <div>
                              <h4 className="font-semibold mb-2">Equipment</h4>
                              <div className="flex flex-wrap gap-1">
                                {exercise.equipment.map(item => (
                                  <Badge key={item} variant="outline" className="text-xs">
                                    {item}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {exercise.instructions.length > 0 && (
                            <div>
                              <h4 className="font-semibold mb-2">Instructions</h4>
                              <ol className="list-decimal list-inside space-y-1 text-sm">
                                {exercise.instructions.map((instruction, index) => (
                                  <li key={index}>{instruction}</li>
                                ))}
                              </ol>
                            </div>
                          )}

                          <div className="grid grid-cols-2 gap-4 text-sm">
                            {exercise.sets && exercise.reps && (
                              <div className="flex items-center gap-2">
                                <BarChart3 className="h-4 w-4 text-muted-foreground" />
                                <span>{exercise.sets} sets × {exercise.reps} reps</span>
                              </div>
                            )}
                            {exercise.duration && (
                              <div className="flex items-center gap-2">
                                <Timer className="h-4 w-4 text-muted-foreground" />
                                <span>{exercise.duration} minutes</span>
                              </div>
                            )}
                          </div>

                          {showSelection && (
                            <Button 
                              className="w-full" 
                              onClick={() => handleSelectExercise(exercise)}
                              variant={isSelected ? "secondary" : "default"}
                            >
                              {isSelected ? 'Selected' : 'Select Exercise'}
                            </Button>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
                <CardDescription className="line-clamp-2">
                  {exercise.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge className={difficultyColors[exercise.difficulty]}>
                      {exercise.difficulty}
                    </Badge>
                    <Badge variant="outline">
                      {exercise.category}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {exercise.muscleGroups.slice(0, 3).map(muscle => (
                      <Badge key={muscle} variant="secondary" className="text-xs">
                        {muscle}
                      </Badge>
                    ))}
                    {exercise.muscleGroups.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{exercise.muscleGroups.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      {exercise.sets && exercise.reps && (
                        <div className="flex items-center gap-1">
                          <BarChart3 className="h-3 w-3" />
                          <span>{exercise.sets}×{exercise.reps}</span>
                        </div>
                      )}
                      {exercise.duration && (
                        <div className="flex items-center gap-1">
                          <Timer className="h-3 w-3" />
                          <span>{exercise.duration}m</span>
                        </div>
                      )}
                      {exercise.calories && (
                        <div className="flex items-center gap-1">
                          <Flame className="h-3 w-3" />
                          <span>{exercise.calories}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {showSelection && (
                    <Button 
                      size="sm" 
                      className="w-full" 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectExercise(exercise);
                      }}
                      variant={isSelected ? "secondary" : "default"}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredExercises.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No exercises found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or search terms
            </p>
            <Button onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedDifficulty('all');
              setSelectedEquipment('all');
              setShowFavoritesOnly(false);
            }}>
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}