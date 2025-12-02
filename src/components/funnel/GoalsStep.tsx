"use client";

import { useState } from 'react';
import { ArrowRight, ArrowLeft, Target, Pizza, Zap, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { transitionClasses } from '@/lib/animations';

interface GoalsStepProps {
  data: {
    urgency: string;
    foodCravings: string[];
    exerciseMotivation: string;
    reasonsToStart: string[];
  };
  onUpdate: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
}

const cravings = [
  'Doces',
  'Salgados',
  'Fast Food',
  'Refrigerantes',
  'Massas',
  'Frituras',
];

const reasons = [
  'Melhorar saúde',
  'Aumentar energia',
  'Ganhar confiança',
  'Reduzir estresse',
  'Melhorar aparência',
  'Prevenir doenças',
];

export function GoalsStep({ data, onUpdate, onNext, onBack }: GoalsStepProps) {
  const [urgency, setUrgency] = useState(data.urgency);
  const [foodCravings, setFoodCravings] = useState<string[]>(data.foodCravings);
  const [motivation, setMotivation] = useState(data.exerciseMotivation);
  const [reasonsToStart, setReasonsToStart] = useState<string[]>(data.reasonsToStart);

  const handleNext = () => {
    onUpdate({
      urgency,
      foodCravings,
      exerciseMotivation: motivation,
      reasonsToStart,
    });
    onNext();
  };

  const toggleCraving = (craving: string) => {
    setFoodCravings(prev =>
      prev.includes(craving)
        ? prev.filter(c => c !== craving)
        : [...prev, craving]
    );
  };

  const toggleReason = (reason: string) => {
    setReasonsToStart(prev =>
      prev.includes(reason)
        ? prev.filter(r => r !== reason)
        : [...prev, reason]
    );
  };

  const isValid = urgency && foodCravings.length > 0 && motivation && reasonsToStart.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className={`max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-10 space-y-8 ${transitionClasses.card}`}>
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Passo 3 de 6</span>
            <span>50%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className={`bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full ${transitionClasses.progress}`} style={{ width: '50%' }} />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Seus Objetivos
            </h2>
            <p className="text-gray-600">
              Vamos entender suas motivações e desafios
            </p>
          </div>

          {/* Urgência */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Target className="w-5 h-5" />
              Qual a urgência para alcançar seus objetivos?
            </Label>
            <RadioGroup value={urgency} onValueChange={setUrgency}>
              <div className="space-y-3">
                {[
                  { value: 'low', label: 'Sem pressa - Quero fazer no meu ritmo' },
                  { value: 'medium', label: 'Moderada - Gostaria de ver resultados em alguns meses' },
                  { value: 'high', label: 'Alta - Preciso de resultados rápidos' },
                  { value: 'urgent', label: 'Urgente - Tenho um evento importante em breve' },
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer ${transitionClasses.button} ${
                      urgency === option.value
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                    onClick={() => setUrgency(option.value)}
                  >
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="cursor-pointer flex-1">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          {/* Desejos Alimentares */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Pizza className="w-5 h-5" />
              Quais são seus maiores desejos alimentares?
            </Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {cravings.map((craving) => {
                const isSelected = foodCravings.includes(craving);
                
                return (
                  <div
                    key={craving}
                    onClick={() => toggleCraving(craving)}
                    className={`flex items-center space-x-2 p-3 rounded-xl border-2 cursor-pointer ${transitionClasses.button} ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <Checkbox checked={isSelected} />
                    <span className={`text-sm font-medium ${isSelected ? 'text-emerald-900' : 'text-gray-700'}`}>
                      {craving}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Motivação */}
          <div className="space-y-3">
            <Label htmlFor="motivation" className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Zap className="w-5 h-5" />
              O que mais te motiva a se exercitar?
            </Label>
            <Textarea
              id="motivation"
              value={motivation}
              onChange={(e) => setMotivation(e.target.value)}
              placeholder="Compartilhe sua maior motivação..."
              className={`min-h-[100px] text-base p-4 rounded-xl border-2 ${transitionClasses.input}`}
            />
          </div>

          {/* Razões para Começar */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Por que você quer começar agora?
            </Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {reasons.map((reason) => {
                const isSelected = reasonsToStart.includes(reason);
                
                return (
                  <div
                    key={reason}
                    onClick={() => toggleReason(reason)}
                    className={`flex items-center space-x-2 p-3 rounded-xl border-2 cursor-pointer ${transitionClasses.button} ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                  >
                    <Checkbox checked={isSelected} />
                    <span className={`text-sm font-medium ${isSelected ? 'text-emerald-900' : 'text-gray-700'}`}>
                      {reason}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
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
