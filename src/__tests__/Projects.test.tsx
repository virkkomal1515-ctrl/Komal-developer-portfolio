import { fireEvent, render, screen } from '@testing-library/react';
import Projects from '../components/Projects';

describe('Projects showcase', () => {
  it('shows FlowForge first with a live demo and a source link', () => {
    const onOpenDemo = jest.fn();
    render(<Projects onOpenDemo={onOpenDemo} />);
    expect(screen.getByRole('tab', { name: /FlowForge/ })).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(screen.getByRole('button', { name: /^open live demo$/i }));
    expect(onOpenDemo).toHaveBeenCalledWith('flowforge');
    expect(screen.getByRole('link', { name: /^source code$/i })).toHaveAttribute('href', 'https://github.com/virkkomal1515-ctrl/Flowforge');
  });

  it('opens the matching demo for projects that have one', async () => {
    const onOpenDemo = jest.fn();
    render(<Projects onOpenDemo={onOpenDemo} />);
    fireEvent.click(screen.getByRole('tab', { name: /Pulse/ }));
    await screen.findByRole('heading', { name: /^Pulse/ });
    fireEvent.click(screen.getByRole('button', { name: /^open live demo$/i }));
    expect(onOpenDemo).toHaveBeenCalledWith('pulse');
  });

  it('moves between tabs with the arrow keys', () => {
    render(<Projects onOpenDemo={jest.fn()} />);
    fireEvent.keyDown(screen.getByRole('tab', { name: /FlowForge/ }), { key: 'ArrowDown' });
    expect(screen.getByRole('tab', { name: /Pulse/ })).toHaveAttribute('aria-selected', 'true');
  });
});
