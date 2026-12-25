import { isFiniteNumber, isRecord, readStored } from '../../../lib/storage';
import type { ExecutionResult, NodeExecutionStatus, NodeType, Workflow, WorkflowNode } from './domain';

/** The full app persists to Supabase; this in-browser demo keeps the workflow in localStorage. */
export const STORAGE_KEY = 'kpk-forge-v1';
const HISTORY_LIMIT = 50;

export const SAMPLE_WORKFLOW: Workflow = {
  id: 'request-routing',
  name: 'Support request routing',
  description: 'Route incoming requests and alert the team when priority is high.',
  status: 'draft',
  version: 1,
  createdAt: '2026-08-30T00:00:00.000Z',
  updatedAt: '2026-08-30T00:00:00.000Z',
  nodes: [
    { id: 'trigger', type: 'trigger', position: { x: 0, y: 140 }, config: { triggerName: 'New request', triggerType: 'manual' } },
    { id: 'action', type: 'action', position: { x: 250, y: 140 }, config: { actionName: 'Assign owner', operation: 'assign', parameter: 'support-team' } },
    { id: 'condition', type: 'condition', position: { x: 500, y: 140 }, config: { field: 'priority', operator: 'equals', comparisonValue: 'high' } },
    { id: 'notification', type: 'notification', position: { x: 760, y: 20 }, config: { recipient: 'oncall@team.dev', message: 'High-priority request needs attention' } },
    { id: 'end', type: 'end', position: { x: 1010, y: 140 }, config: { completionLabel: 'Request routed' } },
  ],
  edges: [
    { id: 'e-trigger-action', sourceNodeId: 'trigger', sourcePort: 'default', targetNodeId: 'action', targetPort: 'default' },
    { id: 'e-action-condition', sourceNodeId: 'action', sourcePort: 'default', targetNodeId: 'condition', targetPort: 'default' },
    { id: 'e-condition-notification', sourceNodeId: 'condition', sourcePort: 'true', targetNodeId: 'notification', targetPort: 'default' },
    { id: 'e-condition-end', sourceNodeId: 'condition', sourcePort: 'false', targetNodeId: 'end', targetPort: 'default' },
    { id: 'e-notification-end', sourceNodeId: 'notification', sourcePort: 'default', targetNodeId: 'end', targetPort: 'default' },
  ],
};

export const NODE_META: Record<NodeType, { label: string; hint: string }> = {
  trigger: { label: 'Trigger', hint: 'Starts the workflow' },
  action: { label: 'Action', hint: 'Assign, update or create' },
  condition: { label: 'Condition', hint: 'Branch on true / false' },
  notification: { label: 'Notification', hint: 'Message someone' },
  end: { label: 'End', hint: 'Finish the run' },
};

const OPERATORS = { equals: '=', not_equals: '≠', greater_than: '>', less_than: '<' } as const;
const OPERATIONS = { assign: 'Assign', update_status: 'Update status', create_record: 'Create record' } as const;

export const summarize = (node: WorkflowNode): string => {
  switch (node.type) {
    case 'trigger':
      return node.config.triggerName || 'Unnamed trigger';
    case 'action':
      return node.config.actionName || OPERATIONS[node.config.operation] || 'Action';
    case 'condition':
      return `${node.config.field || '?'} ${OPERATORS[node.config.operator] ?? '?'} ${node.config.comparisonValue || '?'}`;
    case 'notification':
      return node.config.recipient || 'No recipient';
    case 'end':
      return node.config.completionLabel || 'Complete';
  }
};

const NODE_TYPES: readonly string[] = ['trigger', 'action', 'condition', 'notification', 'end'];
const PORTS: readonly string[] = ['default', 'true', 'false'];

