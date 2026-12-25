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

describe('QA-15: ledger amounts', () => {
  it('rejects more than 2 decimal places', async () => {
    const { default: Ledger } = await import('../components/demos/LedgerDashboard');
    const { render: r, screen: s, fireEvent: f } = await import('@testing-library/react');
    r(<Ledger />);
    f.change(s.getByLabelText('Description'), { target: { value: 'Chai' } });
    f.change(s.getByLabelText(/Amount/), { target: { value: '0.001' } });
    f.click(s.getAllByRole('button', { name: /add/i })[0]);
    expect(s.getByText(/up to 2 decimal places/i)).toBeInTheDocument();
  });
});
