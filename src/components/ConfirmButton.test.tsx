import { render, screen, fireEvent, act } from '@testing-library/react';
import { ConfirmButton } from './ConfirmButton';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('ConfirmButton', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders initial state correctly', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('requires two clicks to confirm', () => {
    const handleConfirm = vi.fn();
    render(<ConfirmButton onConfirm={handleConfirm}>Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });

    // First click
    fireEvent.click(button);
    expect(handleConfirm).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: /click to confirm/i })).toBeInTheDocument();

    // Second click
    fireEvent.click(button);
    expect(handleConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('resets after timeout', () => {
    const handleConfirm = vi.fn();
    render(<ConfirmButton onConfirm={handleConfirm} timeout={1000}>Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });

    // First click
    fireEvent.click(button);
    expect(screen.getByRole('button', { name: /click to confirm/i })).toBeInTheDocument();

    // Fast forward time
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();

    // Click again should start over
    fireEvent.click(button);
    expect(handleConfirm).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: /click to confirm/i })).toBeInTheDocument();
  });
});
