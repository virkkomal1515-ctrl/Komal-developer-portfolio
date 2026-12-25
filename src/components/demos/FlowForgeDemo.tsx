import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Background,
  BackgroundVariant,
  Controls,
  Handle,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
  type NodeProps,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { writeStored } from '../../lib/storage';
import { LuCircleAlert, LuCircleCheck, LuPlay, LuRedo2, LuRotateCcw, LuSend, LuTrash2, LuUndo2, LuWorkflow } from 'react-icons/lu';
import {
  addEdge,
  addNode,
  deleteNodes,
  executeWorkflow,
  moveNode,
  validateForPublish,
  type ExecutionResult,
  type NodeExecutionStatus,
  type NodeType,
  type SourcePort,
  type Workflow,
  type WorkflowNode,
} from './flowforge/domain';
import {
  NODE_META,
  SAMPLE_WORKFLOW,
  STORAGE_KEY,
  commit,
  createHistory,
  inputFields,
  loadWorkflow,
  nextNodeId,
  publish,
  redo,
  statusAtStep,
  summarize,
  undo,
  visitOrder,
  type History,
} from './flowforge/forgeState';

type ForgeNodeData = {
  nodeType: NodeType;
  summary: string;
  hasError: boolean;
  runStatus?: NodeExecutionStatus;
};
type ForgeNode = Node<ForgeNodeData, 'forge'>;
type Tab = 'configure' | 'validation' | 'run';

const PALETTE: NodeType[] = ['trigger', 'action', 'condition', 'notification', 'end'];
const STEP_MS = 650;
const RUN_LABEL: Partial<Record<NodeExecutionStatus, string>> = { running: 'Running', successful: 'Done', failed: 'Failed', skipped: 'Skipped' };

/* ───────────────────────── canvas node ───────────────────────── */

const ForgeNodeView = memo(({ data, selected }: NodeProps<ForgeNode>) => {
  const { nodeType, summary, hasError, runStatus } = data;
  const status = runStatus ? RUN_LABEL[runStatus] : undefined;
  return (
    <div className={`fnode fnode--${nodeType} ${hasError ? 'has-error' : ''} ${selected ? 'is-selected' : ''} ${runStatus ? `run-${runStatus}` : ''}`}>
      {nodeType !== 'trigger' && <Handle type="target" position={Position.Left} id="default" aria-label={`${NODE_META[nodeType].label} input`} />}
      {hasError && <span className="fnode__badge">Error</span>}
      <span className="fnode__type">{NODE_META[nodeType].label}</span>
      <span className="fnode__summary">{summary}</span>
      {status && <span className="fnode__run">{status}</span>}
      {nodeType === 'condition' ? (
        <>
          <Handle type="source" position={Position.Right} id="true" style={{ top: '34%' }} aria-label="Condition true output" />
          <span className="fnode__port fnode__port--true">true</span>
          <Handle type="source" position={Position.Right} id="false" style={{ top: '72%' }} aria-label="Condition false output" />
          <span className="fnode__port fnode__port--false">false</span>
        </>
      ) : (
        nodeType !== 'end' && <Handle type="source" position={Position.Right} id="default" aria-label={`${NODE_META[nodeType].label} output`} />
      )}
    </div>
  );
});
ForgeNodeView.displayName = 'ForgeNodeView';

const nodeTypes = { forge: ForgeNodeView };

/* ───────────────────────── side panels ───────────────────────── */

const Field = ({ label, children, error }: { label: string; children: ReactNode; error?: string }) => (
  <label className="ffield">
    <span>{label}</span>
    {children}
    {error && <em role="alert">{error}</em>}
  </label>
);

interface ConfigProps {
  node: WorkflowNode;
  errors: Record<string, string>;
  onChange: (field: string, value: string) => void;
  onDelete: () => void;
}

