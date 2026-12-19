import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from '../components/Navbar';

describe('Navbar', () => {
  it('renders section links', () => {
    render(<Navbar mode="light" onToggleTheme={jest.fn()} onOpenPalette={jest.fn()} />);
    expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '#experience');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: /hire me/i })).toHaveAttribute('href', '#contact');
  });

  it('toggles theme, opens command menu and mobile menu', async () => {
    const user = userEvent.setup();
    const onToggleTheme = jest.fn();
    const onOpenPalette = jest.fn();
    render(<Navbar mode="light" onToggleTheme={onToggleTheme} onOpenPalette={onOpenPalette} />);

    await user.click(screen.getByRole('button', { name: /switch to dark mode/i }));
    expect(onToggleTheme).toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /open command menu/i }));
    expect(onOpenPalette).toHaveBeenCalled();

    const burger = screen.getByRole('button', { name: /open navigation menu/i });
    await user.click(burger);
    expect(burger).toHaveAttribute('aria-expanded', 'true');
  });
});
