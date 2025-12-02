"use client";

import { useState } from 'react';
import { ArrowRight, ArrowLeft, Dumbbell, Bike, Footprints, Waves, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { transitionClasses } from '@/lib/animations';

interface ExerciseInfoStepProps {
  data: {
    exerciseFrequency: string;
    activityPreferences: string[];
  };
  onUpdate: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const activities = [
  { id: 'gym', label: 'Academia', icon: Dumbbell },
  { id: 'running', label: 'Corrida', icon: Footprints },
  { id: 'cycling', label: 'Ciclismo', icon: Bike },
  { id: 'swimming', label: 'Natação', icon: Waves },
  { id: 'dance', label: 'Dança', icon: Music },
];

export function ExerciseInfoStep({ data, onUpdate, onNext, onBack }: ExerciseInfoStepProps) {
  const [frequency, setFrequency] = useState(data.exerciseFrequency);
  const [preferences, setPreferences] = useState<string[]>(data.activityPreferences);
  const [showError, setShowError] = useState(false);

  const handleNext = () => {
    if (!frequency || preferences.length === 0) {
      setShowError(true);
      return;
    }
    
    onUpdate({ exerciseFrequency: frequency, activityPreferences: preferences });
    onNext();
  };

  const togglePreference = (activityId: string) => {
    setPreferences(prev =>
      prev.includes(activityId)
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
    setShowError(false);
  };

  const handleFrequencyChange = (value: string) => {
    setFrequency(value);
    setShowError(false);
  };

  const isValid = frequency && preferences.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className={`max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-10 space-y-8 ${transitionClasses.card}`}>
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Passo 1 de 6</span>
            <span>17%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className={`bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full ${transitionClasses.progress}`} style={{ width: '17%' }} />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Seus Hábitos de Exercício
            </h2>
            <p className="text-gray-600">
              Vamos entender sua rotina atual para criar o plano perfeito
            </p>
          </div>

          {/* Frequência */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold text-gray-900">
              Com que frequência você se exercita?
            </Label>
            <RadioGroup value={frequency} onValueChange={handleFrequencyChange}>
              <div className="space-y-3">
                {[
                  { value: 'never', label: 'Nunca ou raramente' },
                  { value: '1-2', label: '1-2 vezes por semana' },
                  { value: '3-4', label: '3-4 vezes por semana' },
                  { value: '5+', label: '5 ou mais vezes por semana' },
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer ${transitionClasses.button} ${
                      frequency === option.value
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                    onClick={() => handleFrequencyChange(option.value)}
                  >
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="cursor-pointer flex-1">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
            {showError && !frequency && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <span>⚠️</span>
                Por favor, selecione uma frequência
              </p>
            )}
          </div>

          {/* Preferências */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold text-gray-900">
              Quais atividades você gosta ou gostaria de fazer?
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {activities.map((activity) => {
                const Icon = activity.icon;
                const isSelected = preferences.includes(activity.id);
                
                return (
                  <div
                    key={activity.id}
                    onClick={() => togglePreference(activity.id)}
                    className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 cursor-pointer ${transitionClasses.button} ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <Checkbox
                      checked={isSelected}
                      className="mb-3"
                    />
                    <Icon className={`w-8 h-8 mb-2 ${isSelected ? 'text-emerald-600' : 'text-gray-600'}`} />
                    <span className={`text-sm font-medium ${isSelected ? 'text-emerald-900' : 'text-gray-700'}`}>
                      {activity.label}
                    </span>
                  </div>
                );
              })}
            </div>
            {showError && preferences.length === 0 && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <span>⚠️</span>
                Por favor, selecione pelo menos uma atividade
              </p>
            )}
          </div>

          {/* Dica motivacional */}
          {isValid && (
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200">
              <p className="text-sm text-emerald-800">
                💡 <strong>Ótima escolha!</strong> Vamos criar um plano personalizado baseado nas suas preferências.
              </p>
            </div>
          )}
        </div>

        {/* Navegação */}
        <div className="flex gap-4">
          <Button
            onClick={onBack}
            variant="outline"
            size="lg"
            className={`flex-1 ${transitionClasses.button}`}
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Voltar
          </Button>
          <Button
            onClick={handleNext}
            disabled={!isValid}
            size="lg"
            className={`flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 ${transitionClasses.button}`}
          >
            Continuar
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
