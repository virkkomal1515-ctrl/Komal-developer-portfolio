import { fireEvent, render, renderHook, screen } from '@testing-library/react';
import { useState } from 'react';
import Contact from '../components/Contact';
import ErrorBoundary from '../components/ErrorBoundary';
import { isStoredWorkflow, loadWorkflow, SAMPLE_WORKFLOW } from '../components/demos/flowforge/forgeState';
import { HAS_LINKEDIN } from '../data/portfolioData';
import { useThemeMode } from '../hooks/useThemeMode';
import { readStored, writeStored } from '../lib/storage';

afterEach(() => {
  jest.restoreAllMocks();
  window.localStorage.clear();
});

describe('QA-01: blocked storage', () => {
  it('theme hook and storage helpers work when localStorage throws', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('blocked', 'SecurityError');
    });
    const { result } = renderHook(() => useThemeMode());
    expect(['light', 'dark']).toContain(result.current.mode);
    expect(() => writeStored('k', { a: 1 })).not.toThrow();
    expect(readStored('k', (v): v is object => typeof v === 'object')).toBeNull();
  });
});

describe('QA-04: bad saved demo data', () => {
  it('falls back to the sample workflow and drops the bad entry', () => {
    window.localStorage.setItem('kpk-forge-v1', JSON.stringify({ ...SAMPLE_WORKFLOW, nodes: [{ id: 'x', type: 'bogus', position: { x: 0, y: 0 }, config: {} }] }));
    expect(loadWorkflow()).toBe(SAMPLE_WORKFLOW);
    expect(window.localStorage.getItem('kpk-forge-v1')).toBeNull();
  });

  it('accepts a valid saved workflow and rejects dangling edges', () => {
    expect(isStoredWorkflow(SAMPLE_WORKFLOW)).toBe(true);
    expect(isStoredWorkflow({ ...SAMPLE_WORKFLOW, edges: [{ id: 'e', sourceNodeId: 'nope', sourcePort: 'default', targetNodeId: 'end', targetPort: 'default' }] })).toBe(false);
  });

  it('error boundary shows a fallback and recovers on reset', () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const Boom = ({ explode }: { explode: boolean }) => {
      if (explode) throw new Error('boom');
      return <p>demo ok</p>;
    };
    const Harness = () => {
      const [explode, setExplode] = useState(true);
      return (
        <ErrorBoundary onReset={() => setExplode(false)} fallback={(reset) => <button onClick={reset}>Reset demo</button>}>
          <Boom explode={explode} />
        </ErrorBoundary>
      );
    };
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Reset demo' }));
    expect(screen.getByText('demo ok')).toBeInTheDocument();
  });
});

describe('QA-03: LinkedIn', () => {
  it('only shows LinkedIn links for a real profile URL', () => {
    render(<Contact />);
    expect(screen.queryByRole('link', { name: /linkedin/i }) !== null).toBe(HAS_LINKEDIN);
  });
});

describe('QA-05 and QA-14: contact form', () => {
  it('flags the exact field, then offers a copy fallback after sending', () => {
    render(<Contact />);
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByLabelText('Your name')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Jane' } });
    fireEvent.change(screen.getByLabelText('Role & company'), { target: { value: 'Short' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByLabelText('Role & company')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/at least 10 characters \(5 so far\)/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Role & company'), { target: { value: 'Senior frontend role at Acme' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/nothing opened\?/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /copy message/i })).toBeInTheDocument();
  });
});
