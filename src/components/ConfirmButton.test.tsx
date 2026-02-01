import { render, screen, fireEvent, act } from '@testing-library/react';
import { ConfirmButton } from './ConfirmButton';
import { describe, it, expect, vi, afterEach } from 'vitest';

describe('ConfirmButton', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders with initial text', () => {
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

    fireEvent.click(button);
    // Button text changes to "Confirm?"
    const confirmButton = screen.getByRole('button', { name: /confirm\?/i });
    fireEvent.click(confirmButton);

    expect(handleConfirm).toHaveBeenCalledTimes(1);
  });

  it('resets after timeout', () => {
    vi.useFakeTimers();
    render(<ConfirmButton onConfirm={() => {}} timeoutMs={1000}>Delete</ConfirmButton>);
    const button = screen.getByRole('button', { name: /delete/i });

    fireEvent.click(button);
    expect(screen.getByText('Confirm?')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('Delete')).toBeInTheDocument();
  });
});
