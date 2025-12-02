"use client";

import { useState } from 'react';
import { ArrowRight, ArrowLeft, Mail, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { validationRules } from '@/lib/validation';
import { formatFullName } from '@/lib/utils-funnel';
import { transitionClasses } from '@/lib/animations';

interface ContactStepProps {
  data: {
    name: string;
    email: string;
  };
  onUpdate: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export function ContactStep({ data, onUpdate, onNext, onBack }: ContactStepProps) {
  const [name, setName] = useState(data.name);
  const [email, setEmail] = useState(data.email);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [touched, setTouched] = useState<{ name: boolean; email: boolean }>({
    name: false,
    email: false,
  });

  const validateField = (field: 'name' | 'email', value: string) => {
    const validation = validationRules[field](value);
    setErrors(prev => ({
      ...prev,
      [field]: validation.isValid ? undefined : validation.error,
    }));
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (touched.name) {
      validateField('name', value);
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (touched.email) {
      validateField('email', value);
    }
  };

  const handleNameBlur = () => {
    setTouched(prev => ({ ...prev, name: true }));
    validateField('name', name);
  };

  const handleEmailBlur = () => {
    setTouched(prev => ({ ...prev, email: true }));
    validateField('email', email);
  };

  const handleNext = () => {
    // Validar todos os campos
    const nameValidation = validationRules.name(name);
    const emailValidation = validationRules.email(email);

    if (!nameValidation.isValid || !emailValidation.isValid) {
      setErrors({
        name: nameValidation.error,
        email: emailValidation.error,
      });
      setTouched({ name: true, email: true });
      return;
    }

    // Formatar nome antes de salvar
    const formattedName = formatFullName(name);
    onUpdate({ name: formattedName, email: email.toLowerCase().trim() });
    onNext();
  };

  const isValid = 
    validationRules.name(name).isValid && 
    validationRules.email(email).isValid;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className={`max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-10 space-y-8 ${transitionClasses.card}`}>
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Passo 4 de 6</span>
            <span>67%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className={`bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full ${transitionClasses.progress}`} style={{ width: '67%' }} />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Quase Lá!
            </h2>
            <p className="text-gray-600">
              Precisamos de suas informações para enviar seu plano personalizado
            </p>
          </div>

          {/* Nome */}
          <div className="space-y-3">
            <Label htmlFor="name" className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <UserIcon className="w-5 h-5" />
              Nome Completo
            </Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              onBlur={handleNameBlur}
              placeholder="Digite seu nome completo"
              className={`text-lg p-6 rounded-xl border-2 ${transitionClasses.input} ${
                errors.name && touched.name ? 'border-red-500' : ''
              }`}
            />
            {errors.name && touched.name && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <span>⚠️</span>
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-3">
            <Label htmlFor="email" className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Mail className="w-5 h-5" />
              E-mail
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
              onBlur={handleEmailBlur}
              placeholder="seu@email.com"
              className={`text-lg p-6 rounded-xl border-2 ${transitionClasses.input} ${
                errors.email && touched.email ? 'border-red-500' : ''
              }`}
            />
            {errors.email && touched.email && (
              <p className="text-sm text-red-500 flex items-center gap-1">
                <span>⚠️</span>
                {errors.email}
              </p>
            )}
          </div>

          {/* Benefícios */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border-2 border-emerald-200">
            <h3 className="font-semibold text-emerald-900 mb-3">
              O que você receberá:
            </h3>
            <ul className="space-y-2 text-sm text-emerald-800">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5">✓</span>
                <span>Plano de exercícios personalizado baseado em suas respostas</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5">✓</span>
                <span>Guia nutricional adaptado aos seus objetivos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5">✓</span>
                <span>Dicas exclusivas para manter a motivação</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5">✓</span>
                <span>Acesso prioritário a ofertas especiais</span>
              </li>
            </ul>
          </div>

          {/* Privacidade */}
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <span>🔒</span>
            <span>Seus dados estão seguros. Não compartilhamos suas informações com terceiros.</span>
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
