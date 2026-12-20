import { lazy, Suspense } from 'react';
import { Dialog, useMediaQuery } from '@mui/material';
import { LuExternalLink, LuX } from 'react-icons/lu';
import { PROJECTS } from '../data/portfolioData';
import type { DemoId } from '../types';

// Each demo is code-split: it only downloads when someone opens it.
const demos = {
  flowforge: lazy(() => import('./demos/FlowForgeDemo')),
  pulse: lazy(() => import('./demos/PulseDashboard')),
  ledger: lazy(() => import('./demos/LedgerDashboard')),
  flow: lazy(() => import('./demos/FlowBoard')),
} satisfies Record<DemoId, unknown>;

interface DemoDialogProps {
  demoId: DemoId | null;
  onClose: () => void;
}

const DemoDialog = ({ demoId, onClose }: DemoDialogProps) => {
  const fullScreen = useMediaQuery('(max-width: 720px)');
  const project = PROJECTS.find((p) => p.demoId === demoId);
  const Demo = demoId ? demos[demoId] : null;

  return (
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
          sx: { borderRadius: fullScreen ? 0 : '20px', bgcolor: 'var(--bg)', border: '1px solid var(--line)', height: fullScreen ? '100%' : 'min(900px, calc(100dvh - 48px))', overflow: 'hidden' },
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
            <Suspense fallback={<div className="demo-loading">Loading demo…</div>}>
              <Demo />
            </Suspense>
          </div>
        </>
      )}
    </Dialog>
  );
};

export default DemoDialog;
