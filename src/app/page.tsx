"use client";

import { useFunnelData } from '@/hooks/useFunnelData';
import { WelcomeStep } from '@/components/funnel/WelcomeStep';
import { ExerciseInfoStep } from '@/components/funnel/ExerciseInfoStep';
import { PersonalInfoStep } from '@/components/funnel/PersonalInfoStep';
import { GoalsStep } from '@/components/funnel/GoalsStep';
import { ContactStep } from '@/components/funnel/ContactStep';
import { FeedbackStep } from '@/components/funnel/FeedbackStep';
import { PaymentStep } from '@/components/funnel/PaymentStep';
import { SuccessStep } from '@/components/funnel/SuccessStep';

export default function Home() {
  const {
    currentStep,
    formData,
    updateFormData,
    nextStep,
    previousStep,
    resetFunnel,
    isLoaded,
  } = useFunnelData();

  // Aguardar carregamento do Local Storage
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      {currentStep === 'welcome' && (
        <WelcomeStep onNext={nextStep} />
      )}

      {currentStep === 'exercise-info' && (
        <ExerciseInfoStep
          data={{
            exerciseFrequency: formData.exerciseFrequency,
            activityPreferences: formData.activityPreferences,
          }}
          onUpdate={updateFormData}
          onNext={nextStep}
          onBack={previousStep}
        />
      )}

      {currentStep === 'personal-info' && (
        <PersonalInfoStep
          data={{
            gender: formData.gender,
            birthDate: formData.birthDate,
            currentWeight: formData.currentWeight,
            desiredWeight: formData.desiredWeight,
          }}
          onUpdate={updateFormData}
          onNext={nextStep}
          onBack={previousStep}
        />
      )}

      {currentStep === 'goals' && (
        <GoalsStep
          data={{
            urgency: formData.urgency,
            foodCravings: formData.foodCravings,
            exerciseMotivation: formData.exerciseMotivation,
            reasonsToStart: formData.reasonsToStart,
          }}
          onUpdate={updateFormData}
          onNext={nextStep}
          onBack={previousStep}
        />
      )}

      {currentStep === 'contact' && (
        <ContactStep
          data={{
            name: formData.name,
            email: formData.email,
          }}
          onUpdate={updateFormData}
          onNext={nextStep}
          onBack={previousStep}
        />
      )}

      {currentStep === 'feedback' && (
        <FeedbackStep
          data={{
            rating: formData.rating,
            feedbackComments: formData.feedbackComments,
          }}
          onUpdate={updateFormData}
          onNext={nextStep}
          onBack={previousStep}
        />
      )}

      {currentStep === 'payment' && (
        <PaymentStep
          data={{
            name: formData.name,
            email: formData.email,
          }}
          onUpdate={updateFormData}
          onNext={nextStep}
          onBack={previousStep}
        />
      )}

      {currentStep === 'success' && (
        <SuccessStep
          data={{
            name: formData.name,
            email: formData.email,
          }}
          onReset={resetFunnel}
        />
      )}
    </>
  );
}
