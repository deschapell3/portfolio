import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white p-8 rounded-2xl shadow-lg">
        {/* Header */}
        <h1 className="text-4xl font-bold mb-2">David Deschapell</h1>
        <p className="text-gray-700 mb-1">Freelance Python Developer</p>
        <p className="text-gray-700 mb-6">
          San Antonio, TX • deschapell3@gmail.com • 786-385-5813
        </p>

        {/* Projects Section */}
        <h2 className="text-2xl font-semibold mb-2">Projects</h2>
        <ul className="list-disc list-inside text-gray-700 mb-6">
          <li>Automated File Organizer — sorts files into folders based on type/date</li>
          <li>Budget Tracker Script — loads CSV and calculates spending summaries</li>
          <li>API Data Fetcher — pulls live data (weather, crypto, etc.) into a report</li>
          <li>Password Generator Tool — simple, secure password creation</li>
          <li>Web Scraper — gathers info from websites into structured format</li>
        </ul>

        {/* Skills Section */}
        <h2 className="text-2xl font-semibold mb-2">Skills</h2>
        <p className="text-gray-700 mb-6">
          Python, Task Automation, Web Scraping, Data Visualization
        </p>

        {/* Contact Button */}
        <a
          href="mailto:deschapell3@gmail.com"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Contact Me
        </a>
      </div>
    </div>
  );
}
