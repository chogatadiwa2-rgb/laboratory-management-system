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
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('changes text on click', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    fireEvent.click(screen.getByText('Delete'));
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
  });

  it('calls onConfirm on second click', () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm}>Delete</ConfirmButton>);

    fireEvent.click(screen.getByText('Delete'));
    fireEvent.click(screen.getByText('Are you sure?'));

    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('resets on blur', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    const button = screen.getByText('Delete');

    fireEvent.click(button);
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();

    fireEvent.blur(button);
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('resets after timeout', () => {
    render(<ConfirmButton onConfirm={() => {}} timeoutMs={1000}>Delete</ConfirmButton>);

    fireEvent.click(screen.getByText('Delete'));
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('Delete')).toBeInTheDocument();
  });
});
