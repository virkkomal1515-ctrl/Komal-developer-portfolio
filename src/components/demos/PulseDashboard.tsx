import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { LuChartArea, LuPause, LuPlay, LuSearch, LuTable } from 'react-icons/lu';
import AreaChart, { type AreaPoint } from '../charts/AreaChart';
import Sparkline from '../charts/Sparkline';
import StatusBadge, { type Status } from './StatusBadge';

interface Site {
  id: string;
  name: string;
  region: string;
  load: number;
  uptime: number;
}

interface Alert {
  id: number;
  site: string;
  message: string;
  severity: Exclude<Status, 'healthy'>;
  minutesAgo: number;
}

const SITES: Site[] = [
  { id: 'pun', name: 'Pune Plant', region: 'APAC', load: 72, uptime: 99.4 },
  { id: 'hou', name: 'Houston Terminal', region: 'AMER', load: 64, uptime: 99.8 },
  { id: 'rot', name: 'Rotterdam Refinery', region: 'EMEA', load: 88, uptime: 97.9 },
  { id: 'sin', name: 'Singapore Hub', region: 'APAC', load: 58, uptime: 99.9 },
  { id: 'cal', name: 'Calgary Pipeline', region: 'AMER', load: 94, uptime: 96.2 },
  { id: 'kar', name: 'Karnal Works', region: 'APAC', load: 47, uptime: 99.7 },
];

const ALERT_TEMPLATES: Array<Omit<Alert, 'id' | 'minutesAgo'>> = [
  { site: 'Calgary Pipeline', message: 'Pressure above threshold on line 4', severity: 'critical' },
  { site: 'Rotterdam Refinery', message: 'Pump P-12 vibration trending up', severity: 'warning' },
  { site: 'Pune Plant', message: 'Sensor S-88 stopped reporting', severity: 'warning' },
  { site: 'Houston Terminal', message: 'Valve V-3 response time slow', severity: 'warning' },
  { site: 'Calgary Pipeline', message: 'Flow meter calibration overdue', severity: 'warning' },
  { site: 'Rotterdam Refinery', message: 'Temperature spike in unit 7', severity: 'critical' },
];

const jitter = (v: number, amount: number, min: number, max: number) => Math.min(max, Math.max(min, v + (Math.random() - 0.5) * amount));
const fmtTime = (d: Date) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

const siteStatus = (s: Site): Status => (s.load >= 90 || s.uptime < 97 ? 'critical' : s.load >= 80 || s.uptime < 98.5 ? 'warning' : 'healthy');

const seedSeries = (): AreaPoint[] => {
  const now = Date.now();
  let v = 1240;
  return Array.from({ length: 30 }, (_, i) => {
    v = jitter(v, 120, 980, 1520);
    return { label: fmtTime(new Date(now - (29 - i) * 1000)), value: Math.round(v) };
  });
};

type SortKey = 'site' | 'severity' | 'minutesAgo';

