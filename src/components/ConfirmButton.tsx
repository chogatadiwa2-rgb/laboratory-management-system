import React, { useState, useEffect } from 'react';
import { Button } from './Button';

type BaseButtonProps = React.ComponentProps<typeof Button>;

interface ConfirmButtonProps extends Omit<BaseButtonProps, 'onClick'> {
  onConfirm: () => void;
  confirmText?: string;
  timeout?: number;
}

export const ConfirmButton = React.forwardRef<HTMLButtonElement, ConfirmButtonProps>(
  ({ children, onConfirm, confirmText = 'Click to confirm', timeout = 3000, ...props }, ref) => {
    const [confirming, setConfirming] = useState(false);

    useEffect(() => {
      let timer: ReturnType<typeof setTimeout>;
      if (confirming) {
        timer = setTimeout(() => {
          setConfirming(false);
        }, timeout);
      }
      return () => clearTimeout(timer);
    }, [confirming, timeout]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();

      if (confirming) {
        onConfirm();
        setConfirming(false);
      } else {
        setConfirming(true);
      }
    };

    return (
      <Button
        ref={ref}
        onClick={handleClick}
        {...props}
        aria-pressed={confirming}
      >
        {confirming ? confirmText : children}
      </Button>
    );
  }
);

ConfirmButton.displayName = 'ConfirmButton';
