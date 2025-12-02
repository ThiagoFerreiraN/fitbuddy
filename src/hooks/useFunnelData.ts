"use client";

import { useState, useEffect } from 'react';
import { UserFormData, FunnelStep } from '@/lib/types';
import { saveFunnelLead, updateFunnelLead } from '@/lib/supabase-actions';

const STORAGE_KEY = 'health-funnel-data';
const STEP_KEY = 'health-funnel-step';
const LEAD_ID_KEY = 'health-funnel-lead-id';

const initialData: UserFormData = {
  exerciseFrequency: '',
  activityPreferences: [],
  gender: '',
  birthDate: '',
  currentWeight: '',
  desiredWeight: '',
  urgency: '',
  foodCravings: [],
  exerciseMotivation: '',
  reasonsToStart: [],
  name: '',
  email: '',
  rating: 0,
  feedbackComments: '',
  paymentCompleted: false,
};

export function useFunnelData() {
  const [currentStep, setCurrentStep] = useState<FunnelStep>('welcome');
  const [formData, setFormData] = useState<UserFormData>(initialData);
  const [isLoaded, setIsLoaded] = useState(false);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Carregar dados do Local Storage
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    const savedStep = localStorage.getItem(STEP_KEY);
    const savedLeadId = localStorage.getItem(LEAD_ID_KEY);
    
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData));
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      }
    }
    
    if (savedStep) {
      setCurrentStep(savedStep as FunnelStep);
    }

    if (savedLeadId) {
      setLeadId(savedLeadId);
    }
    
    setIsLoaded(true);
  }, []);

  // Salvar dados no Local Storage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      localStorage.setItem(STEP_KEY, currentStep);
      if (leadId) {
        localStorage.setItem(LEAD_ID_KEY, leadId);
      }
    }
  }, [formData, currentStep, isLoaded, leadId]);

  const updateFormData = (data: Partial<UserFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  // Salvar dados no Supabase
  const saveToSupabase = async () => {
    if (isSaving) return;
    
    setIsSaving(true);
    try {
      // Preparar dados para o Supabase
      const supabaseData = {
        exercise_frequency: formData.exerciseFrequency,
        activity_preferences: formData.activityPreferences,
        gender: formData.gender,
        birth_date: formData.birthDate,
        current_weight: parseFloat(formData.currentWeight) || 0,
        desired_weight: parseFloat(formData.desiredWeight) || 0,
        urgency: formData.urgency,
        food_cravings: formData.foodCravings,
        exercise_motivation: formData.exerciseMotivation,
        reasons_to_start: formData.reasonsToStart,
        name: formData.name,
        email: formData.email,
        rating: formData.rating,
        feedback_comments: formData.feedbackComments,
        payment_completed: formData.paymentCompleted,
        payment_method: formData.paymentMethod,
      };

      if (leadId) {
        // Atualizar lead existente
        const result = await updateFunnelLead(leadId, supabaseData);
        if (!result.success) {
          console.error('Erro ao atualizar lead:', result.error);
        }
      } else {
        // Criar novo lead
        const result = await saveFunnelLead(supabaseData);
        if (result.success && result.data) {
          setLeadId(result.data.id);
          localStorage.setItem(LEAD_ID_KEY, result.data.id);
        } else {
          console.error('Erro ao salvar lead:', result.error);
        }
      }
    } catch (error) {
      console.error('Erro ao salvar no Supabase:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const nextStep = async () => {
    const steps: FunnelStep[] = [
      'welcome',
      'exercise-info',
      'personal-info',
      'goals',
      'contact',
      'feedback',
      'payment',
      'success'
    ];
    
    const currentIndex = steps.indexOf(currentStep);
    
    // Salvar no Supabase ao completar o contato
    if (currentStep === 'contact' && formData.name && formData.email) {
      await saveToSupabase();
    }
    
    // Atualizar no Supabase ao completar feedback ou pagamento
    if ((currentStep === 'feedback' || currentStep === 'payment') && leadId) {
      await saveToSupabase();
    }
    
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const previousStep = () => {
    const steps: FunnelStep[] = [
      'welcome',
      'exercise-info',
      'personal-info',
      'goals',
      'contact',
      'feedback',
      'payment',
      'success'
    ];
    
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const resetFunnel = () => {
    setFormData(initialData);
    setCurrentStep('welcome');
    setLeadId(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STEP_KEY);
    localStorage.removeItem(LEAD_ID_KEY);
  };

  return {
    currentStep,
    formData,
    updateFormData,
    nextStep,
    previousStep,
    resetFunnel,
    isLoaded,
    isSaving,
    saveToSupabase,
  };
}