/** Shape check for a saved workflow. Config values are checked by the domain validation once loaded. */
export const isStoredWorkflow = (v: unknown): v is Workflow => {
  if (!isRecord(v) || typeof v.name !== 'string' || !isFiniteNumber(v.version) || !Array.isArray(v.nodes) || !Array.isArray(v.edges)) return false;
  if (v.status !== 'draft' && v.status !== 'published') return false;
  const ids = new Set<string>();
  for (const n of v.nodes) {
    if (!isRecord(n) || typeof n.id !== 'string' || ids.has(n.id) || !NODE_TYPES.includes(n.type as string)) return false;
    if (!isRecord(n.position) || !isFiniteNumber(n.position.x) || !isFiniteNumber(n.position.y) || !isRecord(n.config)) return false;
    ids.add(n.id);
  }
  return v.edges.every(
    (e) => isRecord(e) && typeof e.id === 'string' && ids.has(e.sourceNodeId as string) && ids.has(e.targetNodeId as string) && PORTS.includes(e.sourcePort as string) && e.targetPort === 'default',
  );
};

export const loadWorkflow = (): Workflow => readStored(STORAGE_KEY, isStoredWorkflow) ?? SAMPLE_WORKFLOW;

export interface History {
  past: Workflow[];
  present: Workflow;
  future: Workflow[];
}

export const createHistory = (workflow: Workflow): History => ({ past: [], present: workflow, future: [] });

/**
 * Record an edit. Any edit to a published workflow turns it back into a draft that must be re-published;
 * `keepStatus` is only for the publish action itself.
 */
export const commit = (history: History, next: Workflow, { record = true, keepStatus = false }: { record?: boolean; keepStatus?: boolean } = {}): History => {
  const present: Workflow = { ...next, status: keepStatus ? next.status : 'draft', updatedAt: new Date().toISOString() };
  if (!record) return { ...history, present };
  return { past: [...history.past, history.present].slice(-HISTORY_LIMIT), present, future: [] };
};

export const undo = (history: History): History => {
  const previous = history.past[history.past.length - 1];
  if (!previous) return history;
  return { past: history.past.slice(0, -1), present: previous, future: [history.present, ...history.future] };
};

export const redo = (history: History): History => {
  const [next, ...rest] = history.future;
  if (!next) return history;
  return { past: [...history.past, history.present], present: next, future: rest };
};

export const publish = (workflow: Workflow): Workflow => ({
  ...workflow,
  status: 'published',
  // v1 is the first published version; every later publish bumps it.
  version: workflow.publishedAt ? workflow.version + 1 : workflow.version,
  publishedAt: new Date().toISOString(),
});

/** The order nodes were visited in a run, taken from the execution log. */
export const visitOrder = (result: ExecutionResult): string[] =>
  result.logs.filter((log) => log.nodeId && log.message.endsWith('started.')).map((log) => log.nodeId as string);

/** Node status at a given step of the step-by-step replay. */
export const statusAtStep = (result: ExecutionResult, order: string[], step: number, nodeId: string): NodeExecutionStatus | undefined => {
  const finalStatus = result.nodeResults.find((r) => r.nodeId === nodeId)?.status;
  if (step >= order.length) return finalStatus === 'pending' ? undefined : finalStatus;
  const index = order.indexOf(nodeId);
  if (index === -1) return undefined;
  if (index < step) return finalStatus;
  if (index === step) return 'running';
  return undefined;
};

/** Condition fields referenced by the workflow, so the Run panel can ask for their values. */
export const inputFields = (workflow: Workflow): string[] => [
  ...new Set(workflow.nodes.flatMap((n) => (n.type === 'condition' && typeof n.config.field === 'string' && n.config.field.trim() ? [n.config.field.trim()] : []))),
];

/** A readable id that is unique within the workflow, e.g. `action-3`. */
export const nextNodeId = (workflow: Workflow, type: NodeType): string => {
  let n = workflow.nodes.length + 1;
  while (workflow.nodes.some((node) => node.id === `${type}-${n}`)) n += 1;
  return `${type}-${n}`;
};
