import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

interface BaseProps {
  children: ReactNode;
  className?: string;
  accent?: boolean;
}

type LinkVariant = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: 'a';
  };

type ButtonVariant = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as: 'button';
  };

type ScotchLinkProps = LinkVariant | ButtonVariant;

/**
 * Animated difference-blend masking strip hover link inspired by Propagande Studio.
 */
export function ScotchLink(props: ScotchLinkProps) {
  const { children, className = '', accent = false, ...rest } = props;
  const cls = `scotch-link ${accent ? 'scotch-link--accent' : ''} ${className}`.trim();

  if (props.as === 'button') {
    const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button type={buttonProps.type ?? 'button'} className={cls} {...buttonProps}>
        <span className="scotch-link__label">{children}</span>
        <span className="scotch-link__tape" aria-hidden="true" />
      </button>
    );
  }

  const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
  return (
    <a className={cls} {...anchorProps}>
      <span className="scotch-link__label">{children}</span>
      <span className="scotch-link__tape" aria-hidden="true" />
    </a>
  );
}