const ConfigPanel = ({ node, errors, onChange, onDelete }: ConfigProps) => {
  const text = (field: string, label: string, value: string | undefined, placeholder?: string) => (
    <Field label={label} error={errors[field]}>
      <input value={value ?? ''} placeholder={placeholder} aria-invalid={Boolean(errors[field])} onChange={(e) => onChange(field, e.target.value)} />
    </Field>
  );
  const select = (field: string, label: string, value: string, options: Array<[string, string]>) => (
    <Field label={label} error={errors[field]}>
      <select value={value} onChange={(e) => onChange(field, e.target.value)}>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </Field>
  );

  return (
    <div className="fpanel">
      <div className="fpanel__head">
        <span className={`fdot fdot--${node.type}`} aria-hidden />
        <div>
          <h4>{NODE_META[node.type].label}</h4>
          <p>{NODE_META[node.type].hint}</p>
        </div>
      </div>
      {node.type === 'trigger' && (
        <>
          {text('triggerName', 'Trigger name', node.config.triggerName)}
          {select('triggerType', 'Trigger type', node.config.triggerType, [['manual', 'Manual']])}
        </>
      )}
      {node.type === 'action' && (
        <>
          {text('actionName', 'Action name', node.config.actionName)}
          {select('operation', 'Operation', node.config.operation, [
            ['assign', 'Assign'],
            ['update_status', 'Update status'],
            ['create_record', 'Create record'],
          ])}
          {text('parameter', 'Parameter (optional)', node.config.parameter, 'e.g. support-team')}
        </>
      )}
      {node.type === 'condition' && (
        <>
          {text('field', 'Field', node.config.field, 'e.g. priority')}
          {select('operator', 'Operator', node.config.operator, [
            ['equals', 'equals'],
            ['not_equals', 'does not equal'],
            ['greater_than', 'greater than'],
            ['less_than', 'less than'],
          ])}
          {text('comparisonValue', 'Compare with', node.config.comparisonValue)}
        </>
      )}
      {node.type === 'notification' && (
        <>
          {text('recipient', 'Recipient', node.config.recipient)}
          <Field label="Message" error={errors.message}>
            <textarea rows={3} value={node.config.message} aria-invalid={Boolean(errors.message)} onChange={(e) => onChange('message', e.target.value)} />
          </Field>
        </>
      )}
      {node.type === 'end' && text('completionLabel', 'Completion label', node.config.completionLabel)}
      <button type="button" className="fbtn fbtn--danger" onClick={onDelete}>
        <LuTrash2 size={15} aria-hidden /> Delete node
      </button>
    </div>
  );
};

/* ───────────────────────── editor ───────────────────────── */

