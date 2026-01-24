import React, { useState, useEffect, useRef } from 'react';
import { Button } from './Button';

interface ConfirmButtonProps extends Omit<React.ComponentProps<typeof Button>, 'onClick'> {
  onConfirm: () => void;
  confirmText?: string;
  timeout?: number;
}

export const ConfirmButton = React.forwardRef<HTMLButtonElement, ConfirmButtonProps>(
  ({ onConfirm, children, confirmText = 'Click to confirm', timeout = 3000, ...props }, ref) => {
    const [isConfirming, setIsConfirming] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
      };
    }, []);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();

      if (isConfirming) {
        setIsConfirming(false);
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
        onConfirm();
      } else {
        setIsConfirming(true);
        timerRef.current = setTimeout(() => {
          setIsConfirming(false);
        }, timeout);
      }
    };

    return (
      <Button
        ref={ref}
        onClick={handleClick}
        {...props}
      >
        {isConfirming ? confirmText : children}
      </Button>
    );
  }
);

ConfirmButton.displayName = 'ConfirmButton';
