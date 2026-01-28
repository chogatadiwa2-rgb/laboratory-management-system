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
    render(<ConfirmButton onConfirm={() => {}} confirmText="Really?">Delete</ConfirmButton>);
    const button = screen.getByRole('button', { name: /delete/i });

    fireEvent.click(button);

    expect(screen.getByRole('button', { name: /really/i })).toBeInTheDocument();
  });

  it('calls onConfirm on second click', () => {
    const handleConfirm = vi.fn();
    render(<ConfirmButton onConfirm={handleConfirm}>Delete</ConfirmButton>);
    const button = screen.getByRole('button');

    fireEvent.click(button); // First click
    fireEvent.click(button); // Second click (confirm)

    expect(handleConfirm).toHaveBeenCalledTimes(1);
  });

  it('resets state after timeout', () => {
    render(<ConfirmButton onConfirm={() => {}} timeout={1000}>Delete</ConfirmButton>);
    const button = screen.getByRole('button');

    fireEvent.click(button);
    expect(screen.getByText('Confirm?')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('Delete')).toBeInTheDocument();
  });
});
