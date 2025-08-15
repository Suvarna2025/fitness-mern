import React from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import api from '../api'

export default function TrainerProfile(){
  const { id } = useParams()
  const { data } = useQuery({
    queryKey: ['trainer', id],
    queryFn: async () => (await api.get(`/trainers/${id}`)).data
  })
  if(!data) return <div className="text-sm text-gray-500">Loading...</div>
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-4 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-2">{data?.userId?.name || 'Trainer'}</h2>
        <p className="text-sm text-gray-600 mb-2">{(data.specialties||[]).join(', ')}</p>
        <p className="text-sm">{data.bio}</p>
      </div>
      <div className="bg-white p-4 rounded-2xl shadow">
        <div className="text-sm">Rating: {data.ratingAvg?.toFixed?.(1) || 0} ({data.ratingCount || 0})</div>
        <button className="mt-3 w-full px-3 py-2 rounded-xl bg-black text-white text-sm">Book a Session</button>
      </div>
    </div>
  )
}