const ForgeEditor = () => {
  const rf = useReactFlow<ForgeNode>();
  const [history, setHistory] = useState<History>(() => createHistory(loadWorkflow()));
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('configure');
  const [announce, setAnnounce] = useState('');
  const [inputs, setInputs] = useState<Record<string, string>>({ priority: 'high' });
  const [failNodeId, setFailNodeId] = useState('');
  const [run, setRun] = useState<{ result: ExecutionResult; order: string[]; step: number } | null>(null);
  const [sizes, setSizes] = useState<Record<string, { width: number; height: number }>>({});
  const dragStart = useRef<Workflow | null>(null);
  const lastEdit = useRef<{ key: string; at: number } | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const workflow = history.present;
  const validation = useMemo(() => validateForPublish(workflow), [workflow]);
  const errorsByNode = useMemo(() => {
    const map = new Map<string, Record<string, string>>();
    for (const issue of validation.issues) {
      if (!issue.nodeId) continue;
      const entry = map.get(issue.nodeId) ?? {};
      entry[issue.fieldPath ?? '_node'] = issue.message;
      map.set(issue.nodeId, entry);
    }
    return map;
  }, [validation]);
  const selected = workflow.nodes.find((n) => n.id === selectedId) ?? null;
  const errorCount = validation.issues.filter((i) => i.severity === 'error').length;
  const running = run !== null && run.step < run.order.length;

  useEffect(() => {
    writeStored(STORAGE_KEY, workflow);
  }, [workflow]);

  // Replay the execution one node at a time so you can watch the path it takes.
  useEffect(() => {
    if (!run || run.step >= run.order.length) return;
    const id = window.setTimeout(() => setRun((r) => (r ? { ...r, step: r.step + 1 } : r)), STEP_MS);
    return () => window.clearTimeout(id);
  }, [run]);

  const apply = useCallback((next: Workflow | null, opts?: { record?: boolean; keepStatus?: boolean }, rejected?: string) => {
    if (!next) {
      if (rejected) setAnnounce(rejected);
      return false;
    }
    setHistory((h) => commit(h, next, opts));
    setRun(null);
    return true;
  }, []);

  /* canvas data */
  const nodes: ForgeNode[] = useMemo(
    () =>
      workflow.nodes.map((n) => ({
        id: n.id,
        type: 'forge',
        position: n.position,
        measured: sizes[n.id],
        selected: n.id === selectedId,
        ariaLabel: `${NODE_META[n.type].label}: ${summarize(n)}${errorsByNode.has(n.id) ? ', has validation errors' : ''}`,
        data: {
          nodeType: n.type,
          summary: summarize(n),
          hasError: errorsByNode.has(n.id),
          runStatus: run ? statusAtStep(run.result, run.order, run.step, n.id) : undefined,
        },
      })),
    [workflow.nodes, selectedId, errorsByNode, run, sizes],
  );

  const edges: Edge[] = useMemo(() => {
    const travelled = new Set(run ? run.order.slice(0, run.step + 1) : []);
    return workflow.edges.map((e) => {
      const hot = travelled.has(e.sourceNodeId) && travelled.has(e.targetNodeId);
      return {
        id: e.id,
        source: e.sourceNodeId,
        sourceHandle: e.sourcePort,
        target: e.targetNodeId,
        targetHandle: e.targetPort,
        label: e.sourcePort === 'default' ? undefined : e.sourcePort,
        animated: hot && running,
        className: hot ? 'is-hot' : undefined,
        markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16 },
      };
    });
  }, [workflow.edges, run, running]);

  const onNodesChange = useCallback(
    (changes: NodeChange<ForgeNode>[]) => {
      let next = workflow;
      const removed: string[] = [];
      const measured: Record<string, { width: number; height: number }> = {};
      for (const change of changes) {
        if (change.type === 'dimensions' && change.dimensions) measured[change.id] = change.dimensions;
        if (change.type === 'position' && change.position) next = moveNode(next, change.id, change.position);
        if (change.type === 'select' && change.selected) {
          setSelectedId(change.id);
          setTab('configure');
        }
        if (change.type === 'select' && !change.selected) setSelectedId((cur) => (cur === change.id ? null : cur));
        if (change.type === 'remove') removed.push(change.id);
      }
      if (Object.keys(measured).length) setSizes((prev) => ({ ...prev, ...measured }));
      if (removed.length) {
        next = deleteNodes(next, removed);
        setAnnounce(`Deleted ${removed.length} node${removed.length > 1 ? 's' : ''}`);
      }
      // Drags update live without filling the undo stack; the drag as a whole is recorded on drop.
      if (next !== workflow) apply(next, { record: removed.length > 0 });
    },
    [workflow, apply],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      const removed = new Set(changes.filter((c) => c.type === 'remove').map((c) => c.id));
      if (removed.size) apply({ ...workflow, edges: workflow.edges.filter((e) => !removed.has(e.id)) });
    },
    [workflow, apply],
  );

  const onConnect = useCallback(
    (c: Connection) => {
      const port = (c.sourceHandle ?? 'default') as SourcePort;
      const edge = { id: `e-${c.source}-${port}-${c.target}`, sourceNodeId: c.source, sourcePort: port, targetNodeId: c.target, targetPort: 'default' as const };
      if (apply(addEdge(workflow, edge), undefined, 'That connection is not allowed.')) setAnnounce('Nodes connected');
    },
    [workflow, apply],
  );

  const onNodeDragStart = useCallback(() => {
    dragStart.current = workflow;
  }, [workflow]);
  const onNodeDragStop = useCallback(() => {
    const before = dragStart.current;
    dragStart.current = null;
    if (before && before !== workflow) setHistory((h) => ({ ...h, past: [...h.past, before].slice(-50), future: [] }));
  }, [workflow]);

  /* actions */
  const add = (type: NodeType) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    const center = rect ? rf.screenToFlowPosition({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }) : { x: 0, y: 0 };
    const offset = (workflow.nodes.length % 5) * 24;
    const id = nextNodeId(workflow, type);
    const ok = apply(
      addNode(workflow, type, id, { x: center.x - 90 + offset, y: center.y - 36 + offset }),
      undefined,
      type === 'trigger' ? 'A workflow can only have one trigger.' : 'Could not add that node.',
    );
    if (ok) {
      setSelectedId(id);
      setTab('configure');
      setAnnounce(`${NODE_META[type].label} added. Connect it by dragging from a handle.`);
    }
  };

  const updateField = (field: string, value: string) => {
    if (!selected) return;
    // Typing in one field is one undo step, not one per keystroke.
    const key = `${selected.id}:${field}`;
    const now = Date.now();
    const coalesce = lastEdit.current?.key === key && now - lastEdit.current.at < 1200;
    lastEdit.current = { key, at: now };
    const updated = { ...selected, config: { ...selected.config, [field]: value } } as WorkflowNode;
    if (coalesce) setHistory((h) => commit(h, { ...h.present, nodes: h.present.nodes.map((n) => (n.id === updated.id ? updated : n)) }, { record: false }));
    else apply({ ...workflow, nodes: workflow.nodes.map((n) => (n.id === updated.id ? updated : n)) });
    setRun(null);
  };

  const removeSelected = () => {
    if (!selected) return;
    apply(deleteNodes(workflow, [selected.id]));
    setAnnounce(`${NODE_META[selected.type].label} deleted`);
    setSelectedId(null);
  };

  const doPublish = () => {
    if (!validation.valid) {
      setTab('validation');
      setAnnounce('Fix the validation errors before publishing.');
      return;
    }
    const next = publish(workflow);
    apply(next, { keepStatus: true });
    setAnnounce(`Published version ${next.version}. You can run it now.`);
    setTab('run');
  };

  const doRun = () => {
    const input: Record<string, string | number> = {};
    for (const field of inputFields(workflow)) {
      const raw = inputs[field] ?? '';
      input[field] = raw !== '' && !Number.isNaN(Number(raw)) ? Number(raw) : raw;
    }
    const result = executeWorkflow(workflow, input, { failNodeId: failNodeId || undefined, now: new Date().toISOString() });
    const order = visitOrder(result);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setRun({ result, order, step: reduce ? order.length : 0 });
    setAnnounce(`Run ${result.status === 'successful' ? 'completed' : 'failed'}.`);
  };

  const reset = () => {
    setHistory(createHistory(SAMPLE_WORKFLOW));
    setSelectedId(null);
    setRun(null);
    setFailNodeId('');
    setAnnounce('Workflow reset to the sample.');
    window.setTimeout(() => rf.fitView({ padding: 0.2, duration: 300 }), 0);
  };

  const focusNode = (nodeId: string) => {
    const node = workflow.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    setSelectedId(nodeId);
    setTab('configure');
    rf.setCenter(node.position.x + 90, node.position.y + 36, { zoom: 1.1, duration: 400 });
  };

  const isPublished = workflow.status === 'published';
  const fields = inputFields(workflow);
  const runDone = run !== null && !running;
  const visibleLogs = run ? (runDone ? run.result.logs : run.result.logs.filter((l) => l.nodeId && run.order.slice(0, run.step + 1).includes(l.nodeId))) : [];

  return (
    <div className="app app--forge">
      <div className="forge">
        <header className="forge__top">
          <span className="forge__logo" aria-hidden>
            <LuWorkflow size={16} />
          </span>
          <span className="forge__brand">FlowForge</span>
          <span className="forge__sep" aria-hidden>
            /
          </span>
          <label className="forge__name">
            <span className="sr-only">Workflow name</span>
            <input value={workflow.name} onChange={(e) => apply({ ...workflow, name: e.target.value }, { record: false, keepStatus: true })} />
          </label>
          <span className={`forge__status ${isPublished ? 'is-live' : ''}`}>{isPublished ? `Published · v${workflow.version}` : workflow.publishedAt ? `Draft · changes since v${workflow.version}` : 'Draft'}</span>
          <div className="forge__actions">
            <button type="button" className="fbtn fbtn--icon" onClick={() => setHistory(undo)} disabled={!history.past.length} aria-label="Undo">
              <LuUndo2 size={16} />
            </button>
            <button type="button" className="fbtn fbtn--icon" onClick={() => setHistory(redo)} disabled={!history.future.length} aria-label="Redo">
              <LuRedo2 size={16} />
            </button>
            <button type="button" className="fbtn fbtn--icon" onClick={reset} aria-label="Reset to sample workflow">
              <LuRotateCcw size={16} />
            </button>
            <button type="button" className="fbtn fbtn--primary" onClick={doPublish} disabled={isPublished}>
              <LuSend size={15} aria-hidden /> {isPublished ? 'Published' : 'Publish'}
            </button>
          </div>
        </header>

        <div className="forge__body">
          <aside className="forge__palette" aria-label="Add nodes">
            <h4>Add node</h4>
            {PALETTE.map((type) => {
              const disabled = type === 'trigger' && workflow.nodes.some((n) => n.type === 'trigger');
              return (
                <button key={type} type="button" className="fpal" onClick={() => add(type)} disabled={disabled} title={disabled ? 'A workflow has one trigger' : NODE_META[type].hint}>
                  <span className={`fdot fdot--${type}`} aria-hidden />
                  <span>
                    <strong>{NODE_META[type].label}</strong>
                    <small>{NODE_META[type].hint}</small>
                  </span>
                </button>
              );
            })}
            <p className="forge__tip">Drag nodes to move them. Drag from a handle to connect. Select and press Delete to remove.</p>
          </aside>

          <div className="forge__canvas" ref={canvasRef}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onNodeDragStart={onNodeDragStart}
              onNodeDragStop={onNodeDragStop}
              onPaneClick={() => setSelectedId(null)}
              deleteKeyCode={['Backspace', 'Delete']}
              fitView
              fitViewOptions={{ padding: 0.2 }}
              minZoom={0.3}
              maxZoom={1.6}
              proOptions={{ hideAttribution: true }}
              aria-label="Workflow canvas"
            >
              <Background variant={BackgroundVariant.Dots} gap={18} size={1.3} color="#cbd5e1" />
              <Controls showInteractive={false} />
            </ReactFlow>
          </div>

          <aside className="forge__side">
            <div className="ftabs" role="tablist" aria-label="Inspector">
              {(
                [
                  ['configure', 'Configure'],
                  ['validation', `Validation${errorCount ? ` (${errorCount})` : ''}`],
                  ['run', 'Run'],
                ] as Array<[Tab, string]>
              ).map(([id, label]) => (
                <button key={id} type="button" role="tab" id={`ftab-${id}`} aria-selected={tab === id} aria-controls="forge-tabpanel" className={tab === id ? 'is-active' : undefined} onClick={() => setTab(id)}>
                  {label}
                </button>
              ))}
            </div>

            <div id="forge-tabpanel" role="tabpanel" aria-labelledby={`ftab-${tab}`} className="forge__panel">
              {tab === 'configure' &&
                (selected ? (
                  <ConfigPanel key={selected.id} node={selected} errors={errorsByNode.get(selected.id) ?? {}} onChange={updateField} onDelete={removeSelected} />
                ) : (
                  <div className="fempty">
                    <p>Select a node on the canvas to configure it.</p>
                    <p className="fmuted">
                      {workflow.nodes.length} nodes · {workflow.edges.length} connections
                    </p>
                  </div>
                ))}

              {tab === 'validation' && (
                <div className="fpanel">
                  {validation.valid ? (
                    <p className="fok">
                      <LuCircleCheck size={18} aria-hidden /> Ready to publish. No problems found.
                    </p>
                  ) : (
                    <p className="fmuted">Fix these before publishing. Select one to jump to the node.</p>
                  )}
                  <ul className="fissues">
                    {validation.issues.map((issue) => (
                      <li key={issue.id}>
                        <button type="button" onClick={() => issue.nodeId && focusNode(issue.nodeId)} disabled={!issue.nodeId}>
                          <LuCircleAlert size={15} aria-hidden className={issue.severity === 'error' ? 'is-error' : 'is-warn'} />
                          <span>
                            {issue.message}
                            <small>{issue.code}</small>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {tab === 'run' && (
                <div className="fpanel">
                  {!isPublished && (
                    <p className="fnotice">
                      {validation.valid ? 'Publish the workflow to run it.' : 'Only a valid, published workflow can run. Check the Validation tab.'}
                    </p>
                  )}
                  {fields.length > 0 && <h4 className="fsub">Test input</h4>}
                  {fields.map((field) => (
                    <Field key={field} label={field}>
                      <input value={inputs[field] ?? ''} onChange={(e) => setInputs((prev) => ({ ...prev, [field]: e.target.value }))} placeholder="value" />
                    </Field>
                  ))}
                  <Field label="Simulate a failure at">
                    <select value={failNodeId} onChange={(e) => setFailNodeId(e.target.value)}>
                      <option value="">No failure</option>
                      {workflow.nodes.map((n) => (
                        <option key={n.id} value={n.id}>
                          {NODE_META[n.type].label}: {summarize(n)}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <button type="button" className="fbtn fbtn--primary fbtn--wide" onClick={doRun} disabled={!isPublished || running}>
                    <LuPlay size={15} aria-hidden /> {running ? 'Running…' : 'Run workflow'}
                  </button>

                  {run && (
                    <div className="frun">
                      <p className={`frun__status ${runDone ? `is-${run.result.status}` : ''}`}>
                        {runDone ? (run.result.status === 'successful' ? 'Run successful' : `Run failed: ${run.result.failure?.message ?? ''}`) : `Step ${run.step + 1} of ${run.order.length}`}
                      </p>
                      <ol className="frun__log">
                        {visibleLogs.map((log, i) => (
                          <li key={i} className={log.level === 'error' ? 'is-error' : undefined}>
                            <time>{new Date(log.timestamp).toLocaleTimeString([], { minute: '2-digit', second: '2-digit' })}</time>
                            <span>{log.message}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              )}
            </div>
          </aside>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {announce}
        </p>
      </div>
    </div>
  );
};

/**
 * In-browser edition of FlowForge. It runs the real domain layer (validation, graph operations, execution)
 * from the FlowForge repo; the full app persists to Supabase instead of localStorage.
 */
const FlowForgeDemo = () => (
  <ReactFlowProvider>
    <ForgeEditor />
  </ReactFlowProvider>
);

export default FlowForgeDemo;
