"use client";

import { useState } from "react";

/**
 * Slot de asset com fallback rotulado: se `src` não existir, o ::before do
 * .asset (definido em globals.css) mostra o caminho esperado com borda tracejada.
 */
export default function Asset({
  src,
  alt = "",
  label,
  className = "",
  imgClassName,
  children,
  ...rest
}) {
  const [failed, setFailed] = useState(false);
  const classes = ["asset", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-label={label ?? src} {...rest}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          className={imgClassName}
          onError={() => setFailed(true)}
        />
      )}
      {children}
    </div>
  );
}
