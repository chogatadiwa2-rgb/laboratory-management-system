import React, { useState, useEffect, useRef } from 'react';
import { Button, type ButtonProps } from './Button';

interface ConfirmButtonProps extends Omit<ButtonProps, 'onClick'> {
  onConfirm: () => void;
  confirmText?: string;
  timeout?: number;
}

export const ConfirmButton = ({
  children,
  onConfirm,
  confirmText = "Click to confirm",
  timeout = 3000,
  onBlur,
  onKeyDown,
  ...props
}: ConfirmButtonProps) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (isConfirming) {
      onConfirm();
      setIsConfirming(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    } else {
      setIsConfirming(true);
      timerRef.current = setTimeout(() => {
        setIsConfirming(false);
      }, timeout);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLButtonElement>) => {
    // Reset confirmation state when focus leaves the button
    if (isConfirming) {
      setIsConfirming(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    }
    onBlur?.(e);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Escape' && isConfirming) {
      setIsConfirming(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      e.stopPropagation();
    }
    onKeyDown?.(e);
  };

  return (
    <Button
      {...props}
      onClick={handleClick}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      aria-pressed={isConfirming}
      aria-live="polite"
    >
      {isConfirming ? confirmText : children}
    </Button>
  );
};
