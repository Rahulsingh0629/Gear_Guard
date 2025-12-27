import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const RequestsByStatusChart = () => {
  // Mock data - replace with actual API data
  const data = [
    { name: 'New', value: 28, color: '#3b82f6' },
    { name: 'In Progress', value: 15, color: '#f59e0b' },
    { name: 'Repaired', value: 42, color: '#10b981' },
    { name: 'Scrap', value: 5, color: '#ef4444' },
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

export default RequestsByStatusChart

