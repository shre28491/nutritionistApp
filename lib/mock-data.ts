import { User, Patient, FoodEntry, BloodTest, BodyScan, DietPlan, NutritionistNote, CheckIn } from './types';

export const users: User[] = [
  { id: 'n1', name: 'Dr. Sarah Mitchell', email: 'sarah@nutritrack.com', role: 'nutritionist', avatar: '/avatars/sarah.jpg' },
  { id: 'p1', name: 'Emma Johnson', email: 'emma@email.com', role: 'patient' },
  { id: 'p2', name: 'James Chen', email: 'james@email.com', role: 'patient' },
  { id: 'p3', name: 'Maria Garcia', email: 'maria@email.com', role: 'patient' },
  { id: 'p4', name: 'Alex Thompson', email: 'alex@email.com', role: 'patient' },
];

export const patients: Patient[] = [
  { id: 'pat1', userId: 'p1', nutritionistId: 'n1', name: 'Emma Johnson', age: 32, gender: 'Female', height: 165, currentWeight: 72, goalWeight: 65, joinDate: '2025-10-15', streak: 12 },
  { id: 'pat2', userId: 'p2', nutritionistId: 'n1', name: 'James Chen', age: 28, gender: 'Male', height: 178, currentWeight: 88, goalWeight: 80, joinDate: '2025-11-01', streak: 7 },
  { id: 'pat3', userId: 'p3', nutritionistId: 'n1', name: 'Maria Garcia', age: 45, gender: 'Female', height: 160, currentWeight: 68, goalWeight: 62, joinDate: '2025-09-20', streak: 21 },
  { id: 'pat4', userId: 'p4', nutritionistId: 'n1', name: 'Alex Thompson', age: 35, gender: 'Male', height: 182, currentWeight: 95, goalWeight: 85, joinDate: '2025-12-01', streak: 3 },
];

const today = new Date().toISOString().split('T')[0];
const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

export const foodEntries: FoodEntry[] = [
  {
    id: 'fe1', patientId: 'pat1', date: today, meal: 'breakfast',
    items: [
      { name: 'Greek Yogurt', calories: 150, protein: 15, carbs: 12, fat: 5, quantity: '200g' },
      { name: 'Granola', calories: 180, protein: 4, carbs: 30, fat: 6, quantity: '40g' },
      { name: 'Blueberries', calories: 40, protein: 0.5, carbs: 10, fat: 0.2, quantity: '80g' },
    ],
  },
  {
    id: 'fe2', patientId: 'pat1', date: today, meal: 'lunch',
    items: [
      { name: 'Grilled Chicken Breast', calories: 280, protein: 42, carbs: 0, fat: 12, quantity: '200g' },
      { name: 'Brown Rice', calories: 220, protein: 5, carbs: 45, fat: 2, quantity: '150g' },
      { name: 'Steamed Broccoli', calories: 55, protein: 4, carbs: 10, fat: 0.5, quantity: '150g' },
    ],
  },
  {
    id: 'fe3', patientId: 'pat1', date: today, meal: 'snack',
    items: [
      { name: 'Apple', calories: 95, protein: 0.5, carbs: 25, fat: 0.3, quantity: '1 medium' },
      { name: 'Almond Butter', calories: 98, protein: 3.4, carbs: 3, fat: 9, quantity: '1 tbsp' },
    ],
  },
  {
    id: 'fe4', patientId: 'pat1', date: yesterday, meal: 'breakfast',
    items: [
      { name: 'Oatmeal', calories: 160, protein: 6, carbs: 28, fat: 3, quantity: '50g' },
      { name: 'Banana', calories: 105, protein: 1.3, carbs: 27, fat: 0.4, quantity: '1 medium' },
    ],
  },
  {
    id: 'fe5', patientId: 'pat1', date: yesterday, meal: 'lunch',
    items: [
      { name: 'Salmon Fillet', calories: 350, protein: 38, carbs: 0, fat: 22, quantity: '200g' },
      { name: 'Quinoa', calories: 180, protein: 7, carbs: 32, fat: 3, quantity: '130g' },
      { name: 'Mixed Salad', calories: 45, protein: 2, carbs: 8, fat: 0.5, quantity: '100g' },
    ],
  },
  {
    id: 'fe6', patientId: 'pat1', date: yesterday, meal: 'dinner',
    items: [
      { name: 'Turkey Meatballs', calories: 260, protein: 28, carbs: 8, fat: 14, quantity: '180g' },
      { name: 'Whole Wheat Pasta', calories: 200, protein: 8, carbs: 40, fat: 1.5, quantity: '100g' },
      { name: 'Marinara Sauce', calories: 60, protein: 1.5, carbs: 10, fat: 1.5, quantity: '100ml' },
    ],
  },
  // James's entries
  {
    id: 'fe7', patientId: 'pat2', date: today, meal: 'breakfast',
    items: [
      { name: 'Scrambled Eggs', calories: 220, protein: 16, carbs: 2, fat: 16, quantity: '3 eggs' },
      { name: 'Whole Wheat Toast', calories: 130, protein: 5, carbs: 24, fat: 2, quantity: '2 slices' },
    ],
  },
  {
    id: 'fe8', patientId: 'pat2', date: today, meal: 'lunch',
    items: [
      { name: 'Tuna Wrap', calories: 380, protein: 30, carbs: 35, fat: 14, quantity: '1 wrap' },
      { name: 'Orange', calories: 62, protein: 1.2, carbs: 15, fat: 0.2, quantity: '1 medium' },
    ],
  },
];

