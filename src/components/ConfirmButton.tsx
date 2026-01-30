import { useState, useEffect, useRef } from 'react';
import { Button, type ButtonProps } from './Button';

interface ConfirmButtonProps extends Omit<ButtonProps, 'onClick'> {
  onConfirm: () => void;
  confirmText?: string;
  timeoutMs?: number;
}

export const ConfirmButton = ({
  children,
  onConfirm,
  confirmText = "Are you sure?",
  timeoutMs = 3000,
  ...props
}: ConfirmButtonProps) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isConfirming) {
      onConfirm();
      setIsConfirming(false);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    } else {
      e.preventDefault();
      setIsConfirming(true);
      timeoutRef.current = setTimeout(() => {
        setIsConfirming(false);
      }, timeoutMs);
    }
  };

  const handleBlur = () => {
    setIsConfirming(false);
  };

  return (
    <Button
      {...props}
      onClick={handleClick}
      onBlur={handleBlur}
      aria-live="polite"
      data-state={isConfirming ? 'confirming' : 'idle'}
    >
      {isConfirming ? confirmText : children}
    </Button>
  );
};
