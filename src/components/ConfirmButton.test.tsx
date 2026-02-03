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

  it('renders children initially', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('changes text to confirmLabel on first click', () => {
    render(<ConfirmButton onConfirm={() => {}} confirmLabel="Are you sure?">Delete</ConfirmButton>);
    fireEvent.click(screen.getByText('Delete'));
    expect(screen.getByText('Are you sure?')).toBeInTheDocument();
  });

  it('calls onConfirm on second click', () => {
    const handleConfirm = vi.fn();
    render(<ConfirmButton onConfirm={handleConfirm}>Delete</ConfirmButton>);

    // First click
    fireEvent.click(screen.getByText('Delete'));

    // Second click
    fireEvent.click(screen.getByText('Confirm?'));

    expect(handleConfirm).toHaveBeenCalledTimes(1);
  });

  it('resets state after timeout', () => {
    render(<ConfirmButton onConfirm={() => {}} timeout={1000}>Delete</ConfirmButton>);

    fireEvent.click(screen.getByText('Delete'));
    expect(screen.getByText('Confirm?')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('resets state on blur', () => {
    render(<ConfirmButton onConfirm={() => {}}>Delete</ConfirmButton>);

    fireEvent.click(screen.getByText('Delete'));
    expect(screen.getByText('Confirm?')).toBeInTheDocument();

    fireEvent.blur(screen.getByRole('button'));
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });
});
