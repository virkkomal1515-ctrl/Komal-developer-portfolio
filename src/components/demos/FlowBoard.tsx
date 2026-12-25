import { useEffect, useRef, useState, type CSSProperties, type DragEvent, type FormEvent } from 'react';
import '@fontsource-variable/space-grotesk';
import { AnimatePresence, motion } from 'framer-motion';
import { LuChevronLeft, LuChevronRight, LuPlus, LuRotateCcw, LuZap } from 'react-icons/lu';
import { useAppNav } from './useAppNav';
import { isFiniteNumber, isRecord, readStored, writeStored } from '../../lib/storage';

type ColumnId = 'todo' | 'doing' | 'review' | 'done';
type Kind = 'story' | 'bug' | 'chore';

interface Card {
  id: string;
  title: string;
  points: number;
  kind: Kind;
  owner: string;
  column: ColumnId;
}

const COLUMNS: Array<{ id: ColumnId; title: string; wip?: number; color: string }> = [
  { id: 'todo', title: 'To do', color: '#d9ccff' },
  { id: 'doing', title: 'In progress', wip: 3, color: '#ffd23f' },
  { id: 'review', title: 'Code review', wip: 2, color: '#ffb3c7' },
  { id: 'done', title: 'Done', color: '#9df0c8' },
];

const STORAGE_KEY = 'kpk-flow-v1';

type FlowSection = 'board' | 'stats';
const NAV: Array<{ id: FlowSection; label: string }> = [
  { id: 'board', label: 'Board' },
  { id: 'stats', label: 'Sprint stats' },
];
const TEAM = [
  { id: 'KK', color: '#ffd23f' },
  { id: 'AR', color: '#3ddc97' },
  { id: 'MS', color: '#b79cff' },
  { id: 'JD', color: '#ff8fa3' },
];

const SEED: Card[] = [
  { id: 'c1', title: 'Offline cache for work-order list', points: 5, kind: 'story', owner: 'KK', column: 'doing' },
  { id: 'c2', title: 'Date picker loses focus on Safari', points: 2, kind: 'bug', owner: 'AR', column: 'review' },
  { id: 'c3', title: 'Unit tests for AssetTable sorting', points: 3, kind: 'chore', owner: 'KK', column: 'todo' },
  { id: 'c4', title: 'Lazy-load reports module', points: 3, kind: 'story', owner: 'MS', column: 'done' },
  { id: 'c5', title: 'Add skeleton loaders to dashboard', points: 2, kind: 'story', owner: 'JD', column: 'todo' },
  { id: 'c6', title: 'Fix SonarQube code smells in forms', points: 1, kind: 'chore', owner: 'AR', column: 'done' },
  { id: 'c7', title: 'Integrate alarms REST endpoint', points: 5, kind: 'story', owner: 'KK', column: 'todo' },
  { id: 'c8', title: 'Chart tooltip clipped on mobile', points: 1, kind: 'bug', owner: 'MS', column: 'doing' },
];

const isCard = (v: unknown): v is Card =>
  isRecord(v) &&
  typeof v.id === 'string' &&
  typeof v.title === 'string' &&
  isFiniteNumber(v.points) &&
  ['story', 'bug', 'chore'].includes(v.kind as string) &&
  typeof v.owner === 'string' &&
  COLUMNS.some((c) => c.id === v.column);
const isCardList = (v: unknown): v is Card[] => Array.isArray(v) && v.every(isCard);

/** Saved data from an older version, or edited by hand, is discarded instead of crashing the page. */
const load = (): Card[] => readStored(STORAGE_KEY, isCardList) ?? SEED;

