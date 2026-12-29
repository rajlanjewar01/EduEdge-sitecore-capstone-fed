import { JSX } from 'react';
import { useLabel } from 'hooks/useLabel';
import { FacebookIcon, InstagramIcon, LinkedInIcon, TwitterIcon } from './icons';

const SOCIAL_LINKS = [
  { name: 'Facebook', href: 'https://www.facebook.com/', Icon: FacebookIcon },
  { name: 'Twitter', href: 'https://twitter.com/', Icon: TwitterIcon },
  { name: 'Instagram', href: 'https://www.instagram.com/', Icon: InstagramIcon },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', Icon: LinkedInIcon },
];

const SocialLinks = (): JSX.Element => {
  const label = useLabel();

  return (
    <ul aria-label={label('social-links')} className="flex gap-4">
      {SOCIAL_LINKS.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="block text-slate-300 transition-colors hover:text-white"
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
