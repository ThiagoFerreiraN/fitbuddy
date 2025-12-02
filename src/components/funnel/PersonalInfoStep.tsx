"use client";

import { useState } from 'react';
import { ArrowRight, ArrowLeft, User, Calendar, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { validationRules } from '@/lib/validation';
import { formatWeight, calculateWeightDifference, formatWeightDifference } from '@/lib/utils-funnel';
import { transitionClasses } from '@/lib/animations';

interface PersonalInfoStepProps {
  data: {
    gender: string;
    birthDate: string;
    currentWeight: string;
    desiredWeight: string;
  };
  onUpdate: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PersonalInfoStep({ data, onUpdate, onNext, onBack }: PersonalInfoStepProps) {
  const [gender, setGender] = useState(data.gender);
  const [birthDate, setBirthDate] = useState(data.birthDate);
  const [currentWeight, setCurrentWeight] = useState(data.currentWeight);
  const [desiredWeight, setDesiredWeight] = useState(data.desiredWeight);
  const [errors, setErrors] = useState<{
    birthDate?: string;
    currentWeight?: string;
    desiredWeight?: string;
  }>({});
  const [touched, setTouched] = useState({
    birthDate: false,
    currentWeight: false,
    desiredWeight: false,
  });

  const validateField = (field: string, value: string) => {
    let validation;
    
    switch (field) {
      case 'birthDate':
        validation = validationRules.birthDate(value);
        break;
      case 'currentWeight':
      case 'desiredWeight':
        validation = validationRules.weight(value);
        break;
      default:
        return;
    }
    
    setErrors(prev => ({
      ...prev,
      [field]: validation.isValid ? undefined : validation.error,
    }));
  };

  const handleWeightChange = (field: 'currentWeight' | 'desiredWeight', value: string) => {
    const formatted = formatWeight(value);
    
    if (field === 'currentWeight') {
      setCurrentWeight(formatted);
      if (touched.currentWeight) {
        validateField('currentWeight', formatted);
      }
    } else {
      setDesiredWeight(formatted);
      if (touched.desiredWeight) {
        validateField('desiredWeight', formatted);
      }
    }
  };

  const handleBirthDateChange = (value: string) => {
    setBirthDate(value);
    if (touched.birthDate) {
      validateField('birthDate', value);
    }
  };

  const handleBlur = (field: string, value: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field, value);
  };

  const handleNext = () => {
    // Validar todos os campos
    const birthDateValidation = validationRules.birthDate(birthDate);
    const currentWeightValidation = validationRules.weight(currentWeight);
    const desiredWeightValidation = validationRules.weight(desiredWeight);

    if (
      !gender ||
      !birthDateValidation.isValid ||
      !currentWeightValidation.isValid ||
      !desiredWeightValidation.isValid
    ) {
      setErrors({
        birthDate: birthDateValidation.error,
        currentWeight: currentWeightValidation.error,
        desiredWeight: desiredWeightValidation.error,
      });
      setTouched({
        birthDate: true,
        currentWeight: true,
        desiredWeight: true,
      });
      return;
    }

    onUpdate({ gender, birthDate, currentWeight, desiredWeight });
    onNext();
  };

  const isValid = 
    gender &&
    validationRules.birthDate(birthDate).isValid &&
    validationRules.weight(currentWeight).isValid &&
    validationRules.weight(desiredWeight).isValid;

  const weightDifference = currentWeight && desiredWeight 
    ? calculateWeightDifference(currentWeight, desiredWeight)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className={`max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-10 space-y-8 ${transitionClasses.card}`}>
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Passo 2 de 6</span>
            <span>33%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className={`bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full ${transitionClasses.progress}`} style={{ width: '33%' }} />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Informações Pessoais
            </h2>
            <p className="text-gray-600">
              Ajude-nos a personalizar seu plano de saúde
            </p>
          </div>

          {/* Gênero */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <User className="w-5 h-5" />
              Gênero
            </Label>
            <RadioGroup value={gender} onValueChange={setGender}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'male', label: 'Masculino' },
                  { value: 'female', label: 'Feminino' },
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer ${transitionClasses.button} ${
                      gender === option.value
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-300'
                    }`}
                    onClick={() => setGender(option.value)}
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

          {/* Data de Nascimento */}
          <div className="space-y-3">
            <Label htmlFor="birthDate" className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Data de Nascimento
            </Label>
            <Input
              id="birthDate"
              type="date"
              value={birthDate}
              onChange={(e) => handleBirthDateChange(e.target.value)}
              onBlur={() => handleBlur('birthDate', birthDate)}
              className={`text-lg p-6 rounded-xl border-2 ${transitionClasses.input} ${
                errors.birthDate && touched.birthDate ? 'border-red-500' : ''
              }`}
              max={new Date().toISOString().split('T')[0]}
            />
            {errors.birthDate && touched.birthDate && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <span>⚠️</span>
                {errors.birthDate}
              </p>
            )}
          </div>

          {/* Pesos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="currentWeight" className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Peso Atual (kg)
              </Label>
              <Input
                id="currentWeight"
                type="text"
                value={currentWeight}
                onChange={(e) => handleWeightChange('currentWeight', e.target.value)}
                onBlur={() => handleBlur('currentWeight', currentWeight)}
                placeholder="Ex: 75"
                className={`text-lg p-6 rounded-xl border-2 ${transitionClasses.input} ${
                  errors.currentWeight && touched.currentWeight ? 'border-red-500' : ''
                }`}
              />
              {errors.currentWeight && touched.currentWeight && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <span>⚠️</span>
                  {errors.currentWeight}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="desiredWeight" className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Peso Desejado (kg)
              </Label>
              <Input
                id="desiredWeight"
                type="text"
                value={desiredWeight}
                onChange={(e) => handleWeightChange('desiredWeight', e.target.value)}
                onBlur={() => handleBlur('desiredWeight', desiredWeight)}
                placeholder="Ex: 70"
                className={`text-lg p-6 rounded-xl border-2 ${transitionClasses.input} ${
                  errors.desiredWeight && touched.desiredWeight ? 'border-red-500' : ''
                }`}
              />
              {errors.desiredWeight && touched.desiredWeight && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <span>⚠️</span>
                  {errors.desiredWeight}
                </p>
              )}
            </div>
          </div>

          {/* Diferença de peso */}
          {currentWeight && desiredWeight && isValid && (
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl border-2 border-emerald-200">
              <p className="text-emerald-900 font-medium">
                🎯 Meta: {formatWeightDifference(weightDifference)}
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
