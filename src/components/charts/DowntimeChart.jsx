import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const DowntimeChart = () => {
  // Mock data - replace with actual API data
  const data = [
    { month: 'Jan', downtime: 12, uptime: 98.8 },
    { month: 'Feb', downtime: 8, uptime: 99.2 },
    { month: 'Mar', downtime: 15, uptime: 98.5 },
    { month: 'Apr', downtime: 10, uptime: 98.9 },
    { month: 'May', downtime: 6, uptime: 99.4 },
    { month: 'Jun', downtime: 9, uptime: 99.1 },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="downtime" stroke="#ef4444" name="Downtime (hours)" />
        <Line type="monotone" dataKey="uptime" stroke="#10b981" name="Uptime (%)" />
      </LineChart>
    </ResponsiveContainer>
  )
}

export default DowntimeChart

