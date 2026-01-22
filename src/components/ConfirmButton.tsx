import { useState, useEffect, useRef } from 'react'
import { Button, type ButtonProps } from './Button'

interface ConfirmButtonProps extends Omit<ButtonProps, 'onClick'> {
  onConfirm: () => void
  confirmText?: string
  timeoutMs?: number
}

export function ConfirmButton({
  children,
  onConfirm,
  confirmText = 'Are you sure?',
  timeoutMs = 3000,
  ...props
}: ConfirmButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (isConfirming) {
      onConfirm()
      setIsConfirming(false)
      if (timerRef.current) clearTimeout(timerRef.current)
    } else {
      setIsConfirming(true)
      timerRef.current = setTimeout(() => setIsConfirming(false), timeoutMs)
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLButtonElement>) => {
    setIsConfirming(false)
    if (timerRef.current) clearTimeout(timerRef.current)
    props.onBlur?.(e)
  }

  return (
    <Button
      {...props}
      onClick={handleClick}
      onBlur={handleBlur}
    >
      {isConfirming ? confirmText : children}
    </Button>
  )
}
