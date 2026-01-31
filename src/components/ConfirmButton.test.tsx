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

  it('changes text on first click and does not call onConfirm', () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm}>Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(button);

    expect(screen.getByRole('button', { name: /confirm\?/i })).toBeInTheDocument();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('calls onConfirm on second click', () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm}>Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(button);

    // Button text changes to "Confirm?"
    const confirmButton = screen.getByRole('button', { name: /confirm\?/i });
    fireEvent.click(confirmButton);

    expect(onConfirm).toHaveBeenCalledTimes(1);
    // Should reset to original text after confirm
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('resets after timeout', () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm} timeout={1000}>Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(button);

    expect(screen.getByRole('button', { name: /confirm\?/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
    expect(onConfirm).not.toHaveBeenCalled();
  });
});
