import { fireEvent, render, screen } from '@testing-library/react';
import Projects from '../components/Projects';

describe('Projects showcase', () => {
  it('shows FlowForge first with a source link and no live-demo button', () => {
    render(<Projects onOpenDemo={jest.fn()} />);
    expect(screen.getByRole('tab', { name: /FlowForge/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.queryByRole('button', { name: /open live demo/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^source code$/i })).toHaveAttribute('href', 'https://github.com/virkkomal1515-ctrl/Flowforge');
  });

  it('opens the matching demo for projects that have one', async () => {
    const onOpenDemo = jest.fn();
    render(<Projects onOpenDemo={onOpenDemo} />);
    fireEvent.click(screen.getByRole('tab', { name: /Pulse/ }));
    fireEvent.click(await screen.findByRole('button', { name: /^open live demo$/i }));
    expect(onOpenDemo).toHaveBeenCalledWith('pulse');
  });

  it('moves between tabs with the arrow keys', () => {
    render(<Projects onOpenDemo={jest.fn()} />);
    fireEvent.keyDown(screen.getByRole('tab', { name: /FlowForge/ }), { key: 'ArrowDown' });
    expect(screen.getByRole('tab', { name: /Pulse/ })).toHaveAttribute('aria-selected', 'true');
  });
});
