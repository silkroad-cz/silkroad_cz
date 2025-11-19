
export const formatPrice = (price: string | number): string => {
  const cleanPrice = String(price).replace(/\s/g, '');
  return cleanPrice.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};
