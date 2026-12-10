import { Fragment } from 'react';
import Icon from './Icon';
import SmartLink from './SmartLink';

export function Eyebrow({ children, className = '' }) {
  return <p className={className ? `eyebrow ${className}` : 'eyebrow'}>{children}</p>;
}

export function SplitLines({ text, tag: Tag = 'h2', className = 'title', id }) {
  const lines = String(text).split(/\n|<br\s*\/?>/i);
  return (
    <Tag className={className} id={id} data-lines>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

export function TitleWords({ text, className = 'title' }) {
  const words = String(text).trim().split(/\s+/);
  return (
    <h2 className={className} data-title-words>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          <span className="title__word">
            <span>{word}</span>
          </span>
        </Fragment>
      ))}
    </h2>
  );
}

export function SplitWords({ text, className = 'intro__big' }) {
  const words = String(text).split(' ');
  return (
    <p className={className} data-words>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 ? ' ' : null}
          <span>{word}</span>
        </Fragment>
      ))}
    </p>
  );
}

export function Pill({ label, href, variant = 'dark', icon = 'wa', className = '' }) {
  return (
    <SmartLink className={`pill pill--${variant}${className ? ` ${className}` : ''}`} to={href}>
      <span className="pill__dot">
        <Icon name={icon} />
      </span>
      <span>{label}</span>
    </SmartLink>
  );
}
