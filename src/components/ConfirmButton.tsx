import React, { useState, useEffect, useRef } from 'react';
import { Button, type ButtonProps } from './Button';

export interface ConfirmButtonProps extends Omit<ButtonProps, 'onClick'> {
  onConfirm: () => void;
  confirmText?: string;
  timeout?: number;
}

export function ConfirmButton({
  children,
  onConfirm,
  confirmText = 'Confirm?',
  timeout = 3000,
  ...props
}: ConfirmButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const timerRef = useRef<number | null>(null);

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
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    } else {
      setIsConfirming(true);
      timerRef.current = window.setTimeout(() => {
        setIsConfirming(false);
        timerRef.current = null;
      }, timeout);
    }
  };

  return (
    <Button
      onClick={handleClick}
      aria-pressed={isConfirming}
      {...props}
    >
      {isConfirming ? confirmText : children}
    </Button>
  );
}
