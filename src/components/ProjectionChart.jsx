import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { formatINRCompact } from '../utils/financialEngine';

const COLORS = ['#E31E24', '#1A1A2E', '#FF6B6B', '#6B7280', '#3B82F6'];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-label">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="chart-tooltip-value" style={{ color: entry.color }}>
          {entry.name}: {formatINRCompact(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function ProjectionChart({ data, type = 'line', dataKeys = [], labels = [] }) {
  if (!data || data.length === 0) return null;

  const xKey = data[0].year !== undefined ? 'year' : 'category';

  // Determine keys if not provided
  const keys = dataKeys.length > 0
    ? dataKeys
    : Object.keys(data[0]).filter(k => k !== 'year' && k !== 'yearNum' && k !== 'category' && k !== 'type');

  return (
    <div className="projection-chart">
      <ResponsiveContainer width="100%" height={220}>
        {type === 'line' ? (
          <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F0E0E0" />
            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 11, fill: '#6B7280' }}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tickFormatter={(v) => formatINRCompact(v)}
              tick={{ fontSize: 11, fill: '#6B7280' }}
              tickLine={false}
              axisLine={false}
              width={70}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12 }}
              formatter={(value, entry, index) => labels[index] || value}
            />
            {keys.map((key, i) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={labels[i] || key}
                stroke={COLORS[i % COLORS.length]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            ))}
          </LineChart>
        ) : (
          <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F0E0E0" />
            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 11, fill: '#6B7280' }}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(v) => formatINRCompact(v)}
              tick={{ fontSize: 11, fill: '#6B7280' }}
              tickLine={false}
              axisLine={false}
              width={70}
            />
            <Tooltip content={<CustomTooltip />} />
            {keys.map((key, i) => (
              <Bar
                key={key}
                dataKey={key}
                name={labels[i] || key}
                fill={COLORS[i % COLORS.length]}
                radius={[4, 4, 0, 0]}
              />
            ))}
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
