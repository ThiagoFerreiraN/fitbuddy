// Validações robustas para o funil de vendas

export const validationRules = {
  // Validação de e-mail
  email: (email: string): { isValid: boolean; error?: string } => {
    if (!email || email.trim().length === 0) {
      return { isValid: false, error: 'E-mail é obrigatório' };
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { isValid: false, error: 'E-mail inválido' };
    }
    
    return { isValid: true };
  },

  // Validação de nome
  name: (name: string): { isValid: boolean; error?: string } => {
    if (!name || name.trim().length === 0) {
      return { isValid: false, error: 'Nome é obrigatório' };
    }
    
    if (name.trim().length < 2) {
      return { isValid: false, error: 'Nome deve ter pelo menos 2 caracteres' };
    }
    
    if (name.trim().length > 100) {
      return { isValid: false, error: 'Nome muito longo' };
    }
    
    return { isValid: true };
  },

  // Validação de peso
  weight: (weight: string): { isValid: boolean; error?: string } => {
    if (!weight || weight.trim().length === 0) {
      return { isValid: false, error: 'Peso é obrigatório' };
    }
    
    const weightNum = parseFloat(weight);
    if (isNaN(weightNum)) {
      return { isValid: false, error: 'Peso deve ser um número válido' };
    }
    
    if (weightNum < 30 || weightNum > 300) {
      return { isValid: false, error: 'Peso deve estar entre 30kg e 300kg' };
    }
    
    return { isValid: true };
  },

  // Validação de data de nascimento
  birthDate: (date: string): { isValid: boolean; error?: string } => {
    if (!date || date.trim().length === 0) {
      return { isValid: false, error: 'Data de nascimento é obrigatória' };
    }
    
    const birthDate = new Date(date);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    
    if (age < 13) {
      return { isValid: false, error: 'Você deve ter pelo menos 13 anos' };
    }
    
    if (age > 120) {
      return { isValid: false, error: 'Data de nascimento inválida' };
    }
    
    return { isValid: true };
  },

  // Validação de cartão de crédito
  cardNumber: (cardNumber: string): { isValid: boolean; error?: string } => {
    const cleaned = cardNumber.replace(/\s/g, '');
    
    if (cleaned.length !== 16) {
      return { isValid: false, error: 'Número do cartão deve ter 16 dígitos' };
    }
    
    if (!/^\d+$/.test(cleaned)) {
      return { isValid: false, error: 'Número do cartão inválido' };
    }
    
    // Algoritmo de Luhn para validação de cartão
    let sum = 0;
    let isEven = false;
    
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned[i]);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    if (sum % 10 !== 0) {
      return { isValid: false, error: 'Número do cartão inválido' };
    }
    
    return { isValid: true };
  },

  // Validação de CVV
  cvv: (cvv: string): { isValid: boolean; error?: string } => {
    if (cvv.length !== 3 && cvv.length !== 4) {
      return { isValid: false, error: 'CVV deve ter 3 ou 4 dígitos' };
    }
    
    if (!/^\d+$/.test(cvv)) {
      return { isValid: false, error: 'CVV inválido' };
    }
    
    return { isValid: true };
  },

  // Validação de data de validade do cartão
  expiryDate: (expiryDate: string): { isValid: boolean; error?: string } => {
    if (expiryDate.length !== 5) {
      return { isValid: false, error: 'Data de validade inválida (MM/AA)' };
    }
    
    const [month, year] = expiryDate.split('/');
    const monthNum = parseInt(month);
    const yearNum = parseInt('20' + year);
    
    if (monthNum < 1 || monthNum > 12) {
      return { isValid: false, error: 'Mês inválido' };
    }
    
    const today = new Date();
    const expiryDateObj = new Date(yearNum, monthNum - 1);
    
    if (expiryDateObj < today) {
      return { isValid: false, error: 'Cartão expirado' };
    }
    
    return { isValid: true };
  },
};

// Validação completa do formulário
export const validateFormData = (data: any): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};
  
  // Validar nome
  const nameValidation = validationRules.name(data.name);
  if (!nameValidation.isValid) {
    errors.name = nameValidation.error!;
  }
  
  // Validar e-mail
  const emailValidation = validationRules.email(data.email);
  if (!emailValidation.isValid) {
    errors.email = emailValidation.error!;
  }
  
  // Validar peso atual
  const currentWeightValidation = validationRules.weight(data.currentWeight);
  if (!currentWeightValidation.isValid) {
    errors.currentWeight = currentWeightValidation.error!;
  }
  
  // Validar peso desejado
  const desiredWeightValidation = validationRules.weight(data.desiredWeight);
  if (!desiredWeightValidation.isValid) {
    errors.desiredWeight = desiredWeightValidation.error!;
  }
  
  // Validar data de nascimento
  const birthDateValidation = validationRules.birthDate(data.birthDate);
  if (!birthDateValidation.isValid) {
    errors.birthDate = birthDateValidation.error!;
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