export const bloodTests: BloodTest[] = [
  {
    id: 'bt1', patientId: 'pat1', date: '2025-12-15',
    metrics: { totalCholesterol: 195, hdl: 62, ldl: 110, triglycerides: 115, fastingGlucose: 88, hba1c: 5.2, vitaminD: 38, iron: 85, b12: 450, tsh: 2.1 },
    notes: 'All values within normal range. Vitamin D slightly improved.',
  },
  {
    id: 'bt2', patientId: 'pat1', date: '2025-09-20',
    metrics: { totalCholesterol: 210, hdl: 55, ldl: 128, triglycerides: 135, fastingGlucose: 95, hba1c: 5.5, vitaminD: 28, iron: 75, b12: 420, tsh: 2.4 },
    notes: 'Vitamin D low, recommending supplementation.',
  },
  {
    id: 'bt3', patientId: 'pat2', date: '2025-12-10',
    metrics: { totalCholesterol: 220, hdl: 48, ldl: 142, triglycerides: 150, fastingGlucose: 102, hba1c: 5.8, vitaminD: 32, iron: 90, b12: 380 },
    notes: 'Borderline glucose and cholesterol. Diet adjustment needed.',
  },
  {
    id: 'bt4', patientId: 'pat3', date: '2026-01-10',
    metrics: { totalCholesterol: 185, hdl: 65, ldl: 100, triglycerides: 100, fastingGlucose: 82, hba1c: 5.0, vitaminD: 45, iron: 95, b12: 500, tsh: 1.8 },
    notes: 'Excellent results across all markers.',
  },
];

export const bodyScans: BodyScan[] = [
  { id: 'bs1', patientId: 'pat1', date: '2026-01-10', bodyFatPercentage: 28.5, leanMass: 51.5, fatMass: 20.5, visceralFat: 6, muscleMass: 48.2 },
  { id: 'bs2', patientId: 'pat1', date: '2025-10-15', bodyFatPercentage: 31.2, leanMass: 50.1, fatMass: 22.7, visceralFat: 7, muscleMass: 46.8 },
  { id: 'bs3', patientId: 'pat2', date: '2026-01-05', bodyFatPercentage: 24.1, leanMass: 66.8, fatMass: 21.2, visceralFat: 8, muscleMass: 62.5 },
  { id: 'bs4', patientId: 'pat2', date: '2025-11-01', bodyFatPercentage: 26.5, leanMass: 64.7, fatMass: 23.3, visceralFat: 9, muscleMass: 60.2 },
  { id: 'bs5', patientId: 'pat3', date: '2026-01-15', bodyFatPercentage: 25.0, leanMass: 51.0, fatMass: 17.0, visceralFat: 4, muscleMass: 47.5 },
];

