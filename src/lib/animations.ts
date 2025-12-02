// Animações suaves para transições entre etapas

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3, ease: 'easeInOut' }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.2 }
};

export const slideInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
  transition: { duration: 0.3, ease: 'easeInOut' }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
  transition: { duration: 0.2 }
};

// Classes CSS para animações
export const animationClasses = {
  fadeInUp: 'animate-[fadeInUp_0.3s_ease-in-out]',
  fadeIn: 'animate-[fadeIn_0.2s_ease-in-out]',
  slideInRight: 'animate-[slideInRight_0.3s_ease-in-out]',
  scaleIn: 'animate-[scaleIn_0.2s_ease-in-out]',
  pulse: 'animate-pulse',
  bounce: 'animate-bounce',
  spin: 'animate-spin',
};

// Transições suaves para botões e cards
export const transitionClasses = {
  button: 'transition-all duration-300 ease-in-out hover:scale-105 active:scale-95',
  card: 'transition-all duration-300 ease-in-out hover:shadow-2xl',
  input: 'transition-all duration-200 ease-in-out focus:ring-2 focus:ring-emerald-500',
  progress: 'transition-all duration-500 ease-in-out',
};
