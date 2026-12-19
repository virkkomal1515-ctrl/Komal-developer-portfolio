import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LedgerDashboard from '../components/demos/LedgerDashboard';

describe('LedgerDashboard', () => {
  beforeEach(() => window.localStorage.clear());

  it('validates the add-expense form', async () => {
    const user = userEvent.setup();
    render(<LedgerDashboard />);
    await user.click(screen.getByRole('button', { name: /add expense/i }));
    expect(screen.getByText(/add a short description/i)).toBeInTheDocument();
    expect(screen.getByText(/enter an amount above 0/i)).toBeInTheDocument();
  });

  it('adds an expense to the recent list and persists it', async () => {
    const user = userEvent.setup();
    render(<LedgerDashboard />);
    await user.type(screen.getByLabelText(/description/i), 'Concert tickets');
    await user.type(screen.getByLabelText(/amount/i), '2500');
    await user.click(screen.getByRole('button', { name: /add expense/i }));
    expect(screen.getByText('Concert tickets')).toBeInTheDocument();
    expect(window.localStorage.getItem('kpk-ledger-v1')).toContain('Concert tickets');
  });
});
