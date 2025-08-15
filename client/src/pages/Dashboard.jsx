import React from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../api'

export default function Dashboard(){
  const { data } = useQuery({
    queryKey: ['bookings'],
    queryFn: async () => (await api.get('/bookings/me', { headers: { Authorization: 'Bearer devtoken' }})).data
  })
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Bookings</h2>
      <ul className="space-y-3">
        {(data || []).map(b => (
          <li key={b._id} className="bg-white rounded-2xl p-4 shadow text-sm flex items-center justify-between">
            <span>Booking #{b._id.slice(-6)} — {b.status}</span>
            <button className="px-3 py-2 rounded-xl border">Cancel</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
