export const validateEmail = (email: string): boolean => {
  const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return regex.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 6;
};

export const validatePhone = (phone: string): boolean => {
  return /^(\+84|0)(3|5|7|8|9)\d{8}$/.test(phone);
};

export const validateRequired = (...fields: any[]): boolean => {
  return fields.every(field => field !== undefined && field !== null && field !== '');
};

export const validateString = (value: any, minLength: number = 1, maxLength: number = 255): boolean => {
  if (typeof value !== 'string') return false;
  return value.length >= minLength && value.length <= maxLength;
};

export const validateNumber = (value: any, min: number = 0, max: number = Infinity): boolean => {
  if (typeof value !== 'number') return false;
  return value >= min && value <= max;
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};
