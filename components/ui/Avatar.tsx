export interface AvatarProps {
  name: string;
  src?: string;
  className?: string;
}

export function Avatar({ name, src, className = '' }: AvatarProps) {
  if (src) {
    return <img src={src} alt={name} className={className} />;
  }
  return <div className={className}>{name.charAt(0).toUpperCase()}</div>;
}
