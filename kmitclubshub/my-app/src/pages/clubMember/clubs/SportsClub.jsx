import React, { useState } from 'react';

export default function SportsClub() {
  const [showJoinModal, setShowJoinModal] = useState(false);

  const clubData = {
    name: 'KMIT Sports Club',
    tagline: 'Stronger. Faster. Together.',
    banner: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1600&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?q=80&w=400&auto=format&fit=crop',
    about: 'KMIT Sports Club promotes physical fitness, team spirit, and sportsmanship across campus. We organize inter-department tournaments, weekend leagues, and coaching camps for multiple sports including cricket, football, basketball, badminton, and athletics.',
    category: 'Sports',
    stats: {
      athletes: '220+',
      sports: '10+',
      trophies: '35',
      tournaments: '25+'
    },
    events: [
      { title: 'Basketball Trials', date: '2025-10-10', time: '4:00 PM', location: 'Outdoor Court' },
      { title: 'Cricket Selections', date: '2025-10-14', time: '6:30 AM', location: 'Main Ground' },
      { title: 'Badminton Open', date: '2025-10-21', time: '3:00 PM', location: 'Indoor Stadium' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1530549387789-4c1017266637?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546519638-5f71c5b3a4c2?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521417531039-78f023ba9093?q=80&w=800&auto=format&fit=crop'
    ],
    social: {
      instagram: 'kmit_sports',
      email: 'sports@kmit.edu'
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-cyan-50">
      {/* Hero */}
      <div className="relative h-[380px]">
        <img src={clubData.banner} alt={clubData.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end gap-6">
            <img src={clubData.logo} alt="logo" className="w-28 h-28 rounded-xl border-4 border-white object-cover shadow-xl" />
            <div className="flex-1">
              <div className="inline-block px-3 py-1 bg-emerald-400 text-emerald-900 font-semibold rounded-full text-xs mb-2">{clubData.category}</div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow">{clubData.name}</h1>
              <p className="text-emerald-200 text-lg mt-1">{clubData.tagline}</p>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {Object.entries(clubData.stats).map(([k,v]) => (
                <div key={k} className="bg-white/10 border border-white/20 rounded-xl p-3 text-center backdrop-blur">
                  <div className="text-white text-xl font-bold">{v}</div>
                  <div className="text-white/80 text-xs capitalize">{k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* About + Gallery */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-2xl p-8 shadow">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">About</h2>
            <p className="text-gray-700 leading-relaxed">{clubData.about}</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Gallery</h2>
              <button className="text-emerald-600 font-medium">View All →</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {clubData.gallery.map((src, i) => (
                <img key={i} src={src} alt={`g-${i}`} className={`w-full h-36 object-cover rounded-xl ${i===0? 'md:col-span-2 md:h-80':''}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-emerald-500 to-cyan-500 text-white rounded-2xl p-8 shadow">
            <h3 className="text-xl font-bold mb-2">Join Sports Club</h3>
            <p className="text-white/90 mb-4">Train with the best and compete across events</p>
            <button onClick={()=>setShowJoinModal(true)} className="w-full bg-white text-emerald-700 font-bold py-3 rounded-xl hover:bg-gray-50">Join Now</button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Upcoming Events</h3>
            <div className="space-y-3">
              {clubData.events.map((e,i)=> (
                <div key={i} className="border-l-4 border-emerald-500 pl-4">
                  <div className="font-semibold text-gray-900">{e.title}</div>
                  <div className="text-sm text-gray-600">{e.date} • {e.time}</div>
                  <div className="text-xs text-gray-500">{e.location}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Contact</h3>
            <a href={`https://instagram.com/${clubData.social.instagram}`} className="block text-sm text-gray-700 hover:text-emerald-700">@{clubData.social.instagram}</a>
            <a href={`mailto:${clubData.social.email}`} className="block text-sm text-gray-700 hover:text-emerald-700 mt-1">{clubData.social.email}</a>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" onClick={()=>setShowJoinModal(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl" onClick={(e)=>e.stopPropagation()}>
            <h4 className="text-xl font-bold text-gray-900">Recruitments Closed</h4>
            <p className="text-gray-600 mt-2">Recruitments are closed for now. Follow Instagram for updates.</p>
            <button className="mt-6 w-full bg-emerald-600 text-white font-bold py-3 rounded-xl" onClick={()=>setShowJoinModal(false)}>Okay</button>
          </div>
        </div>
      )}
    </div>
  );
}
