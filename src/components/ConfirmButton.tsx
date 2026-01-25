import React, { useState, useEffect } from 'react';
import { Button, type ButtonProps } from './Button';

interface ConfirmButtonProps extends Omit<ButtonProps, 'onClick'> {
  onConfirm: () => void;
  confirmText?: string;
  timeout?: number;
}

export const ConfirmButton = React.forwardRef<HTMLButtonElement, ConfirmButtonProps>(
  ({
    onConfirm,
    children,
    confirmText = "Click to confirm",
    timeout = 3000,
    ...props
  }, ref) => {
    const [isConfirming, setIsConfirming] = useState(false);

    useEffect(() => {
      if (isConfirming) {
        const timer = setTimeout(() => setIsConfirming(false), timeout);
        return () => clearTimeout(timer);
      }
    }, [isConfirming, timeout]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (isConfirming) {
        onConfirm();
        setIsConfirming(false);
      } else {
        e.preventDefault();
        setIsConfirming(true);
      }
    };

    // Reset on blur to prevent accidental confirmation if user returns later
    const handleBlur = (e: React.FocusEvent<HTMLButtonElement>) => {
       // Only reset if related target is not null (meaning we lost focus to another element)
       // Actually, simple blur is fine.
       if (isConfirming) {
         setIsConfirming(false);
       }
       if (props.onBlur) props.onBlur(e);
    };

    return (
      <Button
        ref={ref}
        {...props}
        onClick={handleClick}
        onBlur={handleBlur}
      >
        {isConfirming ? confirmText : children}
      </Button>
    );
  }
);

ConfirmButton.displayName = 'ConfirmButton';
