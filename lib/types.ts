export interface User {
  id: string;
  name: string;
  email: string;
  role: 'nutritionist' | 'patient';
  avatar?: string;
}

export interface Patient {
  id: string;
  userId: string;
  nutritionistId: string;
  name: string;
  age: number;
  gender: string;
  height: number;
  currentWeight: number;
  goalWeight: number;
  joinDate: string;
  streak: number;
  avatar?: string;
}

export interface FoodItem {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  quantity: string;
}

export interface FoodEntry {
  id: string;
  patientId: string;
  date: string;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  items: FoodItem[];
}

export interface BloodTest {
  id: string;
  patientId: string;
  date: string;
  metrics: {
    totalCholesterol?: number;
    hdl?: number;
    ldl?: number;
    triglycerides?: number;
    fastingGlucose?: number;
    hba1c?: number;
    vitaminD?: number;
    iron?: number;
    b12?: number;
    tsh?: number;
  };
  notes?: string;
}

export interface BodyScan {
  id: string;
  patientId: string;
  date: string;
  bodyFatPercentage: number;
  leanMass: number;
  fatMass: number;
  visceralFat?: number;
  muscleMass?: number;
  boneDensity?: number;
  notes?: string;
}

export interface MealPlan {
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  suggestions: string[];
  targetCalories: number;
}

export interface DietPlan {
  id: string;
  patientId: string;
  nutritionistId: string;
  createdDate: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'draft';
  dailyTargets: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    water: number;
  };
  meals: MealPlan[];
  notes?: string;
}

export interface NutritionistNote {
  id: string;
  patientId: string;
  nutritionistId: string;
  date: string;
  content: string;
  tags?: string[];
}

export interface CheckIn {
  id: string;
  patientId: string;
  date: string;
  weight?: number;
  waterIntake?: number;
  mood: 'great' | 'good' | 'okay' | 'bad';
  followedPlan: boolean;
  notes?: string;
}
