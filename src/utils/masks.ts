export const maskSEI = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  let masked = digits;
  if (digits.length > 4) masked = `${digits.slice(0, 4)}.${digits.slice(4)}`;
  if (digits.length > 8) masked = `${masked.slice(0, 9)}/${digits.slice(8)}`;
  if (digits.length > 15) masked = `${masked.slice(0, 17)}-${digits.slice(15)}`;
  return masked;
};

export const maskSQL = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  let masked = digits;
  if (digits.length > 3) masked = `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length > 6) masked = `${masked.slice(0, 7)}.${digits.slice(6)}`;
  if (digits.length > 10) masked = `${masked.slice(0, 12)}-${digits.slice(10)}`;
  return masked;
};
