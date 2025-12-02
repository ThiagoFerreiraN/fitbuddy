// Utilitários para formatação e helpers

// Formatar número de cartão de crédito
export const formatCardNumber = (value: string): string => {
  const cleaned = value.replace(/\s/g, '');
  const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
  return formatted.slice(0, 19); // 16 dígitos + 3 espaços
};

// Formatar data de validade do cartão
export const formatExpiryDate = (value: string): string => {
  const cleaned = value.replace(/\D/g, '');
  if (cleaned.length >= 2) {
    return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4);
  }
  return cleaned;
};

// Formatar CVV
export const formatCVV = (value: string): string => {
  return value.replace(/\D/g, '').slice(0, 4);
};

// Formatar peso (permite apenas números e ponto decimal)
export const formatWeight = (value: string): string => {
  return value.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1');
};

// Formatar data para input
export const formatDateForInput = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Calcular idade a partir da data de nascimento
export const calculateAge = (birthDate: string): number => {
  const birth = new Date(birthDate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
};

// Calcular IMC (Índice de Massa Corporal)
export const calculateBMI = (weight: number, height: number): number => {
  return weight / (height * height);
};

// Classificar IMC
export const classifyBMI = (bmi: number): string => {
  if (bmi < 18.5) return 'Abaixo do peso';
  if (bmi < 25) return 'Peso normal';
  if (bmi < 30) return 'Sobrepeso';
  if (bmi < 35) return 'Obesidade grau I';
  if (bmi < 40) return 'Obesidade grau II';
  return 'Obesidade grau III';
};

// Calcular diferença de peso
export const calculateWeightDifference = (current: string, desired: string): number => {
  const currentWeight = parseFloat(current);
  const desiredWeight = parseFloat(desired);
  return currentWeight - desiredWeight;
};

// Formatar diferença de peso para exibição
export const formatWeightDifference = (difference: number): string => {
  const abs = Math.abs(difference);
  if (difference > 0) {
    return `Perder ${abs.toFixed(1)}kg`;
  } else if (difference < 0) {
    return `Ganhar ${abs.toFixed(1)}kg`;
  }
  return 'Manter peso';
};

// Gerar mensagem motivacional baseada no objetivo
export const getMotivationalMessage = (weightDifference: number): string => {
  if (weightDifference > 20) {
    return 'Uma jornada incrível está começando! Vamos juntos alcançar seu objetivo.';
  } else if (weightDifference > 10) {
    return 'Você está no caminho certo! Com dedicação, vai conseguir.';
  } else if (weightDifference > 5) {
    return 'Falta pouco! Continue focado no seu objetivo.';
  } else if (weightDifference > 0) {
    return 'Quase lá! Mantenha o ritmo e você vai conseguir.';
  } else if (weightDifference < 0) {
    return 'Vamos construir massa muscular e força juntos!';
  }
  return 'Manter o peso também é um grande objetivo. Vamos te ajudar!';
};

// Debounce para inputs
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Sanitizar string (remover caracteres especiais)
export const sanitizeString = (str: string): string => {
  return str.replace(/[^a-zA-Z0-9\s]/g, '');
};

// Capitalizar primeira letra
export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Formatar nome completo
export const formatFullName = (name: string): string => {
  return name
    .trim()
    .split(' ')
    .map(word => capitalize(word))
    .join(' ');
};
