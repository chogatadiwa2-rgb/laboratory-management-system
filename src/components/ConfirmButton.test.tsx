import { render, screen, fireEvent, act } from '@testing-library/react';
import { ConfirmButton } from './ConfirmButton';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';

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
    render(<ConfirmButton onConfirm={() => {}} confirmText="Sure?">Delete</ConfirmButton>);
    const button = screen.getByRole('button', { name: /delete/i });

    fireEvent.click(button);

    expect(screen.getByRole('button', { name: /sure\?/i })).toBeInTheDocument();
  });

  it('triggers onConfirm on second click', () => {
    const handleConfirm = vi.fn();
    render(<ConfirmButton onConfirm={handleConfirm} confirmText="Sure?">Delete</ConfirmButton>);
    const button = screen.getByRole('button', { name: /delete/i });

    fireEvent.click(button); // First click
    // Note: getByRole gets the *current* state of the DOM.
    // After first click, the button name changes.
    // We can reuse the button reference or query again.
    // Reusing 'button' variable works because it's the same DOM node.

    fireEvent.click(button); // Second click

    expect(handleConfirm).toHaveBeenCalledTimes(1);
    // Should reset to initial text
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('resets state after timeout', () => {
    render(<ConfirmButton onConfirm={() => {}} timeout={1000} confirmText="Sure?">Delete</ConfirmButton>);
    const button = screen.getByRole('button', { name: /delete/i });

    fireEvent.click(button);
    expect(screen.getByRole('button', { name: /sure\?/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });
});
