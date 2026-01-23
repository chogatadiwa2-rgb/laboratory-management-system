import React, { useState, useEffect, useRef } from 'react';
import { Button } from './Button';

type ButtonProps = React.ComponentProps<typeof Button>;

interface ConfirmButtonProps extends ButtonProps {
  onConfirm?: () => void;
  confirmText?: string;
  timeout?: number;
}

export const ConfirmButton = React.forwardRef<HTMLButtonElement, ConfirmButtonProps>(
  ({ onConfirm, onClick, children, confirmText = "Are you sure?", timeout = 3000, ...props }, ref) => {
    const [status, setStatus] = useState<'idle' | 'confirming'>('idle');
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }, []);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (status === 'idle') {
        e.preventDefault();
        e.stopPropagation();
        setStatus('confirming');

        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setStatus('idle');
        }, timeout);
      } else {
        if (timerRef.current) clearTimeout(timerRef.current);
        setStatus('idle');

        if (onConfirm) onConfirm();
        if (onClick) onClick(e);
      }
    };

    const handleBlur = (e: React.FocusEvent<HTMLButtonElement>) => {
      if (status === 'confirming') {
        setStatus('idle');
        if (timerRef.current) clearTimeout(timerRef.current);
      }
      if (props.onBlur) props.onBlur(e);
    };

    return (
      <Button
        ref={ref}
        {...props}
        onClick={handleClick}
        onBlur={handleBlur}
        aria-pressed={status === 'confirming'}
        aria-live="polite"
      >
        {status === 'confirming' ? confirmText : children}
      </Button>
    );
  }
);

ConfirmButton.displayName = 'ConfirmButton';