export const dietPlans: DietPlan[] = [
  {
    id: 'dp1', patientId: 'pat1', nutritionistId: 'n1', createdDate: '2025-12-20', startDate: '2026-01-01', status: 'active',
    dailyTargets: { calories: 1800, protein: 120, carbs: 180, fat: 60, water: 2500 },
    meals: [
      { meal: 'breakfast', suggestions: ['Greek yogurt with berries and granola', 'Oatmeal with banana and honey', 'Egg white omelette with vegetables'], targetCalories: 400 },
      { meal: 'lunch', suggestions: ['Grilled chicken with quinoa and vegetables', 'Salmon salad with avocado', 'Turkey and vegetable stir-fry with brown rice'], targetCalories: 550 },
      { meal: 'dinner', suggestions: ['Lean beef with sweet potato and green beans', 'Baked cod with roasted vegetables', 'Chicken breast with whole wheat pasta'], targetCalories: 550 },
      { meal: 'snack', suggestions: ['Apple with almond butter', 'Protein shake', 'Mixed nuts and dried fruit (30g)'], targetCalories: 300 },
    ],
    notes: 'Focus on high protein to support muscle retention during weight loss. Increase water intake.',
  },
  {
    id: 'dp2', patientId: 'pat2', nutritionistId: 'n1', createdDate: '2025-12-15', startDate: '2025-12-20', status: 'active',
    dailyTargets: { calories: 2200, protein: 160, carbs: 220, fat: 73, water: 3000 },
    meals: [
      { meal: 'breakfast', suggestions: ['Scrambled eggs with whole wheat toast', 'Protein pancakes with berries', 'Overnight oats with protein powder'], targetCalories: 500 },
      { meal: 'lunch', suggestions: ['Chicken burrito bowl', 'Tuna wrap with salad', 'Grilled steak with rice and beans'], targetCalories: 650 },
      { meal: 'dinner', suggestions: ['Grilled salmon with asparagus', 'Chicken stir-fry with noodles', 'Lean pork chops with vegetables'], targetCalories: 650 },
      { meal: 'snack', suggestions: ['Protein bar', 'Cottage cheese with fruit', 'Hard-boiled eggs (2)'], targetCalories: 400 },
    ],
    notes: 'Higher calorie plan to support training. Keep protein high for muscle growth.',
  },
  {
    id: 'dp3', patientId: 'pat3', nutritionistId: 'n1', createdDate: '2025-10-01', startDate: '2025-10-05', status: 'active',
    dailyTargets: { calories: 1600, protein: 100, carbs: 160, fat: 53, water: 2000 },
    meals: [
      { meal: 'breakfast', suggestions: ['Smoothie bowl with mixed fruits', 'Avocado toast with poached egg', 'Muesli with low-fat milk'], targetCalories: 350 },
      { meal: 'lunch', suggestions: ['Mediterranean salad with chickpeas', 'Vegetable soup with whole grain bread', 'Grilled fish tacos'], targetCalories: 500 },
      { meal: 'dinner', suggestions: ['Baked chicken with roasted vegetables', 'Lentil curry with brown rice', 'Grilled tofu with stir-fried vegetables'], targetCalories: 500 },
      { meal: 'snack', suggestions: ['Greek yogurt', 'Hummus with vegetable sticks', 'A handful of almonds'], targetCalories: 250 },
    ],
    notes: 'Mediterranean-style eating pattern. Focus on whole foods and healthy fats.',
  },
];

export const nutritionistNotes: NutritionistNote[] = [
  { id: 'nn1', patientId: 'pat1', nutritionistId: 'n1', date: '2026-01-20', content: 'Emma is making excellent progress. Body fat down 2.7% in 3 months. Recommend continuing current plan with slight calorie reduction to 1750.', tags: ['progress', 'plan-update'] },
  { id: 'nn2', patientId: 'pat1', nutritionistId: 'n1', date: '2026-01-10', content: 'Reviewed latest blood work. All markers improved. Vitamin D normalized after supplementation. Continue current supplements.', tags: ['blood-work', 'supplements'] },
  { id: 'nn3', patientId: 'pat1', nutritionistId: 'n1', date: '2025-12-20', content: 'Created new diet plan focusing on higher protein. Emma reports feeling more energetic with current approach.', tags: ['diet-plan', 'feedback'] },
  { id: 'nn4', patientId: 'pat2', nutritionistId: 'n1', date: '2026-01-15', content: 'James struggling with consistency on weekends. Discussed strategies for meal prep on Sundays. Will follow up next week.', tags: ['accountability', 'meal-prep'] },
  { id: 'nn5', patientId: 'pat2', nutritionistId: 'n1', date: '2025-12-28', content: 'Borderline glucose levels. Recommended reducing refined carbs and increasing fiber. Retest in 3 months.', tags: ['blood-work', 'concern'] },
  { id: 'nn6', patientId: 'pat3', nutritionistId: 'n1', date: '2026-01-18', content: 'Maria has the longest streak of all patients - 21 days! Her adherence to the Mediterranean plan is outstanding. Blood work is best in the group.', tags: ['progress', 'streak'] },
];

export const checkIns: CheckIn[] = [
  { id: 'ci1', patientId: 'pat1', date: today, weight: 71.5, waterIntake: 2200, mood: 'good', followedPlan: true, notes: 'Had a good day, stuck to the plan.' },
  { id: 'ci2', patientId: 'pat1', date: yesterday, weight: 71.8, waterIntake: 2400, mood: 'great', followedPlan: true, notes: 'Felt energetic today!' },
  { id: 'ci3', patientId: 'pat2', date: today, mood: 'okay', followedPlan: false, waterIntake: 1800, notes: 'Had a work lunch, couldn\'t stick to the plan.' },
  { id: 'ci4', patientId: 'pat3', date: today, weight: 67.5, waterIntake: 2100, mood: 'great', followedPlan: true },
  { id: 'ci5', patientId: 'pat3', date: yesterday, weight: 67.6, waterIntake: 2000, mood: 'good', followedPlan: true },
];
