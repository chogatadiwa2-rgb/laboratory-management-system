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

  it('changes to confirmation state on first click', () => {
    render(<ConfirmButton onConfirm={() => {}} confirmText="Really?">Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(button);

    expect(screen.getByRole('button', { name: /really\?/i })).toBeInTheDocument();
  });

  it('calls onConfirm on second click', () => {
    const handleConfirm = vi.fn();
    render(<ConfirmButton onConfirm={handleConfirm}>Delete</ConfirmButton>);

    const button = screen.getByRole('button');
    fireEvent.click(button); // First click
    fireEvent.click(button); // Second click

    expect(handleConfirm).toHaveBeenCalledTimes(1);
  });

  it('resets state after timeout', () => {
    render(<ConfirmButton onConfirm={() => {}} timeoutMs={1000}>Delete</ConfirmButton>);

    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(button).toHaveTextContent('Are you sure?');

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(button).toHaveTextContent('Delete');
  });

  it('resets state on blur', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);

    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(button).toHaveTextContent('Are you sure?');

    fireEvent.blur(button);
    expect(button).toHaveTextContent('Delete');
  });
});
