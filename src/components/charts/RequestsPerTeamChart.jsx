import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const RequestsPerTeamChart = () => {
  // Mock data - replace with actual API data
  const data = [
    { name: 'Team A', total: 45, completed: 38, pending: 7 },
    { name: 'Team B', total: 38, completed: 32, pending: 6 },
    { name: 'Team C', total: 28, completed: 24, pending: 4 },
    { name: 'Team D', total: 20, completed: 18, pending: 2 },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="total" fill="#3b82f6" name="Total Requests" />
        <Bar dataKey="completed" fill="#10b981" name="Completed" />
        <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default RequestsPerTeamChart

