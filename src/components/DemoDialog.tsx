import { lazy, Suspense, useMemo } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import type { ThemeMode } from '../hooks/useThemeMode';
import { createMuiTheme } from '../muiTheme';
// Demo styles load with the dialog, not with the home page.
import '../styles/demos.css';
import '../styles/apps.css';
import { Dialog, useMediaQuery } from '@mui/material';
import { LuExternalLink, LuX } from 'react-icons/lu';
import { PROJECTS } from '../data/portfolioData';
import { removeStored } from '../lib/storage';
import type { DemoId } from '../types';
import ErrorBoundary from './ErrorBoundary';

// Each demo is code-split: it only downloads when someone opens it.
const demos = {
  flowforge: lazy(() => import('./demos/FlowForgeDemo')),
  pulse: lazy(() => import('./demos/PulseDashboard')),
  ledger: lazy(() => import('./demos/LedgerDashboard')),
  flow: lazy(() => import('./demos/FlowBoard')),
} satisfies Record<DemoId, unknown>;

// Saved state per demo, cleared by "Reset demo" if a demo ever fails to render.
const STORAGE_KEYS: Partial<Record<DemoId, string>> = { flowforge: 'kpk-forge-v1', ledger: 'kpk-ledger-v1', flow: 'kpk-flow-v1' };

interface DemoDialogProps {
  demoId: DemoId | null;
  mode: ThemeMode;
  onClose: () => void;
}

const DemoDialog = ({ demoId, mode, onClose }: DemoDialogProps) => {
  const muiTheme = useMemo(() => createMuiTheme(mode), [mode]);
  const fullScreen = useMediaQuery('(max-width: 720px)');
  const project = PROJECTS.find((p) => p.demoId === demoId);
  const Demo = demoId ? demos[demoId] : null;

  return (
    <ThemeProvider theme={muiTheme}>
      <Dialog
        open={Boolean(demoId)}
        onClose={onClose}
        fullScreen={fullScreen}
        maxWidth="xl"
        fullWidth
        aria-labelledby="demo-dialog-title"
        slotProps={{
          paper: {
            className: 'demo-dialog',
            sx: {
              borderRadius: fullScreen ? 0 : '20px',
              bgcolor: 'var(--bg)',
              border: '1px solid var(--line)',
              height: fullScreen ? '100%' : 'min(900px, calc(100dvh - 48px))',
              overflow: 'hidden',
            },
          },
          backdrop: { sx: { backdropFilter: 'blur(6px)', backgroundColor: 'rgba(20,16,12,0.45)' } },
        }}
      >
        {project && Demo && (
          <>
            <div className="demo-dialog__bar">
              <div className="demo-dialog__dots" aria-hidden>
                <i />
                <i />
                <i />
              </div>
              <h2 id="demo-dialog-title" className="demo-dialog__title">
                <span className="mono muted">{project.domain}</span> <span className="muted">— {project.tagline}</span>
              </h2>
              <a className="demo-dialog__src" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                Source <LuExternalLink size={13} aria-hidden />
              </a>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close demo">
                <LuX size={18} />
              </button>
            </div>
            <div className="demo-dialog__body">
              <ErrorBoundary
                onReset={() => {
                  const key = demoId ? STORAGE_KEYS[demoId] : undefined;
                  if (key) removeStored(key);
                }}
                fallback={(reset) => (
                  <div className="demo-loading demo-error" role="alert">
                    <p>This demo ran into a problem, probably with data saved on an earlier visit.</p>
                    <button type="button" className="btn" onClick={reset}>
                      Reset demo
                    </button>
                  </div>
                )}
              >
                <Suspense fallback={<div className="demo-loading">Loading demo…</div>}>
                  <Demo />
                </Suspense>
              </ErrorBoundary>
            </div>
          </>
        )}
      </Dialog>
    </ThemeProvider>
  );
};

export default DemoDialog;
