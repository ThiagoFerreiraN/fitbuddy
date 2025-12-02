"use client";

import { ArrowRight, Heart, Activity, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomeStepProps {
  onNext: () => void;
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-700">
        {/* Logo/Ícone */}
        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-6 rounded-3xl shadow-2xl">
            <Heart className="w-16 h-16 text-white" />
          </div>
        </div>

        {/* Título com nome Fitbuddy */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent leading-tight">
            Fitbuddy
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            Transforme Sua Saúde
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-xl mx-auto">
            Descubra o caminho personalizado para alcançar seus objetivos de bem-estar
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <Activity className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Plano Personalizado</h3>
            <p className="text-sm text-gray-600">Exercícios adaptados ao seu estilo de vida</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <Target className="w-10 h-10 text-teal-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Resultados Reais</h3>
            <p className="text-sm text-gray-600">Alcance suas metas de forma sustentável</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <Heart className="w-10 h-10 text-rose-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Saúde Integral</h3>
            <p className="text-sm text-gray-600">Corpo e mente em equilíbrio</p>
          </div>
        </div>

        {/* CTA */}
        <div className="space-y-4">
          <Button
            onClick={onNext}
            size="lg"
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            Começar Minha Jornada
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <p className="text-sm text-gray-500">
            Leva apenas 3 minutos • 100% gratuito
          </p>
        </div>
      </div>
    </div>
  );
}
