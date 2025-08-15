import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="grid md:grid-cols-2 gap-6 items-center">
      <div>
        <h1 className="text-3xl font-bold mb-2">Book personalized fitness classes</h1>
        <p className="text-gray-600 mb-4">Find the perfect trainer, schedule classes, and reach your goals.</p>
        <Link to="/explore" className="px-4 py-2 rounded-xl bg-black text-white">Explore Classes</Link>
      </div>
      <div className="p-6 bg-white rounded-2xl shadow">
        <ul className="space-y-2 text-sm">
          <li>• Filter by type, duration, and time</li>
          <li>• View trainer profiles with ratings</li>
          <li>• Manage bookings and payments</li>
          <li>• Get recommendations tailored to you</li>
        </ul>
      </div>
    </section>
  )
}
