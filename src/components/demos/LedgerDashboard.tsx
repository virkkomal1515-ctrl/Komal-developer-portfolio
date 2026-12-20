import { useEffect, useMemo, useReducer, useState, type FormEvent } from 'react';
import { MenuItem, TextField } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { LuChartPie, LuHouse, LuPlus, LuReceipt, LuRotateCcw, LuTrash2, LuWallet } from 'react-icons/lu';
import BarChart from '../charts/BarChart';
import Donut from '../charts/Donut';
import StatusBadge from './StatusBadge';
import { useAppNav } from './useAppNav';
import { isFiniteNumber, isRecord, readStored, writeStored } from '../../lib/storage';

// Ledger has its own identity: a calm consumer-fintech app — cream, deep emerald, serif money figures.
const ledgerTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#08805c' },
    background: { default: '#f5f1e8', paper: '#ffffff' },
    text: { primary: '#12241d', secondary: '#69766f' },
  },
  shape: { borderRadius: 14 },
  typography: { fontFamily: '"Geist Variable", ui-sans-serif, system-ui, sans-serif' },
  components: { MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: '#faf8f3' } } } },
});

type LedgerSection = 'overview' | 'budgets' | 'activity';
const NAV: Array<{ id: LedgerSection; label: string; Icon: typeof LuHouse }> = [
  { id: 'overview', label: 'Home', Icon: LuHouse },
  { id: 'budgets', label: 'Budgets', Icon: LuChartPie },
  { id: 'activity', label: 'Activity', Icon: LuReceipt },
];

type Category = 'Housing' | 'Food' | 'Transport' | 'Lifestyle';

interface Txn {
  id: string;
  label: string;
  amount: number;
  category: Category;
  date: string; // ISO yyyy-mm-dd
}

type Action = { type: 'add'; txn: Txn } | { type: 'remove'; id: string } | { type: 'reset' };

const CATEGORIES: Array<{ name: Category; color: string; budget: number }> = [
  { name: 'Housing', color: 'var(--series-1)', budget: 22000 },
  { name: 'Food', color: 'var(--series-2)', budget: 9000 },
  { name: 'Transport', color: 'var(--series-3)', budget: 4000 },
  { name: 'Lifestyle', color: 'var(--series-4)', budget: 6000 },
];

const STORAGE_KEY = 'kpk-ledger-v1';
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const monthKey = (iso: string) => iso.slice(0, 7);
const isoLocal = (dt: Date) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
const today = () => isoLocal(new Date());

const seed = (): Txn[] => {
  const now = new Date();
  const d = (monthsBack: number, day: number) =>
    isoLocal(new Date(now.getFullYear(), now.getMonth() - monthsBack, monthsBack === 0 ? Math.min(day, now.getDate()) : day));
  const rows: Array<[string, number, Category, number, number]> = [
    ['Rent', 20000, 'Housing', 0, 1],
    ['Groceries', 3200, 'Food', 0, 3],
    ['Metro card', 1200, 'Transport', 0, 4],
    ['Dinner out', 1850, 'Food', 0, 6],
    ['Movie night', 900, 'Lifestyle', 0, 7],
    ['Electricity', 1650, 'Housing', 0, 8],
    ['Cab rides', 1400, 'Transport', 0, 9],
    ['Groceries', 2900, 'Food', 0, 10],
  ];
  const history: Array<[number, number]> = [
    [5, 31200],
    [4, 33800],
    [3, 29900],
    [2, 35100],
    [1, 32400],
  ];
  return [
    ...rows.map(([label, amount, category, m, day], i) => ({ id: `s${i}`, label, amount, category, date: d(m, day) })),
    ...history.map(([m, amount]) => ({ id: `h${m}`, label: 'Monthly total', amount, category: 'Housing' as Category, date: d(m, 15) })),
  ];
};

const reducer = (state: Txn[], action: Action): Txn[] => {
  switch (action.type) {
    case 'add':
      return [action.txn, ...state];
    case 'remove':
      return state.filter((t) => t.id !== action.id);
    case 'reset':
      return seed();
  }
};

const CATEGORY_NAMES: readonly string[] = ['Housing', 'Food', 'Transport', 'Lifestyle'];
const isTxn = (v: unknown): v is Txn =>
  isRecord(v) &&
  typeof v.id === 'string' &&
  typeof v.label === 'string' &&
  isFiniteNumber(v.amount) &&
  typeof v.category === 'string' &&
  CATEGORY_NAMES.includes(v.category) &&
  typeof v.date === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(v.date);
const isTxnList = (v: unknown): v is Txn[] => Array.isArray(v) && v.every(isTxn);

/** Saved data from an older version, or edited by hand, is discarded instead of crashing the page. */
const load = (): Txn[] => readStored(STORAGE_KEY, isTxnList) ?? seed();