const FlowBoard = () => {
  const { mainRef, active, go } = useAppNav<FlowSection>('board');
  const inputRef = useRef<HTMLInputElement>(null);
  const [cards, setCards] = useState<Card[]>(load);
  const [dragId, setDragId] = useState<string | null>(null);
  const [over, setOver] = useState<ColumnId | null>(null);
  const [title, setTitle] = useState('');
  const [announce, setAnnounce] = useState('');

  useEffect(() => {
    writeStored(STORAGE_KEY, cards);
  }, [cards]);

  const move = (id: string, column: ColumnId) => {
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, column } : c)));
    const card = cards.find((c) => c.id === id);
    const col = COLUMNS.find((c) => c.id === column);
    if (card && col) setAnnounce(`Moved “${card.title}” to ${col.title}`);
  };

  const shift = (card: Card, dir: -1 | 1) => {
    const idx = COLUMNS.findIndex((c) => c.id === card.column);
    const next = COLUMNS[idx + dir];
    if (next) move(card.id, next.id);
  };

  const onDrop = (e: DragEvent, column: ColumnId) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || dragId;
    if (id) move(id, column);
    setDragId(null);
    setOver(null);
  };

  const add = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setCards((prev) => [{ id: `n${Date.now()}`, title: title.trim(), points: 2, kind: 'story', owner: 'KK', column: 'todo' }, ...prev]);
    setTitle('');
  };

  const total = cards.reduce((s, c) => s + c.points, 0);
  const done = cards.filter((c) => c.column === 'done').reduce((s, c) => s + c.points, 0);
  const pct = total ? Math.round((done / total) * 100) : 0;

  // Ideal vs actual burndown over a 10-day sprint, "today" = day 6
  const sprintDays = 10;
  const today = 6;
  const W = 260;
  const H = 70;
  const x = (d: number) => (d / sprintDays) * W;
  const y = (pts: number) => H - 4 - (pts / Math.max(total, 1)) * (H - 8);
  const remaining = total - done;
  const burned = total - remaining;
  const actual = [0, 0, 0.15, 0.4, 0.55, 0.8, 1]
    .map((t) => total - burned * t)
    .map((p, d) => `${d ? 'L' : 'M'}${x(d)},${y(Math.max(p, 0))}`)
    .join(' ');

  const newStory = () => {
    go('stats');
    window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 350);
  };

  return (
    <div className="app app--flow">
      <header className="flow-top">
        <div className="flow-logo">
          <i aria-hidden>
            <LuZap size={18} strokeWidth={2.75} />
          </i>
          flow.
        </div>
        <nav className="flow-tabs" aria-label="Flow navigation">
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              aria-current={active === n.id ? 'page' : undefined}
              className={active === n.id ? 'is-active' : undefined}
              onClick={() => go(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className="flow-team" aria-label="Team: KK, AR, MS, JD">
          {TEAM.map((t) => (
            <i key={t.id} style={{ background: t.color }} aria-hidden>
              {t.id}
            </i>
          ))}
        </div>
        <button type="button" className="flow-btn" onClick={newStory}>
          <LuPlus size={16} aria-hidden /> New story
        </button>
      </header>

      <div className="app__main" ref={mainRef}>
        <div className="app__content">
          <div className="flow-sprint" data-section="board">
            <div>
              <h3>
                Sprint 24 · <mark>Field App</mark>
              </h3>
              <p>Drag cards between columns — or use the arrow buttons on each card.</p>
            </div>
            <button type="button" className="flow-btn" onClick={() => setCards(SEED)}>
              <LuRotateCcw size={15} aria-hidden /> Reset board
            </button>
          </div>

          <p className="sr-only" aria-live="polite">
            {announce}
          </p>

          <div className="board">
            {COLUMNS.map((col, colIdx) => {
              const items = cards.filter((c) => c.column === col.id);
              const overWip = col.wip !== undefined && items.length > col.wip;
              return (
                <section
                  key={col.id}
                  className={`column ${over === col.id ? 'column--over' : ''} ${overWip ? 'column--wip' : ''}`}
                  style={{ '--col': col.color } as CSSProperties}
                  aria-labelledby={`col-${col.id}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setOver(col.id);
                  }}
                  onDragLeave={() => setOver((o) => (o === col.id ? null : o))}
                  onDrop={(e) => onDrop(e, col.id)}
                >
                  <header className="column__head">
                    <h4 id={`col-${col.id}`}>{col.title}</h4>
                    <span className={`column__count ${overWip ? 'is-over' : ''}`} title={col.wip ? `WIP limit ${col.wip}` : undefined}>
                      {items.length}
                      {col.wip ? `/${col.wip}` : ''}
                    </span>
                  </header>
                  {overWip && <p className="column__warn">⚠ Over WIP limit — finish before starting more</p>}
                  <ul className="column__list">
                    <AnimatePresence initial={false}>
                      {items.map((card) => (
                        <motion.li
                          key={card.id}
                          layout
                          layoutId={card.id}
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: dragId === card.id ? 0.4 : 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                          className={`task task--${card.kind}`}
                        >
                          <div
                            draggable
                            onDragStart={(e) => {
                              e.dataTransfer.setData('text/plain', card.id);
                              e.dataTransfer.effectAllowed = 'move';
                              setDragId(card.id);
                            }}
                            onDragEnd={() => {
                              setDragId(null);
                              setOver(null);
                            }}
                            className="task__inner"
                          >
                            <span className={`task__kind task__kind--${card.kind}`}>{card.kind}</span>
                            <p className="task__title">{card.title}</p>
                            <div className="task__foot">
                              <span className="task__owner" aria-label={`Assignee ${card.owner}`}>
                                {card.owner}
                              </span>
                              <span className="task__pts mono">{card.points} pt</span>
                              <span className="task__moves">
                                <button type="button" disabled={colIdx === 0} onClick={() => shift(card, -1)} aria-label={`Move “${card.title}” back`}>
                                  <LuChevronLeft size={14} />
                                </button>
                                <button
                                  type="button"
                                  disabled={colIdx === COLUMNS.length - 1}
                                  onClick={() => shift(card, 1)}
                                  aria-label={`Move “${card.title}” forward`}
                                >
                                  <LuChevronRight size={14} />
                                </button>
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                    {!items.length && <li className="column__empty">Drop cards here</li>}
                  </ul>
                </section>
              );
            })}
          </div>

          <div className="flow-summary" data-section="stats">
            <div className="kpi">
              <span className="kpi__label">Sprint progress</span>
              <span className="kpi__value">
                {pct}%
                <small>
                  {done}/{total} pts
                </small>
              </span>
              <div className="meter" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Sprint progress">
                <span className="meter__fill meter__fill--healthy" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <div className="kpi kpi--burn">
              <span className="kpi__label">
                Burndown · day {today} of {sprintDays}
              </span>
              <svg
                viewBox={`0 0 ${W} ${H}`}
                role="img"
                aria-label={`Burndown: ${remaining} of ${total} points remaining on day ${today}`}
                style={{ width: '100%', height: 'auto' }}
              >
                <line x1={0} y1={y(total)} x2={W} y2={y(0)} stroke="var(--muted)" strokeDasharray="4 4" />
                <path d={actual} fill="none" stroke="#111" strokeWidth={3} strokeLinejoin="round" />
                <circle cx={x(today)} cy={y(remaining)} r={5} fill="var(--accent)" stroke="#111" strokeWidth={2} />
              </svg>
              <span className="kpi__foot muted">
                <span className="legend-inline">
                  <i style={{ background: '#111' }} /> actual
                </span>
                <span className="legend-inline">
                  <i className="dashed" /> ideal
                </span>
              </span>
            </div>
            <form className="flow-add" onSubmit={add}>
              <label htmlFor="flow-new" className="kpi__label">
                New story
              </label>
              <div className="flow-add__row">
                <input
                  ref={inputRef}
                  id="flow-new"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Dark mode for settings"
                  maxLength={60}
                />
                <button type="submit" className="icon-btn" aria-label="Add story">
                  <LuPlus size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlowBoard;
