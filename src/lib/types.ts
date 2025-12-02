// Tipos para o funil de vendas de saúde e bem-estar

export interface UserFormData {
  // Informações de exercícios
  exerciseFrequency: string;
  activityPreferences: string[];
  
  // Informações pessoais
  gender: string;
  birthDate: string;
  currentWeight: string;
  desiredWeight: string;
  
  // Objetivos e motivação
  urgency: string;
  foodCravings: string[];
  exerciseMotivation: string;
  reasonsToStart: string[];
  
  // Contato
  name: string;
  email: string;
  
  // Feedback
  rating: number;
  feedbackComments: string;
  
  // Pagamento
  paymentCompleted: boolean;
  paymentMethod?: string;
}

export type FunnelStep = 
  | 'welcome'
  | 'exercise-info'
  | 'personal-info'
  | 'goals'
  | 'contact'
  | 'feedback'
  | 'payment'
  | 'success';
