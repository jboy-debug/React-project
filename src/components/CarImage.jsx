import { useState } from "react";
export default function CarImage({ src, alt, className = "" }) {
  const [bad, setBad] = useState(false);
  if (bad) return <div className={`img-fallback ${className}`} role="img" aria-label={alt}><span>{alt}</span></div>;
  return <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />;
}
