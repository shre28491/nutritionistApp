'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { Patient, FoodEntry, BloodTest, BodyScan, DietPlan, NutritionistNote, CheckIn } from '../types';
import * as mock from '../mock-data';

interface DataContextType {
  patients: Patient[];
  foodEntries: FoodEntry[];
  bloodTests: BloodTest[];
  bodyScans: BodyScan[];
  dietPlans: DietPlan[];
  notes: NutritionistNote[];
  checkIns: CheckIn[];
  addFoodEntry: (entry: FoodEntry) => void;
  addCheckIn: (checkIn: CheckIn) => void;
  addNote: (note: NutritionistNote) => void;
  addDietPlan: (plan: DietPlan) => void;
  getPatientFoodEntries: (patientId: string, date?: string) => FoodEntry[];
  getPatientBloodTests: (patientId: string) => BloodTest[];
  getPatientBodyScans: (patientId: string) => BodyScan[];
  getPatientDietPlan: (patientId: string) => DietPlan | undefined;
  getPatientNotes: (patientId: string) => NutritionistNote[];
  getPatientCheckIns: (patientId: string) => CheckIn[];
  getPatient: (patientId: string) => Patient | undefined;
}

const DataContext = createContext<DataContextType>({} as DataContextType);

export function DataProvider({ children }: { children: ReactNode }) {
  const [patients] = useState<Patient[]>(mock.patients);
  const [foodEntries, setFoodEntries] = useState<FoodEntry[]>(mock.foodEntries);
  const [bloodTests] = useState<BloodTest[]>(mock.bloodTests);
  const [bodyScans] = useState<BodyScan[]>(mock.bodyScans);
  const [dietPlans, setDietPlans] = useState<DietPlan[]>(mock.dietPlans);
  const [notes, setNotes] = useState<NutritionistNote[]>(mock.nutritionistNotes);
  const [checkIns, setCheckIns] = useState<CheckIn[]>(mock.checkIns);

  const addFoodEntry = (entry: FoodEntry) => setFoodEntries(prev => [...prev, entry]);
  const addCheckIn = (checkIn: CheckIn) => setCheckIns(prev => [...prev, checkIn]);
  const addNote = (note: NutritionistNote) => setNotes(prev => [note, ...prev]);
  const addDietPlan = (plan: DietPlan) => setDietPlans(prev => [...prev, plan]);

  const getPatientFoodEntries = (patientId: string, date?: string) =>
    foodEntries.filter(e => e.patientId === patientId && (!date || e.date === date));

  const getPatientBloodTests = (patientId: string) =>
    bloodTests.filter(t => t.patientId === patientId).sort((a, b) => b.date.localeCompare(a.date));

  const getPatientBodyScans = (patientId: string) =>
    bodyScans.filter(s => s.patientId === patientId).sort((a, b) => b.date.localeCompare(a.date));

  const getPatientDietPlan = (patientId: string) =>
    dietPlans.find(p => p.patientId === patientId && p.status === 'active');

  const getPatientNotes = (patientId: string) =>
    notes.filter(n => n.patientId === patientId).sort((a, b) => b.date.localeCompare(a.date));

  const getPatientCheckIns = (patientId: string) =>
    checkIns.filter(c => c.patientId === patientId).sort((a, b) => b.date.localeCompare(a.date));

  const getPatient = (patientId: string) => patients.find(p => p.id === patientId);

  return (
    <DataContext.Provider value={{
      patients, foodEntries, bloodTests, bodyScans, dietPlans, notes, checkIns,
      addFoodEntry, addCheckIn, addNote, addDietPlan,
      getPatientFoodEntries, getPatientBloodTests, getPatientBodyScans,
      getPatientDietPlan, getPatientNotes, getPatientCheckIns, getPatient,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
