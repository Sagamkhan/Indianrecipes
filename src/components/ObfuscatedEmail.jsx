import React, { useEffect, useState } from 'react';

/**
 * Renders an email link only on the client side after hydration so no plaintext
 * email address appears in initial HTML or static source code.
 */
export default function ObfuscatedEmail({
  user = 'hello',
  domain = 'zaayka.in',
  className = 'text-[#C2410C] font-bold underline',
  label,
}) {
  const [address, setAddress] = useState('');

  useEffect(() => {
    setAddress(`${user}@${domain}`);
  }, [user, domain]);

  if (!address) {
    return (
      <span className={className} aria-label="Contact email">
        {label || `${user} [at] ${domain}`}
      </span>
    );
  }

  return (
    <a href={`mailto:${address}`} className={className}>
      {label || address}
    </a>
  );
}
