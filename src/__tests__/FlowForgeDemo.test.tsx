import { act, fireEvent, render, screen } from '@testing-library/react';
import FlowForgeDemo from '../components/demos/FlowForgeDemo';
import { executeWorkflow } from '../components/demos/flowforge/domain';
import { SAMPLE_WORKFLOW, commit, createHistory, nextNodeId, publish, redo, statusAtStep, undo, visitOrder } from '../components/demos/flowforge/forgeState';

// React Flow measures the DOM; jsdom needs these two APIs stubbed.
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}
beforeAll(() => {
  Object.assign(globalThis, { ResizeObserver: ResizeObserverMock });
  Object.assign(globalThis, {
    DOMMatrixReadOnly: class {
      m22 = 1;
      constructor() {}
    },
  });
});
beforeEach(() => window.localStorage.clear());

describe('FlowForge state', () => {
  it('records undo / redo history and turns edits into drafts', () => {
    const published = publish(SAMPLE_WORKFLOW);
    expect(published).toMatchObject({ status: 'published', version: 1 });
    let h = commit(createHistory(SAMPLE_WORKFLOW), published, { keepStatus: true });
    h = commit(h, { ...h.present, name: 'Renamed' });
    expect(h.present).toMatchObject({ name: 'Renamed', status: 'draft' });
    expect(publish(h.present).version).toBe(2);
    h = undo(h);
    expect(h.present.status).toBe('published');
    expect(redo(h).present.name).toBe('Renamed');
  });

  it('replays the high-priority branch through the notification', () => {
    const result = executeWorkflow(publish(SAMPLE_WORKFLOW), { priority: 'high' });
    const order = visitOrder(result);
    expect(order).toEqual(['trigger', 'action', 'condition', 'notification', 'end']);
    expect(statusAtStep(result, order, 2, 'condition')).toBe('running');
    expect(statusAtStep(result, order, order.length, 'notification')).toBe('successful');
  });

  it('creates unique node ids', () => {
    expect(nextNodeId(SAMPLE_WORKFLOW, 'action')).toBe('action-6');
  });
});

describe('FlowForge demo', () => {
  it('validates, publishes and runs the workflow', () => {
    jest.useFakeTimers();
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = ((q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
    render(<FlowForgeDemo />);

    fireEvent.click(screen.getByRole('tab', { name: /validation/i }));
    expect(screen.getByText(/ready to publish/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^publish$/i }));
    expect(screen.getByText(/published · v1/i)).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Run' })).toHaveAttribute('aria-selected', 'true');

    fireEvent.click(screen.getByRole('button', { name: /run workflow/i }));
    act(() => jest.runOnlyPendingTimers());
    expect(screen.getByText('Run successful')).toBeInTheDocument();
    expect(screen.getByText('Workflow completed.')).toBeInTheDocument();
    expect(screen.getByText('Condition evaluated true.')).toBeInTheDocument();
    window.matchMedia = originalMatchMedia;
    jest.useRealTimers();
  });

  it('flags a broken workflow and blocks publishing', () => {
    render(<FlowForgeDemo />);
    fireEvent.click(screen.getByRole('button', { name: /condition/i }));
    fireEvent.click(screen.getByRole('button', { name: /^publish$/i }));
    expect(screen.getByRole('tab', { name: /validation \(\d+\)/i })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByText(/not reachable from the workflow trigger/i).length).toBeGreaterThan(0);
  });
});
