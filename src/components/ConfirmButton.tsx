import React, { useState, useEffect } from 'react';
import { Button, type ButtonProps } from './Button';

interface ConfirmButtonProps extends ButtonProps {
  onConfirm: () => void;
  confirmText?: string;
  timeout?: number;
}

export const ConfirmButton = React.forwardRef<HTMLButtonElement, ConfirmButtonProps>(
  ({ children, onConfirm, confirmText = 'Confirm?', timeout = 3000, onClick, ...props }, ref) => {
    const [confirming, setConfirming] = useState(false);

    useEffect(() => {
      if (!confirming) return;
      const timer = setTimeout(() => setConfirming(false), timeout);
      return () => clearTimeout(timer);
    }, [confirming, timeout]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!confirming) {
        e.preventDefault();
        setConfirming(true);
      } else {
        onConfirm();
        setConfirming(false);
      }
      onClick?.(e);
    };

    return (
      <Button ref={ref} onClick={handleClick} aria-pressed={confirming} {...props}>
        {confirming ? confirmText : children}
      </Button>
    );
  }
);
ConfirmButton.displayName = 'ConfirmButton';
