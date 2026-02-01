import React, { useState, useEffect } from 'react';
import { Button, type ButtonProps } from './Button';

interface ConfirmButtonProps extends ButtonProps {
  onConfirm: () => void;
  confirmText?: string;
  timeoutMs?: number;
}

export const ConfirmButton = ({
  onConfirm,
  confirmText = "Confirm?",
  timeoutMs = 3000,
  children,
  ...props
}: ConfirmButtonProps) => {
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    if (isConfirming) {
      const timer = setTimeout(() => setIsConfirming(false), timeoutMs);
      return () => clearTimeout(timer);
    }
  }, [isConfirming, timeoutMs]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (isConfirming) {
      onConfirm();
      setIsConfirming(false);
    } else {
      setIsConfirming(true);
    }
  };

  return (
    <Button
      {...props}
      onClick={handleClick}
      aria-pressed={isConfirming}
    >
      {isConfirming ? confirmText : children}
    </Button>
  );
};
