'use client'
import React from 'react'
import Link from 'next/link'

const Contact = () => {
  return (
    <div className="min-h-screen bg-orange-100 px-8 py-12">
      <h1 className="text-4xl font-bold text-red-900 mb-6">Contact Us</h1>
      <p className="text-lg text-gray-800 mb-3">📍 Address:  Food Street, Gulberg, Lahore</p>
      <p className="text-lg text-gray-800 mb-3">📞 Phone: 0316-3949678</p>
      <p className="text-lg text-gray-800 mb-3">📧 Email: saniashafqat49@gmail.com</p>
      <Link href="/" className="text-red-600 hover:underline mt-6 inline-block">← Back to Home</Link>
    </div>
  )
}

export default Contact
