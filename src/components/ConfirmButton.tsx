import React, { useState, useEffect, forwardRef } from 'react';
import { Button, type ButtonProps } from './Button';

export interface ConfirmButtonProps extends Omit<ButtonProps, 'onClick'> {
  onConfirm: () => void;
  confirmText?: string;
  timeout?: number;
}

export const ConfirmButton = forwardRef<HTMLButtonElement, ConfirmButtonProps>(
  ({ children, onConfirm, confirmText = "Confirm?", timeout = 3000, ...props }, ref) => {
    const [isConfirming, setIsConfirming] = useState(false);

    useEffect(() => {
      let timer: ReturnType<typeof setTimeout>;
      if (isConfirming) {
        timer = setTimeout(() => setIsConfirming(false), timeout);
      }
      return () => {
        if (timer) clearTimeout(timer);
      };
    }, [isConfirming, timeout]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      // Prevent default behavior (like form submission) on the first click
      if (!isConfirming) {
        e.preventDefault();
        e.stopPropagation();
        setIsConfirming(true);
        return;
      }

      // On second click, execute the action
      onConfirm();
      setIsConfirming(false);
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
