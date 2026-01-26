import { render, screen, fireEvent, act } from '@testing-library/react';
import { ConfirmButton } from './ConfirmButton';
import { describe, it, expect, vi } from 'vitest';

describe('ConfirmButton', () => {
  it('renders initial text', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('changes text on first click', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    const button = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(button);
    expect(screen.getByRole('button', { name: /confirm\?/i })).toBeInTheDocument();
  });

  it('calls onConfirm on second click', () => {
    const handleConfirm = vi.fn();
    render(<ConfirmButton onConfirm={handleConfirm}>Delete</ConfirmButton>);
    const button = screen.getByRole('button', { name: /delete/i });

    // First click
    fireEvent.click(button);
    expect(handleConfirm).not.toHaveBeenCalled();

    // Second click
    const confirmButton = screen.getByRole('button', { name: /confirm\?/i });
    fireEvent.click(confirmButton);
    expect(handleConfirm).toHaveBeenCalledTimes(1);
  });

  it('resets after timeout', () => {
    vi.useFakeTimers();
    render(<ConfirmButton onConfirm={() => {}} timeout={1000}>Delete</ConfirmButton>);
    const button = screen.getByRole('button', { name: /delete/i });

    // First click
    fireEvent.click(button);
    expect(screen.getByText('Confirm?')).toBeInTheDocument();

    // Fast forward time
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('Delete')).toBeInTheDocument();
    vi.useRealTimers();
  });
});
