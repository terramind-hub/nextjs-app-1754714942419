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
import { Search, Filter, Plus, Dumbbell, Heart, Zap, Target, Clock, BarChart3, BookOpen, Star, Play } from 'lucide-react';
import { ExerciseLibrary } from '@/components/ExerciseLibrary';

export const metadata: Metadata = {
  title: 'Exercise Library - FitTracker',
  description: 'Browse and discover exercises for your workouts',
};

interface Exercise {
  id: string;
  name: string;
  category: 'strength' | 'cardio' | 'flexibility' | 'sports';
  muscleGroups: string[];
  equipment: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  tips: string[];
  duration?: number;
  sets?: number;
  reps?: string;
  calories?: number;
  image?: string;
  videoUrl?: string;
  isFavorite?: boolean;
}

const exerciseCategories = [
  { id: 'all', name: 'All Exercises', icon: BookOpen },
  { id: 'strength', name: 'Strength Training', icon: Dumbbell },
  { id: 'cardio', name: 'Cardio', icon: Heart },
  { id: 'flexibility', name: 'Flexibility', icon: Zap },
  { id: 'sports', name: 'Sports', icon: Target },
];

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
  intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
  advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
};

const sampleExercises: Exercise[] = [
  {
    id: '1',
    name: 'Push-ups',
    category: 'strength',
    muscleGroups: ['Chest', 'Shoulders', 'Triceps', 'Core'],
    equipment: ['Bodyweight'],
    difficulty: 'beginner',
    instructions: [
      'Start in a plank position with hands slightly wider than shoulders',
      'Lower your body until chest nearly touches the floor',
      'Push back up to starting position',
      'Keep your body in a straight line throughout'
    ],
    tips: [
      'Keep your core engaged',
      'Don\'t let your hips sag',
      'Control the movement on both up and down phases'
    ],
    sets: 3,
    reps: '8-15',
    calories: 50,
    isFavorite: true,
  },
  {
    id: '2',
    name: 'Running',
    category: 'cardio',
    muscleGroups: ['Legs', 'Core', 'Cardiovascular'],
    equipment: ['None'],
    difficulty: 'beginner',
    instructions: [
      'Start with a 5-minute warm-up walk',
      'Begin running at a comfortable pace',
      'Maintain steady breathing',
      'Cool down with a 5-minute walk'
    ],
    tips: [
      'Land on the middle of your foot',
      'Keep your posture upright',
      'Swing your arms naturally'
    ],
    duration: 30,
    calories: 300,
    isFavorite: false,
  },
  {
    id: '3',
    name: 'Squats',
    category: 'strength',
    muscleGroups: ['Quadriceps', 'Glutes', 'Hamstrings', 'Core'],
    equipment: ['Bodyweight'],
    difficulty: 'beginner',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower your body as if sitting back into a chair',
      'Keep your chest up and knees behind toes',
      'Push through heels to return to standing'
    ],
    tips: [
      'Keep your weight on your heels',
      'Don\'t let knees cave inward',
      'Go as low as your mobility allows'
    ],
    sets: 3,
    reps: '10-20',
    calories: 40,
    isFavorite: true,
  },
  {
    id: '4',
    name: 'Yoga Flow',
    category: 'flexibility',
    muscleGroups: ['Full Body'],
    equipment: ['Yoga Mat'],
    difficulty: 'intermediate',
    instructions: [
      'Start in mountain pose',
      'Flow through sun salutation sequence',
      'Hold each pose for 5-8 breaths',
      'End in savasana for relaxation'
    ],
    tips: [
      'Focus on your breathing',
      'Don\'t force any poses',
      'Listen to your body'
    ],
    duration: 45,
    calories: 150,
    isFavorite: false,
  },
  {
    id: '5',
    name: 'Deadlifts',
    category: 'strength',
    muscleGroups: ['Hamstrings', 'Glutes', 'Lower Back', 'Traps'],
    equipment: ['Barbell', 'Weights'],
    difficulty: 'advanced',
    instructions: [
      'Stand with feet hip-width apart, bar over mid-foot',
      'Bend at hips and knees to grip the bar',
      'Keep chest up and back straight',
      'Drive through heels to lift the bar',
      'Stand tall, then lower with control'
    ],
    tips: [
      'Keep the bar close to your body',
      'Engage your lats',
      'Don\'t round your back'
    ],
    sets: 4,
    reps: '5-8',
    calories: 80,
    isFavorite: true,
  },
  {
    id: '6',
    name: 'Basketball Shooting',
    category: 'sports',
    muscleGroups: ['Arms', 'Core', 'Legs'],
    equipment: ['Basketball', 'Hoop'],
    difficulty: 'intermediate',
    instructions: [
      'Start close to the basket',
      'Use proper shooting form',
      'Follow through with your wrist',
      'Practice from different positions'
    ],
    tips: [
      'Keep your elbow under the ball',
      'Use your legs for power',
      'Focus on the back of the rim'
    ],
    duration: 60,
    calories: 200,
    isFavorite: false,
  },
];

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>(sampleExercises);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedEquipment, setSelectedEquipment] = useState('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isAddExerciseOpen, setIsAddExerciseOpen] = useState(false);

  // Get unique equipment options
  const equipmentOptions = Array.from(
    new Set(exercises.flatMap(exercise => exercise.equipment))
  );

  // Filter exercises based on selected criteria
  const filteredExercises = exercises.filter(exercise => {
    const matchesCategory = selectedCategory === 'all' || exercise.category === selectedCategory;
    const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exercise.muscleGroups.some(muscle => 
                           muscle.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    const matchesDifficulty = selectedDifficulty === 'all' || exercise.difficulty === selectedDifficulty;
    const matchesEquipment = selectedEquipment === 'all' || 
                            exercise.equipment.includes(selectedEquipment);
    const matchesFavorites = !showFavoritesOnly || exercise.isFavorite;

    return matchesCategory && matchesSearch && matchesDifficulty && 
           matchesEquipment && matchesFavorites;
  });

  const toggleFavorite = (exerciseId: string) => {
    setExercises(exercises.map(exercise => 
      exercise.id === exerciseId 
        ? { ...exercise, isFavorite: !exercise.isFavorite }
        : exercise
    ));
  };

  const getCategoryIcon = (category: string) => {
    const categoryData = exerciseCategories.find(cat => cat.id === category);
    return categoryData ? categoryData.icon : BookOpen;
  };

  const handleAddExercise = (newExercise: Omit<Exercise, 'id'>) => {
    const exercise: Exercise = {
      ...newExercise,
      id: Date.now().toString(),
    };
    setExercises([...exercises, exercise]);
    setIsAddExerciseOpen(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Exercise Library</h1>
          <p className="text-muted-foreground mt-2">
            Discover and learn new exercises for your fitness journey
          </p>
        </div>
        
        <Dialog open={isAddExerciseOpen} onOpenChange={setIsAddExerciseOpen}>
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
            <ExerciseLibrary onAddExercise={handleAddExercise} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6">
        <TabsList className="grid w-full grid-cols-5">
          {exerciseCategories.map((category) => {
            const Icon = category.icon;
            return (
              <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{category.name}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>

      {/* Filters */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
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

            <div className="space-y-2">
              <Label htmlFor="difficulty">Difficulty</Label>
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger>
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="equipment">Equipment</Label>
              <Select value={selectedEquipment} onValueChange={setSelectedEquipment}>
                <SelectTrigger>
                  <SelectValue placeholder="Select equipment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Equipment</SelectItem>
                  {equipmentOptions.map((equipment) => (
                    <SelectItem key={equipment} value={equipment}>
                      {equipment}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Options</Label>
              <Button
                variant={showFavoritesOnly ? "default" : "outline"}
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className="w-full"
              >
                <Star className={`h-4 w-4 mr-2 ${showFavoritesOnly ? 'fill-current' : ''}`} />
                Favorites Only
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exercise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExercises.map((exercise) => {
          const CategoryIcon = getCategoryIcon(exercise.category);
          
          return (
            <Card key={exercise.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <CategoryIcon className="h-5 w-5 text-primary" />
                    <CardTitle className="text-lg">{exercise.name}</CardTitle>
                  </div>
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
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={difficultyColors[exercise.difficulty]}>
                    {exercise.difficulty}
                  </Badge>
                  <Badge variant="outline">
                    {exercise.category}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      Muscle Groups
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {exercise.muscleGroups.slice(0, 3).map((muscle) => (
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
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {exercise.sets && exercise.reps && (
                      <div className="flex items-center gap-1">
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                        <span>{exercise.sets} × {exercise.reps}</span>
                      </div>
                    )}
                    {exercise.duration && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{exercise.duration} min</span>
                      </div>
                    )}
                    {exercise.calories && (
                      <div className="flex items-center gap-1">
                        <Zap className="h-4 w-4 text-muted-foreground" />
                        <span>{exercise.calories} cal</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => setSelectedExercise(exercise)}
                        >
                          <BookOpen className="h-4 w-4 mr-2" />
                          Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        {selectedExercise && (
                          <>
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <CategoryIcon className="h-5 w-5" />
                                {selectedExercise.name}
                              </DialogTitle>
                              <DialogDescription>
                                {selectedExercise.category} • {selectedExercise.difficulty}
                              </DialogDescription>
                            </DialogHeader>
                            
                            <div className="space-y-6">
                              <div>
                                <h4 className="font-semibold mb-2">Muscle Groups</h4>
                                <div className="flex flex-wrap gap-2">
                                  {selectedExercise.muscleGroups.map((muscle) => (
                                    <Badge key={muscle} variant="secondary">
                                      {muscle}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="font-semibold mb-2">Equipment</h4>
                                <div className="flex flex-wrap gap-2">
                                  {selectedExercise.equipment.map((item) => (
                                    <Badge key={item} variant="outline">
                                      {item}
                                    </Badge>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="font-semibold mb-2">Instructions</h4>
                                <ol className="list-decimal list-inside space-y-2">
                                  {selectedExercise.instructions.map((instruction, index) => (
                                    <li key={index} className="text-sm">
                                      {instruction}
                                    </li>
                                  ))}
                                </ol>
                              </div>

                              <div>
                                <h4 className="font-semibold mb-2">Tips</h4>
                                <ul className="list-disc list-inside space-y-1">
                                  {selectedExercise.tips.map((tip, index) => (
                                    <li key={index} className="text-sm text-muted-foreground">
                                      {tip}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </>
                        )}
                      </DialogContent>
                    </Dialog>
                    
                    <Button size="sm" className="flex-1">
                      <Play className="h-4 w-4 mr-2" />
                      Start
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredExercises.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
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