import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Hero from '../components/Hero';
import RecruiterChat from '../components/RecruiterChat';

describe('Hero', () => {
  it('renders the redesigned portfolio hero and key metrics', () => {
    render(<Hero />);

    expect(screen.getByText(/open to senior frontend roles/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /frontend architecture for enterprise apps that stay fast at scale\./i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/3\+ years enterprise exp/i)).toBeInTheDocument();
    expect(screen.getByText(/20k\+ users served/i)).toBeInTheDocument();
    expect(screen.getByText(/60% performance boost/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /view selected work/i })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('button', { name: /download résumé/i })).toBeInTheDocument();
  });

  it('renders the recruiter briefing when opened', () => {
    render(<RecruiterChat open onClose={() => undefined} />);

    expect(screen.getByText(/recruiter assistant/i)).toBeInTheDocument();
  });
});
