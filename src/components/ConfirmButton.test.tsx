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

  it('renders initial text', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('changes text on first click', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    fireEvent.click(screen.getByRole('button', { name: /delete/i }));
    expect(screen.getByRole('button', { name: /confirm\?/i })).toBeInTheDocument();
  });

  it('calls onConfirm on second click', () => {
    const handleConfirm = vi.fn();
    render(<ConfirmButton onConfirm={handleConfirm}>Delete</ConfirmButton>);

    // First click
    fireEvent.click(screen.getByRole('button', { name: /delete/i }));
    expect(handleConfirm).not.toHaveBeenCalled();

    // Second click
    fireEvent.click(screen.getByRole('button', { name: /confirm\?/i }));
    expect(handleConfirm).toHaveBeenCalledTimes(1);

    // Should reset to Delete
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('resets after timeout', () => {
    render(<ConfirmButton onConfirm={() => {}} timeout={1000}>Delete</ConfirmButton>);

    // First click
    fireEvent.click(screen.getByRole('button', { name: /delete/i }));
    expect(screen.getByRole('button', { name: /confirm\?/i })).toBeInTheDocument();

    // Fast forward time
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });
});
