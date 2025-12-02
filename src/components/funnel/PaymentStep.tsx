"use client";

import { useState } from 'react';
import { ArrowLeft, Lock, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { transitionClasses } from '@/lib/animations';

interface PaymentStepProps {
  data: {
    name: string;
    email: string;
  };
  onUpdate: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PaymentStep({ data, onUpdate, onNext, onBack }: PaymentStepProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Redirecionar para o checkout Keoto
    window.location.href = 'https://checkout.keoto.com/6c053e66-e21f-465e-a1f2-456280014437';
    
    // Após o pagamento, o usuário será redirecionado de volta ou algo similar
    // Por enquanto, simulamos o próximo passo
    onUpdate({ 
      paymentCompleted: true,
      paymentMethod: 'keoto_checkout' 
    });
    setIsProcessing(false);
    onNext();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className={`max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-10 space-y-8 ${transitionClasses.card}`}>
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Passo 6 de 6</span>
            <span>100%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className={`bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full ${transitionClasses.progress}`} style={{ width: '100%' }} />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Finalize Sua Inscrição
            </h2>
            <p className="text-gray-600">
              Garanta acesso ao seu plano personalizado
            </p>
          </div>

          {/* Plano */}
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6 rounded-2xl text-white">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-1">Plano Mensal</h3>
                <p className="text-emerald-100">Acesso completo ao programa</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold">R$19,99</p>
                <p className="text-emerald-100 text-sm">mensal</p>
              </div>
            </div>
            <div className="space-y-2 pt-4 border-t border-emerald-400">
              {[
                'Plano de exercícios personalizado',
                'Guia nutricional completo',
                'Grupo exclusivo de membros',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-emerald-200" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Checkout */}
          <div className="space-y-4">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold text-gray-900">
                Clique no botão abaixo para prosseguir com o pagamento
              </h3>
              <p className="text-gray-600">
                Você será redirecionado para nossa plataforma de pagamento segura.
              </p>
            </div>
          </div>

          {/* Segurança */}
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <Lock className="w-4 h-4" />
            <span>Pagamento 100% seguro e criptografado</span>
          </div>
        </div>

        {/* Navegação */}
        <div className="flex gap-4">
          <Button
            onClick={onBack}
            variant="outline"
            size="lg"
            className={`flex-1 ${transitionClasses.button}`}
            disabled={isProcessing}
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Voltar
          </Button>
          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            size="lg"
            className={`flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 ${transitionClasses.button}`}
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Redirecionando...
              </>
            ) : (
              <>
                Ir para Pagamento
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}