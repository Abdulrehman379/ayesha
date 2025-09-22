"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "services" | "contact">("home")

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          {["home","about","services","contact"].map((p)=>(
            <button 
              key={p}
              onClick={()=>setActivePage(p as any)} 
              className={`${activePage===p?"text-blue-600 border-b-2 border-blue-600":"text-gray-600"} hover:text-blue-600`}>
              {p.charAt(0).toUpperCase()+p.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      {/* Content */}
      <main className="flex-1 pt-28 px-6">
        {activePage==="home" && (
          <section className="text-center max-w-4xl mx-auto space-y-6">
            <h1 className="text-5xl font-bold text-blue-600">Abdul Rehman's Website</h1>
            <p className="text-lg text-gray-600">Welcome to a modern clean Next.js 15 website.</p>
            <img 
              src="/bhatti.jpg" 
              alt="Abdul Rehman" 
              className="mx-auto rounded-full shadow-xl w-64 h-64 object-cover border-4 border-blue-400"/>
          </section>
        )}
        {activePage==="about" && (
          <section className="max-w-3xl mx-auto space-y-4 text-center">
            <h2 className="text-4xl font-bold text-blue-600">About Me</h2>
            <p className="text-gray-700 leading-relaxed">
              I am Abdul Rehman, passionate about building modern and professional websites with Next.js.
              My goal is to deliver clean, scalable, and user-friendly solutions.
            </p>
          </section>
        )}
        {activePage==="services" && (
          <section className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 text-center">
            {["Web Design","Development","SEO"].map((s)=>(
              <div key={s} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-blue-600">{s}</h3>
                <p className="text-gray-600 mt-2">High quality {s.toLowerCase()} services for your business.</p>
              </div>
            ))}
          </section>
        )}
        {activePage==="contact" && (
          <section className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-blue-600">Contact</h2>
            <a href="mailto:abdulrehmanbhatti976@gmail.com" className="block text-lg text-blue-500 hover:underline">📧 abdulrehmanbhatti976@gmail.com</a>
            <a href="tel:+923458229007" className="block text-lg text-blue-500 hover:underline">📞 345 8229007</a>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-inner text-center py-4 text-gray-500">
        © {new Date().getFullYear()} Abdul Rehman | All Rights Reserved
      </footer>
    </div>
  )
}
export default Page
