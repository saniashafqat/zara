'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Home = () => {
  return (
    <div className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-bold text-red-800 mb-6 text-center">Welcome to Spice Avenue</h1>

      <Image
        src="/restaurant.jpg"
        alt="Restaurant Front"
        width={700}
        height={400}
        className="rounded-lg shadow-lg mb-8"
      />

      <div className="space-x-6">
        <Link href="/about" className="text-red-600 text-lg hover:underline">About</Link>
        <Link href="/contact" className="text-red-600 text-lg hover:underline">Contact</Link>
      </div>
    </div>
  )
}

export default Home
