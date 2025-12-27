import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const RequestsPerCategoryChart = () => {
  // Mock data - replace with actual API data
  const data = [
    { name: 'Conveyor Systems', value: 35, color: '#3b82f6' },
    { name: 'Motors', value: 28, color: '#10b981' },
    { name: 'Presses', value: 22, color: '#f59e0b' },
    { name: 'Cooling Systems', value: 18, color: '#ef4444' },
    { name: 'Sensors', value: 15, color: '#06b6d4' },
    { name: 'Other', value: 12, color: '#8b5cf6' },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default RequestsPerCategoryChart

