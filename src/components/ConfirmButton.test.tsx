import { render, screen, fireEvent, act } from '@testing-library/react';
import { ConfirmButton } from './ConfirmButton';
import { vi } from 'vitest';

describe('ConfirmButton', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('renders children initially', () => {
    render(<ConfirmButton>Delete</ConfirmButton>);
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  test('changes text to confirm message on first click', () => {
    render(<ConfirmButton confirmText="Confirm?">Delete</ConfirmButton>);

    fireEvent.click(screen.getByText('Delete'));

    expect(screen.getByText('Confirm?')).toBeInTheDocument();
    expect(screen.queryByText('Delete')).not.toBeInTheDocument();
  });

  test('calls onConfirm only on second click', () => {
    const onConfirm = vi.fn();
    render(<ConfirmButton onConfirm={onConfirm}>Delete</ConfirmButton>);

    // First click
    fireEvent.click(screen.getByText('Delete'));
    expect(onConfirm).not.toHaveBeenCalled();

    // Second click
    fireEvent.click(screen.getByText('Are you sure?'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  test('resets state after timeout', () => {
    render(<ConfirmButton timeout={1000}>Delete</ConfirmButton>);

    // First click
    fireEvent.click(screen.getByText('Delete'));
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();

    // Fast forward time
    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  test('resets state on blur', () => {
    render(<ConfirmButton>Delete</ConfirmButton>);

    const button = screen.getByText('Delete');
    fireEvent.click(button);
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();

    fireEvent.blur(button);
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });
});
