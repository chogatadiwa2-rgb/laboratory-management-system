import { useState, useEffect, useRef, type MouseEvent } from 'react';
import { Button, type ButtonProps } from './Button';

interface ConfirmButtonProps extends ButtonProps {
  onConfirm: () => void;
  confirmText?: string;
  timeout?: number;
}

export function ConfirmButton({
  children,
  onConfirm,
  confirmText = "Confirm?",
  timeout = 3000,
  onClick,
  ...props
}: ConfirmButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (onClick) onClick(e);

    if (isConfirming) {
      setIsConfirming(false);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      onConfirm();
    } else {
      setIsConfirming(true);
      timeoutRef.current = setTimeout(() => {
        setIsConfirming(false);
      }, timeout);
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
}