const LedgerDashboard = () => {
  const { mainRef, active, go } = useAppNav<LedgerSection>('overview');
  const [txns, dispatch] = useReducer(reducer, undefined, load);
  const [form, setForm] = useState({ label: '', amount: '', category: 'Food' as Category });
  const [errors, setErrors] = useState<{ label?: string; amount?: string }>({});

  useEffect(() => {
    writeStored(STORAGE_KEY, txns);
  }, [txns]);

  const thisMonth = monthKey(today());
  const monthTxns = useMemo(() => txns.filter((t) => monthKey(t.date) === thisMonth), [txns, thisMonth]);

  const byCategory = CATEGORIES.map((c) => ({ ...c, spent: monthTxns.filter((t) => t.category === c.name).reduce((s, t) => s + t.amount, 0) }));
  const spent = byCategory.reduce((s, c) => s + c.spent, 0);
  const budget = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  const dayOfMonth = new Date().getDate();
  const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
  const projected = (spent / Math.max(dayOfMonth, 1)) * daysInMonth;

  const monthly = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, i) => {
      const dt = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
      return { label: dt.toLocaleString('en', { month: 'short' }), value: txns.filter((t) => monthKey(t.date) === key).reduce((s, t) => s + t.amount, 0) };
    });
  }, [txns]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const amount = Number(form.amount);
    const next: typeof errors = {};
    if (!form.label.trim()) next.label = 'Add a short description';
    if (!form.amount || Number.isNaN(amount) || amount <= 0) next.amount = 'Enter an amount above 0';
    else if (amount > 1_000_000) next.amount = 'That looks too large';
    else if (!/^\d+(\.\d{1,2})?$/.test(form.amount.trim())) next.amount = 'Use up to 2 decimal places, e.g. 249.50';
    setErrors(next);
    if (Object.keys(next).length) return;
    dispatch({
      type: 'add',
      txn: { id: crypto.randomUUID?.() ?? String(Date.now()), label: form.label.trim(), amount, category: form.category, date: today() },
    });
    setForm((f) => ({ ...f, label: '', amount: '' }));
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const usedPct = Math.min((spent / budget) * 100, 100);

  return (
    <ThemeProvider theme={ledgerTheme}>
      <div className="app app--ledger">
        <aside className="ledger-side" aria-label="Ledger navigation">
          <div className="ledger-logo">
            <i aria-hidden>
              <LuWallet size={16} />
            </i>
            ledger
          </div>
          <nav>
            {NAV.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-current={active === id ? 'page' : undefined}
                className={active === id ? 'is-active' : undefined}
                onClick={() => go(id)}
              >
                <Icon size={18} aria-hidden /> {label}
              </button>
            ))}
          </nav>
          <div className="ledger-goal">
            Savings goal
            <strong>Goa trip ✈</strong>
            <div className="meter" role="meter" aria-valuenow={62} aria-valuemin={0} aria-valuemax={100} aria-label="Savings goal progress">
              <span className="meter__fill" style={{ width: '62%' }} />
            </div>
            <small>₹31,000 of ₹50,000</small>
          </div>
          <div className="ledger-user">
            <i aria-hidden>AS</i>
            <span>
              Aanya Sharma
              <small>Personal plan</small>
            </span>
          </div>
        </aside>

        <div className="app__main" ref={mainRef}>
          <div className="app__content">
            <div className="ledger-head" data-section="overview">
              <div>
                <p>{greeting}, Aanya</p>
                <h3>Your money in {new Date().toLocaleString('en', { month: 'long' })}</h3>
              </div>
              <div className="ledger-head__actions">
                <button type="button" className="ledger-chip" onClick={() => go('activity')}>
                  <LuPlus size={15} aria-hidden /> New expense
                </button>
                <button type="button" className="ledger-chip" onClick={() => dispatch({ type: 'reset' })}>
                  <LuRotateCcw size={14} aria-hidden /> Reset demo
                </button>
              </div>
            </div>

            <section className="ledger-hero" aria-label="Monthly summary">
              <div>
                <span className="ledger-hero__label">Spent this month</span>
                <span className="ledger-hero__big">{inr(spent)}</span>
                <div className="meter" role="meter" aria-valuenow={Math.round(usedPct)} aria-valuemin={0} aria-valuemax={100} aria-label="Budget used">
                  <span className="meter__fill" style={{ width: `${usedPct}%` }} />
                </div>
              </div>
              <div>
                <span className="ledger-hero__label">Budget</span>
                <span className="ledger-hero__val">{inr(budget)}</span>
              </div>
              <div>
                <span className="ledger-hero__label">Left · {daysInMonth - dayOfMonth} days</span>
                <span className="ledger-hero__val">{inr(Math.max(budget - spent, 0))}</span>
              </div>
              <div>
                <span className="ledger-hero__label">Projected</span>
                <span className="ledger-hero__val">{inr(projected)}</span>
                <StatusBadge status={projected > budget ? 'warning' : 'healthy'} label={projected > budget ? 'Over pace' : 'On track'} />
              </div>
            </section>

            <div className="demo__grid demo__grid--ledger">
              <section className="panel" aria-labelledby="ledger-donut-title">
                <div className="panel__head">
                  <h4 id="ledger-donut-title">Where it went</h4>
                </div>
                <Donut
                  data={byCategory.map((c) => ({ label: c.name, value: c.spent, color: c.color }))}
                  centerLabel="Total"
                  centerValue={inr(spent)}
                  format={inr}
                  ariaLabel={`Spending by category: ${byCategory.map((c) => `${c.name} ${inr(c.spent)}`).join(', ')}`}
                />
              </section>

              <section className="panel" aria-labelledby="ledger-budget-title" data-section="budgets">
                <div className="panel__head">
                  <h4 id="ledger-budget-title">Budgets</h4>
                </div>
                <ul className="budgets">
                  {byCategory.map((c) => {
                    const pct = (c.spent / c.budget) * 100;
                    const st = pct > 100 ? 'critical' : pct >= 80 ? 'warning' : 'healthy';
                    return (
                      <li key={c.name}>
                        <div className="sites__top">
                          <span className="sites__name">
                            <span className="legend__swatch" style={{ background: c.color }} aria-hidden /> {c.name}
                          </span>
                          {st !== 'healthy' ? (
                            <StatusBadge status={st} label={st === 'critical' ? 'Over budget' : 'Near limit'} />
                          ) : (
                            <span className="muted mono">{Math.round(pct)}%</span>
                          )}
                        </div>
                        <div
                          className="meter"
                          role="meter"
                          aria-valuenow={Math.round(pct)}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${c.name} budget used`}
                        >
                          <span className={`meter__fill meter__fill--${st}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                        </div>
                        <div className="sites__meta muted">
                          <span>{inr(c.spent)}</span>
                          <span>of {inr(c.budget)}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section className="panel" aria-labelledby="ledger-bar-title">
                <div className="panel__head">
                  <h4 id="ledger-bar-title">Last 6 months</h4>
                </div>
                <BarChart
                  color="var(--series-1)"
                  data={monthly}
                  format={(v) => `₹${(v / 1000).toFixed(1)}k`}
                  ariaLabel={`Monthly spending: ${monthly.map((m) => `${m.label} ${inr(m.value)}`).join(', ')}`}
                />
              </section>
            </div>

            <div className="demo__grid demo__grid--ledger-bottom" data-section="activity">
              <section className="panel" aria-labelledby="ledger-add-title">
                <div className="panel__head">
                  <h4 id="ledger-add-title">Add expense</h4>
                </div>
                <form onSubmit={submit} className="ledger-form" noValidate>
                  <TextField
                    size="small"
                    label="Description"
                    value={form.label}
                    onChange={(e) => setForm({ ...form, label: e.target.value })}
                    error={!!errors.label}
                    helperText={errors.label}
                    fullWidth
                  />
                  <TextField
                    size="small"
                    label="Amount (₹)"
                    type="number"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    error={!!errors.amount}
                    helperText={errors.amount}
                    slotProps={{ htmlInput: { min: 1, inputMode: 'decimal' } }}
                    fullWidth
                  />
                  <TextField
                    select
                    size="small"
                    label="Category"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as Category })}
                    fullWidth
                  >
                    {CATEGORIES.map((c) => (
                      <MenuItem key={c.name} value={c.name}>
                        {c.name}
                      </MenuItem>
                    ))}
                  </TextField>
                  <button type="submit" className="ledger-add">
                    <LuPlus size={15} aria-hidden /> Add expense
                  </button>
                </form>
              </section>

              <section className="panel" aria-labelledby="ledger-txn-title">
                <div className="panel__head">
                  <h4 id="ledger-txn-title">Recent</h4>
                </div>
                <ul className="txns">
                  {monthTxns.slice(0, 7).map((t) => (
                    <li key={t.id}>
                      <span className="legend__swatch" style={{ background: CATEGORIES.find((c) => c.name === t.category)?.color }} aria-hidden />
                      <span className="txns__label">
                        {t.label}
                        <small className="muted">
                          {t.category} · {new Date(`${t.date}T12:00:00`).toLocaleDateString('en', { day: 'numeric', month: 'short' })}
                        </small>
                      </span>
                      <span className="txns__amount mono">{inr(t.amount)}</span>
                      <button type="button" className="txns__del" onClick={() => dispatch({ type: 'remove', id: t.id })} aria-label={`Delete ${t.label}`}>
                        <LuTrash2 size={15} />
                      </button>
                    </li>
                  ))}
                  {!monthTxns.length && <li className="muted">No expenses yet this month.</li>}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default LedgerDashboard;
