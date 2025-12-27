import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const RequestsByTeamChart = () => {
  // Mock data - replace with actual API data
  const data = [
    { name: 'Team A', requests: 25, completed: 18 },
    { name: 'Team B', requests: 20, completed: 15 },
    { name: 'Team C', requests: 15, completed: 12 },
    { name: 'Team D', requests: 10, completed: 8 },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="requests" fill="#3b82f6" name="Total Requests" />
        <Bar dataKey="completed" fill="#10b981" name="Completed" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default RequestsByTeamChart

