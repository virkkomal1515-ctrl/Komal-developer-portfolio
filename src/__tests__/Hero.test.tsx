import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Hero from '../components/Hero';
import RecruiterChat from '../components/RecruiterChat';

describe('Hero', () => {
  it('renders the portfolio hero and key metrics', () => {
    render(<Hero />);
    expect(screen.getByText(/open to senior frontend roles/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /frontend development for enterprise apps that stay fast at scale\./i })).toBeInTheDocument();
    expect(screen.getByText('3+')).toBeInTheDocument();
    expect(screen.getByText('20K+')).toBeInTheDocument();
    expect(screen.getByText('60%')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view selected work/i })).toHaveAttribute('href', '#projects');
    expect(screen.getByRole('link', { name: /download/i })).toBeInTheDocument();
  });
  it('renders the recruiter briefing when opened', () => {
    render(<RecruiterChat open onClose={() => undefined} />);
    expect(screen.getByRole('heading', { name: /recruiter assistant/i })).toBeInTheDocument();
  });
});
