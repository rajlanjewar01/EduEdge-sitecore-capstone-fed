import { JSX, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const StrokeIcon = (props: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  />
);

const SolidIcon = (props: IconProps): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props} />
);

export const SearchIcon = (props: IconProps): JSX.Element => (
  <StrokeIcon {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </StrokeIcon>
);

export const MenuIcon = (props: IconProps): JSX.Element => (
  <StrokeIcon {...props}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </StrokeIcon>
);

export const CloseIcon = (props: IconProps): JSX.Element => (
  <StrokeIcon {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </StrokeIcon>
);

export const HeartIcon = ({ filled, ...props }: IconProps & { filled?: boolean }): JSX.Element => (
  <StrokeIcon fill={filled ? 'currentColor' : 'none'} {...props}>
    <path d="M12 20.5 4.2 12.7a5 5 0 0 1 7.1-7.1l.7.7.7-.7a5 5 0 0 1 7.1 7.1z" />
  </StrokeIcon>
);

export const StarIcon = (props: IconProps): JSX.Element => (
  <SolidIcon {...props}>
    <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2l-5-4.9 6.9-1z" />
  </SolidIcon>
);

export const FacebookIcon = (props: IconProps): JSX.Element => (
  <SolidIcon {...props}>
    <path d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 12 2z" />
  </SolidIcon>
);

export const TwitterIcon = (props: IconProps): JSX.Element => (
  <SolidIcon {...props}>
    <path d="M22 5.9a8 8 0 0 1-2.4.7 4.1 4.1 0 0 0 1.8-2.3 8 8 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5 4.1 4.1 0 0 0 3.3 4 4 4 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.3a11.6 11.6 0 0 0 17.9-10.3A8.3 8.3 0 0 0 22 5.9z" />
  </SolidIcon>
);

export const InstagramIcon = (props: IconProps): JSX.Element => (
  <StrokeIcon {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17 7h.01" />
  </StrokeIcon>
);

export const LinkedInIcon = (props: IconProps): JSX.Element => (
  <SolidIcon {...props}>
    <path
      fillRule="evenodd"
      d="M4 2.5h16A1.5 1.5 0 0 1 21.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5zM5.5 9.8v8.7h2.8V9.8zM6.9 5.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM10.2 9.8v8.7H13v-4.6c0-1.2.6-1.9 1.6-1.9s1.4.7 1.4 1.9v4.6h2.8v-5.2c0-2.5-1.3-3.7-3.1-3.7-1.3 0-2.2.7-2.7 1.5V9.8z"
    />
  </SolidIcon>
);
