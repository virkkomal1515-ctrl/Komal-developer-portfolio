import { LuCircleCheck, LuOctagonAlert, LuTriangleAlert } from 'react-icons/lu';

export type Status = 'healthy' | 'warning' | 'critical';

const META: Record<Status, { label: string; Icon: typeof LuCircleCheck }> = {
  healthy: { label: 'Healthy', Icon: LuCircleCheck },
  warning: { label: 'Warning', Icon: LuTriangleAlert },
  critical: { label: 'Critical', Icon: LuOctagonAlert },
};

/** Status is always icon + label + colour — never colour alone. */
const StatusBadge = ({ status, label }: { status: Status; label?: string }) => {
  const { label: defaultLabel, Icon } = META[status];
  return (
    <span className={`status status--${status}`}>
      <Icon size={14} aria-hidden />
      {label ?? defaultLabel}
    </span>
  );
};

export default StatusBadge;
