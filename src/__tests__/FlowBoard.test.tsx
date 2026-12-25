import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FlowBoard from '../components/demos/FlowBoard';

describe('FlowBoard', () => {
  beforeEach(() => window.localStorage.clear());

  it('moves a card forward with the keyboard-accessible button', async () => {
    const user = userEvent.setup();
    render(<FlowBoard />);
    const todo = screen.getByRole('region', { name: 'To do' });
    expect(within(todo).getByText('Add skeleton loaders to dashboard')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /move “add skeleton loaders to dashboard” forward/i }));

    const doing = screen.getByRole('region', { name: 'In progress' });
    expect(within(doing).getByText('Add skeleton loaders to dashboard')).toBeInTheDocument();
  });

  it('adds a new story to the To do column', async () => {
    const user = userEvent.setup();
    render(<FlowBoard />);
    await user.type(screen.getByLabelText(/new story/i), 'Write release notes');
    await user.click(screen.getByRole('button', { name: /add story/i }));
    expect(within(screen.getByRole('region', { name: 'To do' })).getByText('Write release notes')).toBeInTheDocument();
  });

  it('has its own app navigation that tracks the active section', async () => {
    const user = userEvent.setup();
    render(<FlowBoard />);
    const nav = screen.getByRole('navigation', { name: /flow navigation/i });
    expect(within(nav).getByRole('button', { name: 'Board' })).toHaveAttribute('aria-current', 'page');
    await user.click(within(nav).getByRole('button', { name: 'Sprint stats' }));
    expect(within(nav).getByRole('button', { name: 'Sprint stats' })).toHaveAttribute('aria-current', 'page');
  });
});
