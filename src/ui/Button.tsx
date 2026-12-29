import { ButtonHTMLAttributes, JSX } from 'react';

const VARIANTS = {
  primary: 'border-brand-500 bg-brand-500 text-white hover:border-brand-600 hover:bg-brand-600',
  outline: 'border-line bg-white text-ink hover:border-brand-500 hover:text-brand-600',
  inverse: 'border-white/80 text-white hover:bg-white hover:text-navy-900',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
};

type ButtonStyle = { variant?: keyof typeof VARIANTS; size?: keyof typeof SIZES };

export const buttonStyles = ({ variant = 'primary', size = 'md' }: ButtonStyle = {}): string =>
  `inline-flex items-center justify-center rounded-md border font-semibold whitespace-nowrap transition-colors ${VARIANTS[variant]} ${SIZES[size]}`;

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & ButtonStyle;

const Button = ({ variant, size, type = 'button', ...props }: ButtonProps): JSX.Element => (
  <button type={type} className={buttonStyles({ variant, size })} {...props} />
);

export default Button;
