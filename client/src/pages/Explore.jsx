import React from 'react'
import { useQuery } from '@tanstack/react-query'
import api from '../api'
import { Link } from 'react-router-dom'

export default function Explore(){
  const { data } = useQuery({
    queryKey: ['classes'],
    queryFn: async () => (await api.get('/classes')).data
  })
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Available Classes</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {(data || []).map(cls => (
          <div key={cls._id} className="bg-white rounded-2xl p-4 shadow">
            <div className="font-semibold">{cls.title}</div>
            <div className="text-xs text-gray-500 mb-2">{cls.type} • {cls.durationMin} min • {cls.difficulty}</div>
            <div className="text-sm line-clamp-3 mb-3">{cls.description}</div>
            <Link to={`/trainer/${cls.trainerId}`} className="text-sm underline">View Trainer</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
