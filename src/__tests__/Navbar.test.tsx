import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from '../components/Navbar';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  }),
});

describe('Navbar', () => {
  it('renders the brand and navigation links', () => {
    render(<Navbar />);

    expect(screen.getByText(/Komal/i)).toBeInTheDocument();
    expect(screen.getByText(/\/ UI Architect/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /work/i })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: /experience/i })).toHaveAttribute('href', '#experience');
    expect(screen.getByRole('link', { name: /skills/i })).toHaveAttribute('href', '#skills');
    expect(screen.getByRole('link', { name: /contact/i })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('button', { name: /hire me/i })).toBeInTheDocument();
  });

  it('opens the mobile drawer and toggles the theme icon button', async () => {
    const user = userEvent.setup();

    render(<Navbar />);

    const menuButton = screen.getByRole('button', { name: /open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    const themeToggle = screen.getByRole('button', { name: /switch to dark mode/i });
    await user.click(themeToggle);

    expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument();
  });
});
