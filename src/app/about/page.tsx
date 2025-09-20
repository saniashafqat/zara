'use client'
import React from 'react'
import Link from 'next/link'

const About = () => {
  return (
    <div className="min-h-screen bg-white px-8 py-12">
      <h1 className="text-4xl font-bold text-red-900 mb-6">About Spice Avenue</h1>
      <p className="text-lg text-gray-700 leading-8">
        Spice Avenue is a family-owned restaurant offering authentic desi flavors in a modern, cozy environment. 
        Founded in 2012, we specialize in traditional Pakistani and Indian cuisine made with fresh ingredients 
        and love. Every dish tells a story of culture, tradition, and passion.
      </p>
      <p className="text-lg text-gray-700 leading-8 mt-4">
        Whether you're craving biryani, kebabs, or freshly baked naan – our chefs bring the spice of South Asia 
        to your plate. We believe in great food, warm hospitality, and unforgettable dining experiences.
      </p>
      <Link href="/" className="text-red-600 hover:underline mt-6 inline-block">← Back to Home</Link>
    </div>
  )
}

export default About