const PulseDashboard = () => {
  const [live, setLive] = useState(true);
  const [series, setSeries] = useState<AreaPoint[]>(seedSeries);
  const [sites, setSites] = useState(SITES);
  const [alerts, setAlerts] = useState<Alert[]>(() => ALERT_TEMPLATES.slice(0, 4).map((a, i) => ({ ...a, id: i, minutesAgo: 3 + i * 7 })));
  const [view, setView] = useState<'chart' | 'table'>('chart');
  const [query, setQuery] = useState('');
  const [severity, setSeverity] = useState<'all' | Alert['severity']>('all');
  const [sort, setSort] = useState<{ key: SortKey; dir: 'asc' | 'desc' }>({ key: 'minutesAgo', dir: 'asc' });

  useEffect(() => {
    if (!live) return;
    let tick = 0;
    const id = window.setInterval(() => {
      tick += 1;
      setSeries((prev) => [...prev.slice(1), { label: fmtTime(new Date()), value: Math.round(jitter(prev[prev.length - 1].value, 140, 960, 1560)) }]);
      setSites((prev) => prev.map((s) => ({ ...s, load: Math.round(jitter(s.load, 6, 30, 99)), uptime: +jitter(s.uptime, 0.15, 95.5, 99.99).toFixed(2) })));
      if (tick % 6 === 0) {
        const t = ALERT_TEMPLATES[Math.floor(Math.random() * ALERT_TEMPLATES.length)];
        setAlerts((prev) => [{ ...t, id: Date.now(), minutesAgo: 0 }, ...prev.map((a) => ({ ...a, minutesAgo: a.minutesAgo + 1 }))].slice(0, 9));
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [live]);

  const latest = series[series.length - 1]?.value ?? 0;
  const prev = series[series.length - 2]?.value ?? latest;
  const avgUptime = sites.reduce((s, x) => s + x.uptime, 0) / sites.length;
  const critical = alerts.filter((a) => a.severity === 'critical').length;

  const kpis = [
    { label: 'Throughput', value: `${latest.toLocaleString()}`, unit: 'units/hr', delta: ((latest - prev) / prev) * 100, spark: series.slice(-14).map((p) => p.value) },
    { label: 'Fleet uptime', value: avgUptime.toFixed(2), unit: '%', delta: null, spark: null },
    { label: 'Open alerts', value: String(alerts.length), unit: `${critical} critical`, delta: null, spark: null },
    { label: 'Sites online', value: `${sites.length}/${sites.length}`, unit: '3 regions', delta: null, spark: null },
  ];

  const visibleAlerts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rank = { critical: 0, warning: 1 };
    return alerts
      .filter((a) => (severity === 'all' || a.severity === severity) && (!q || `${a.site} ${a.message}`.toLowerCase().includes(q)))
      .sort((a, b) => {
        const dir = sort.dir === 'asc' ? 1 : -1;
        if (sort.key === 'site') return a.site.localeCompare(b.site) * dir;
        if (sort.key === 'severity') return (rank[a.severity] - rank[b.severity]) * dir;
        return (a.minutesAgo - b.minutesAgo) * dir;
      });
  }, [alerts, query, severity, sort]);

  const toggleSort = (key: SortKey) => setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }));

  return (
    <div className="demo">
      <div className="demo__toolbar">
        <div>
          <h3 className="demo__title">Operations overview</h3>
          <p className="demo__sub muted">
            6 sites · simulated live data {live ? <span className="live-pill">● LIVE</span> : <span className="live-pill live-pill--off">PAUSED</span>}
          </p>
        </div>
        <button type="button" className="btn btn--ghost btn--small" onClick={() => setLive((l) => !l)} aria-pressed={!live}>
          {live ? <LuPause size={14} aria-hidden /> : <LuPlay size={14} aria-hidden />} {live ? 'Pause stream' : 'Resume stream'}
        </button>
      </div>

      <div className="kpi-grid">
        {kpis.map((k) => (
          <div className="kpi" key={k.label}>
            <span className="kpi__label">{k.label}</span>
            <span className="kpi__value">
              {k.value}
              <small>{k.unit}</small>
            </span>
            <span className="kpi__foot">
              {k.delta !== null && (
                <span className={k.delta >= 0 ? 'delta delta--up' : 'delta delta--down'}>
                  {k.delta >= 0 ? '▲' : '▼'} {Math.abs(k.delta).toFixed(1)}%
                </span>
              )}
              {k.spark && <Sparkline values={k.spark} />}
            </span>
          </div>
        ))}
      </div>

      <div className="demo__grid demo__grid--pulse">
        <section className="panel" aria-labelledby="pulse-chart-title">
          <div className="panel__head">
            <h4 id="pulse-chart-title">Throughput, last 30 seconds</h4>
            <ToggleButtonGroup size="small" exclusive value={view} onChange={(_, v) => v && setView(v)} aria-label="Chart or table view">
              <ToggleButton value="chart" aria-label="Chart view">
                <LuChartArea size={15} />
              </ToggleButton>
              <ToggleButton value="table" aria-label="Table view">
                <LuTable size={15} />
              </ToggleButton>
            </ToggleButtonGroup>
          </div>
          {view === 'chart' ? (
            <AreaChart data={series} ariaLabel={`Throughput over the last 30 seconds, currently ${latest} units per hour`} unit=" u/h" target={1400} />
          ) : (
            <TableContainer sx={{ maxHeight: 230 }}>
              <Table size="small" stickyHeader aria-label="Throughput data">
                <TableHead>
                  <TableRow>
                    <TableCell>Time</TableCell>
                    <TableCell align="right">Units / hr</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[...series].reverse().map((p) => (
                    <TableRow key={p.label}>
                      <TableCell sx={{ fontFamily: 'var(--font-mono)' }}>{p.label}</TableCell>
                      <TableCell align="right">{p.value.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </section>

        <section className="panel" aria-labelledby="pulse-sites-title">
          <div className="panel__head">
            <h4 id="pulse-sites-title">Site health</h4>
          </div>
          <ul className="sites">
            {sites.map((s) => {
              const st = siteStatus(s);
              return (
                <li key={s.id}>
                  <div className="sites__top">
                    <span className="sites__name">{s.name}</span>
                    <StatusBadge status={st} />
                  </div>
                  <div className="meter" role="meter" aria-valuenow={s.load} aria-valuemin={0} aria-valuemax={100} aria-label={`${s.name} load`}>
                    <span className={`meter__fill meter__fill--${st}`} style={{ width: `${s.load}%` }} />
                  </div>
                  <div className="sites__meta muted">
                    <span>{s.region}</span>
                    <span>
                      load {s.load}% · up {s.uptime}%
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section className="panel" aria-labelledby="pulse-alerts-title">
        <div className="panel__head panel__head--wrap">
          <h4 id="pulse-alerts-title">Alerts</h4>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <TextField
              size="small"
              placeholder="Search site or message"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              slotProps={{
                htmlInput: { 'aria-label': 'Search alerts' },
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LuSearch size={15} />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <ToggleButtonGroup size="small" exclusive value={severity} onChange={(_, v) => v && setSeverity(v)} aria-label="Filter by severity">
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="critical">Critical</ToggleButton>
              <ToggleButton value="warning">Warning</ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </div>
        <TableContainer>
          <Table size="small" aria-label="Alerts">
            <TableHead>
              <TableRow>
                <TableCell sortDirection={sort.key === 'severity' ? sort.dir : false}>
                  <TableSortLabel active={sort.key === 'severity'} direction={sort.dir} onClick={() => toggleSort('severity')}>
                    Severity
                  </TableSortLabel>
                </TableCell>
                <TableCell sortDirection={sort.key === 'site' ? sort.dir : false}>
                  <TableSortLabel active={sort.key === 'site'} direction={sort.dir} onClick={() => toggleSort('site')}>
                    Site
                  </TableSortLabel>
                </TableCell>
                <TableCell>Message</TableCell>
                <TableCell align="right" sortDirection={sort.key === 'minutesAgo' ? sort.dir : false}>
                  <TableSortLabel active={sort.key === 'minutesAgo'} direction={sort.dir} onClick={() => toggleSort('minutesAgo')}>
                    Age
                  </TableSortLabel>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {visibleAlerts.map((a) => (
                <TableRow key={a.id} hover>
                  <TableCell>
                    <StatusBadge status={a.severity} />
                  </TableCell>
                  <TableCell sx={{ whiteSpace: 'nowrap' }}>{a.site}</TableCell>
                  <TableCell>{a.message}</TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)' }}>
                    {a.minutesAgo === 0 ? 'now' : `${a.minutesAgo}m`}
                  </TableCell>
                </TableRow>
              ))}
              {!visibleAlerts.length && (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                    No alerts match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </section>
    </div>
  );
};

export default PulseDashboard;
