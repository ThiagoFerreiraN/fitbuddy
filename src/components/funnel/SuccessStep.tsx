"use client";

import { CheckCircle, Mail, Download, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SuccessStepProps {
  data: {
    name: string;
    email: string;
  };
  onReset: () => void;
}

export function SuccessStep({ data, onReset }: SuccessStepProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-700">
        {/* Ícone de Sucesso */}
        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-emerald-400 to-teal-500 p-6 rounded-full shadow-2xl animate-bounce">
            <CheckCircle className="w-20 h-20 text-white" />
          </div>
        </div>

        {/* Mensagem */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            Parabéns, {data.name.split(' ')[0]}! 🎉
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-xl mx-auto">
            Sua jornada de transformação começa agora!
          </p>
        </div>

        {/* Cards de Informação */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <Mail className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Verifique seu E-mail</h3>
            <p className="text-sm text-gray-600">
              Enviamos seu plano personalizado para <strong>{data.email}</strong>
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <Download className="w-10 h-10 text-teal-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Material Exclusivo</h3>
            <p className="text-sm text-gray-600">
              Acesse guias, vídeos e ferramentas na área de membros
            </p>
          </div>
        </div>

        {/* Próximos Passos */}
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 rounded-3xl text-white shadow-2xl">
          <h3 className="text-2xl font-bold mb-4">Próximos Passos</h3>
          <div className="space-y-3 text-left max-w-md mx-auto">
            <div className="flex items-start gap-3">
              <span className="bg-white text-emerald-600 w-6 h-6 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">1</span>
              <p className="text-emerald-50">Verifique seu e-mail e acesse o link de boas-vindas</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-white text-emerald-600 w-6 h-6 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">2</span>
              <p className="text-emerald-50">Configure seu perfil</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-white text-emerald-600 w-6 h-6 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">3</span>
              <p className="text-emerald-50">Comece seu primeiro treino hoje mesmo!</p>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="space-y-4">
          <Button
            size="lg"
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            Acessar Área de Membros
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          
          <div>
            <Button
              onClick={onReset}
              variant="ghost"
              className="text-gray-600 hover:text-gray-900"
            >
              Voltar ao início
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}