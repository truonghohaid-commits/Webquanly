export interface ChartBarProps {
  label: string;
  value: number;
  max?: number;
}

export function ChartBar({ label, value, max = 100 }: ChartBarProps) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div>
      <span>{label}</span>
      <div>
        <div style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
