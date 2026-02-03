import React, { useState, useEffect, useRef } from 'react';
import { Button, type ButtonProps } from './Button';

interface ConfirmButtonProps extends Omit<ButtonProps, 'onClick'> {
  onConfirm: () => void;
  confirmLabel?: React.ReactNode;
  timeout?: number;
}

export const ConfirmButton = React.forwardRef<HTMLButtonElement, ConfirmButtonProps>(
  ({ onConfirm, confirmLabel = 'Confirm?', timeout = 3000, children, onBlur, ...props }, ref) => {
    const [needsConfirmation, setNeedsConfirmation] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, []);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();

      if (needsConfirmation) {
        setNeedsConfirmation(false);
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
        onConfirm();
      } else {
        setNeedsConfirmation(true);
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
          setNeedsConfirmation(false);
          timeoutRef.current = null;
        }, timeout);
      }
    };

    const handleBlur = (e: React.FocusEvent<HTMLButtonElement>) => {
      // If we lose focus, reset confirmation state
      setNeedsConfirmation(false);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (onBlur) {
        onBlur(e);
      }
    };

    return (
      <Button
        ref={ref}
        onClick={handleClick}
        onBlur={handleBlur}
        {...props}
      >
        {needsConfirmation ? confirmLabel : children}
      </Button>
    );
  }
);

ConfirmButton.displayName = 'ConfirmButton';
