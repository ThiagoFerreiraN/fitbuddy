"use client";

import { useState } from 'react';
import { ArrowRight, ArrowLeft, Star, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { transitionClasses } from '@/lib/animations';

interface FeedbackStepProps {
  data: {
    rating: number;
    feedbackComments: string;
  };
  onUpdate: (data: any) => void;
  onNext: () => void;
  onBack: () => void;
}

export function FeedbackStep({ data, onUpdate, onNext, onBack }: FeedbackStepProps) {
  const [rating, setRating] = useState(data.rating);
  const [comments, setComments] = useState(data.feedbackComments);
  const [hoveredStar, setHoveredStar] = useState(0);

  const handleNext = () => {
    onUpdate({ rating, feedbackComments: comments });
    onNext();
  };

  const isValid = rating > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-4">
      <div className={`max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-10 space-y-8 ${transitionClasses.card}`}>
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Passo 5 de 6</span>
            <span>83%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className={`bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full ${transitionClasses.progress}`} style={{ width: '83%' }} />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Sua Opinião é Importante
            </h2>
            <p className="text-gray-600">
              Como foi sua experiência até aqui?
            </p>
          </div>

          {/* Rating */}
          <div className="space-y-4">
            <Label className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Star className="w-5 h-5" />
              Avalie sua experiência
            </Label>
            <div className="flex justify-center gap-2 py-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className={`transition-all duration-200 hover:scale-110 ${transitionClasses.button}`}
                >
                  <Star
                    className={`w-12 h-12 md:w-16 md:h-16 transition-colors ${
                      star <= (hoveredStar || rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-center text-gray-600 font-medium">
                {rating === 5 && '🎉 Excelente! Obrigado!'}
                {rating === 4 && '😊 Muito bom!'}
                {rating === 3 && '👍 Bom!'}
                {rating === 2 && '😐 Pode melhorar'}
                {rating === 1 && '😔 Sentimos muito'}
              </p>
            )}
          </div>

          {/* Comentários */}
          <div className="space-y-3">
            <Label htmlFor="comments" className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Comentários (opcional)
            </Label>
            <Textarea
              id="comments"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Compartilhe sua experiência ou sugestões..."
              className={`min-h-[120px] text-base p-4 rounded-xl border-2 ${transitionClasses.input}`}
            />
          </div>

          {/* Agradecimento */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-2xl border-2 border-emerald-200">
            <p className="text-emerald-900 text-center">
              💚 Seu feedback nos ajuda a melhorar continuamente e oferecer a melhor experiência possível!
            </p>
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
