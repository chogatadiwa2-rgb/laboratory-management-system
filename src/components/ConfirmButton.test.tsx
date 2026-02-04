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

  it('renders initial text correctly', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    expect(screen.getByRole('button')).toHaveTextContent('Delete');
  });

  it('changes text to confirm on first click', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveTextContent('Confirm?');
  });

  it('calls onConfirm on second click', () => {
    const handleConfirm = vi.fn();
    render(<ConfirmButton onConfirm={handleConfirm}>Delete</ConfirmButton>);

    const button = screen.getByRole('button');
    fireEvent.click(button);
    fireEvent.click(button);

    expect(handleConfirm).toHaveBeenCalledTimes(1);
    expect(button).toHaveTextContent('Delete'); // Should reset
  });

  it('resets after timeout', () => {
    render(<ConfirmButton onConfirm={() => {}} timeout={2000}>Delete</ConfirmButton>);

    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(button).toHaveTextContent('Confirm?');

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(button).toHaveTextContent('Delete');
  });
});
