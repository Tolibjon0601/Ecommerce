import clsx from 'clsx';

export const cn = (...values: Array<string | false | null | undefined>) => clsx(values);

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

export const formatPrice = (value: number) => priceFormatter.format(value);

export const getDiscountedPrice = (price: number, discountPercentage: number) =>
  price * (1 - discountPercentage / 100);

export const formatCategoryName = (slug: string) =>
  slug
    .split('-')
    .map((chunk) => chunk.charAt(0).toUpperCase() + chunk.slice(1))
    .join(' ');

export const formatRating = (rating: number) => rating.toFixed(1);
