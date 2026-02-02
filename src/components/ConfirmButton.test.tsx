import { render, screen, fireEvent, act } from '@testing-library/react';
import { ConfirmButton } from './ConfirmButton';
import { describe, it, expect, vi } from 'vitest';

describe('ConfirmButton', () => {
  it('renders initial text', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('changes text on first click and does not call onConfirm', () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm}>Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(button);

    expect(screen.getByRole('button', { name: /click to confirm/i })).toBeInTheDocument();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('calls onConfirm on second click', () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm}>Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(button);

    const confirmButton = screen.getByRole('button', { name: /click to confirm/i });
    fireEvent.click(confirmButton);

    expect(onConfirm).toHaveBeenCalledTimes(1);
    // Should reset after confirm
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('resets after timeout', () => {
    vi.useFakeTimers();
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm} timeout={1000}>Delete</ConfirmButton>);

    fireEvent.click(screen.getByRole('button', { name: /delete/i }));
    expect(screen.getByRole('button', { name: /click to confirm/i })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1001);
    });

    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
    expect(onConfirm).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it('resets on blur', () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm}>Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(button);
    expect(screen.getByRole('button', { name: /click to confirm/i })).toBeInTheDocument();

    fireEvent.blur(button);
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });

  it('resets on Escape key', () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm}>Delete</ConfirmButton>);

    const button = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(button);
    expect(screen.getByRole('button', { name: /click to confirm/i })).toBeInTheDocument();

    fireEvent.keyDown(button, { key: 'Escape' });
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
  });
});
