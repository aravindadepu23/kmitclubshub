import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DramaClub() {
  const navigate = useNavigate();
  const [showJoinModal, setShowJoinModal] = useState(false);

  const clubData = {
    name: 'Dramanomics',
    tagline: 'Where Stories Come to Life',
    banner: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1600&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1577512625743-8369c8be7d0c?q=80&w=400&auto=format&fit=crop',
    about: 'Dramanomics is KMIT\'s premier theater and performance arts club, bringing together passionate actors, writers, directors, and backstage artists. Since 2012, we\'ve been the creative hub for dramatic expression, producing everything from classic plays to original works. Our members develop skills in acting, scriptwriting, stage management, and technical theater while building confidence and creativity.',
    category: 'Performing Arts',
    stats: {
      members: '85+',
      productions: '32',
      awards: '15',
      workshops: '45+'
    },
    achievements: [
      'Best Play at National Youth Drama Festival 2024',
      'Original production "Echoes of Time" selected for Ranga Shankara',
      'Street Play Competition Champions (State Level)',
      'Annual production with 3000+ audience members',
      'Collaboration with Ninasam Theatre Institute',
      'Featured in The Hindu for innovative theater'
    ],
    events: [
      { 
        title: 'Acting Workshop: Method to Madness', 
        date: '2025-10-12',
        time: '4:00 PM - 7:00 PM',
        location: 'Auditorium, Main Block',
        description: 'Master the Stanislavski method with renowned theater director Ramesh Menon.'
      },
      { 
        title: 'Improv Night', 
        date: '2025-10-18',
        time: '6:00 PM - 9:00 PM',
        location: 'Open Air Theater',
        description: 'An evening of unscripted comedy and quick thinking. Open to all!' 
      },
      { 
        title: 'Script Reading: New Voices', 
        date: '2025-10-25',
        time: '5:30 PM - 8:30 PM',
        location: 'Drama Room, Cultural Block',
        description: 'Workshop and reading of original scripts by club members.'
      },
      { 
        title: 'Theater Tech Workshop', 
        date: '2025-11-02',
        time: '2:00 PM - 6:00 PM',
        location: 'Auditorium Backstage',
        description: 'Learn lighting, sound, and stage management essentials.'
      }
    ],
    crew: [
      { 
        role: 'President', 
        name: 'Aarav Mehta', 
        img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop',
        bio: 'Theater veteran with 10+ years of experience. Specializes in physical theater.'
      },
      { 
        role: 'Vice President', 
        name: 'Ishita Reddy', 
        img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
        bio: 'Actress and playwright. Won Best Actress at Youth Theater Fest 2023.'
      },
      { 
        role: 'Creative Director', 
        name: 'Rohan Kapoor', 
        img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
        bio: 'Specializes in experimental and immersive theater experiences.'
      },
      { 
        role: 'Production Head', 
        name: 'Neha Sharma', 
        img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop',
        bio: 'Stage manager and technical director. Expert in lighting design.'
      },
      { 
        role: 'Workshop Coordinator', 
        name: 'Vikram Joshi', 
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
        bio: 'Method acting specialist and improv coach.'
      },
      { 
        role: 'Marketing Head', 
        name: 'Priya Malhotra', 
        img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=300&auto=format&fit=crop',
        bio: 'Handles PR, social media, and audience engagement.'
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1507924538823-28d0c4a1f1a0?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514306199707-3b8166b1c5c2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507924538823-28d0c4a1f1a0?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514306199707-3b8166b1c5c2?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514306199707-3b8166b1c5c2?q=80&w=1200&auto=format&fit=crop'
    ],
    socialMedia: {
      instagram: 'dramanomics_kmit',
      youtube: 'Dramanomics KMIT',
      email: 'drama@kmit.edu',
      website: 'dramanomics.kmit.edu'
    }
  };

  const handleJoinClick = () => {
    setShowJoinModal(true);
  };

  const closeModal = () => {
    setShowJoinModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Hero Section with Stage Curtains */}
      <div className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1600')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/90 via-purple-900/70 to-purple-900/90"></div>
        
        {/* Stage Curtains */}
        <div className="absolute inset-0 flex">
          <div className="w-1/2 h-full bg-red-900/90 transform -skew-x-12 -translate-x-12"></div>
          <div className="w-1/2 h-full bg-red-900/90 transform skew-x-12 translate-x-12"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center p-8">
          <div className="text-center max-w-4xl">
            <div className="inline-block px-6 py-2 bg-purple-600/80 text-white rounded-full text-sm font-bold mb-6 border border-white/20">
              {clubData.category}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 font-serif tracking-tight">
              {clubData.name}
            </h1>
            <p className="text-xl md:text-2xl text-purple-200 font-light mb-8 max-w-2xl mx-auto">
              {clubData.tagline}
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {Object.entries(clubData.stats).map(([key, value]) => (
                <div key={key} className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center border border-white/10">
                  <div className="text-2xl font-bold text-white font-mono">{value}</div>
                  <div className="text-xs text-purple-200 uppercase tracking-wider mt-1">{key}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white font-serif">Our Story</h2>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">{clubData.about}</p>
              
              <div className="bg-purple-900/30 border-l-4 border-purple-500 p-5 rounded-r-xl mb-8">
                <p className="text-purple-100 italic">"The theater is the only institution in the world which has been dying for four thousand years and has never succumbed. It requires tough and devoted people to keep it alive."</p>
                <p className="text-purple-300 text-sm mt-2">— John Steinbeck</p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white mb-4">What We Do</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { icon: '🎭', title: 'Theater Productions', desc: 'Full-scale plays, street theater, and experimental performances' },
                    { icon: '🎤', title: 'Acting Workshops', desc: 'Regular training in various acting techniques and methods' },
                    { icon: '✍️', title: 'Playwriting', desc: 'Nurturing new writing talent and original scripts' },
                    { icon: '🎨', title: 'Technical Theater', desc: 'Lights, sound, set design, and stage management' }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-gray-700/30 p-4 rounded-xl border border-gray-600/30 hover:border-purple-500/50 transition-colors">
                      <div className="text-3xl mb-2">{item.icon}</div>
                      <h4 className="font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-gray-300">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Gallery */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-white font-serif">Gallery</h2>
                <button className="text-purple-400 hover:text-white text-sm font-medium">View All →</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {clubData.gallery.map((img, idx) => (
                  <div key={idx} className={`relative group overflow-hidden rounded-xl ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                    <img 
                      src={img} 
                      alt={`Dramanomics Performance ${idx + 1}`} 
                      className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="text-white text-sm font-medium">View Performance</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-8 border border-pink-500/20">
              <h2 className="text-3xl font-bold text-white font-serif mb-6">Achievements</h2>
              <div className="space-y-4">
                {clubData.achievements.map((achievement, idx) => (
                  <div key={idx} className="flex gap-4 items-start bg-white/5 p-4 rounded-xl border border-white/5 hover:border-pink-500/30 transition-colors">
                    <div className="w-10 h-10 bg-pink-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-200">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Join CTA */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-2xl">
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3">Join the Cast</h3>
                <p className="text-purple-100 mb-6">Audition for our next production</p>
                <button 
                  onClick={handleJoinClick}
                  className="w-full bg-white text-purple-700 font-bold py-4 px-6 rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
                >
                  Join Dramanomics
                </button>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <h3 className="text-xl font-bold text-white mb-4">Upcoming Events</h3>
              <div className="space-y-4">
                {clubData.events.slice(0, 3).map((event, idx) => (
                  <div key={idx} className="border-l-4 border-pink-500 pl-4 py-2 bg-gray-700/30 rounded-r-lg">
                    <h4 className="font-semibold text-white">{event.title}</h4>
                    <p className="text-sm text-gray-300 mt-1">{event.time}</p>
                    <p className="text-xs text-gray-400">{event.location}</p>
                  </div>
                ))}
                <button className="w-full text-center text-sm text-purple-400 hover:text-white font-medium pt-2">
                  View All Events →
                </button>
              </div>
            </div>

            {/* Team Members */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <h3 className="text-xl font-bold text-white mb-4">The Creative Team</h3>
              <div className="space-y-3">
                {clubData.crew.slice(0, 4).map((member, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2 hover:bg-gray-700/50 rounded-xl transition-colors">
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      className="w-12 h-12 rounded-lg object-cover border-2 border-purple-500/50" 
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-white text-sm truncate">{member.name}</h4>
                      <p className="text-xs text-gray-400 truncate">{member.role}</p>
                    </div>
                  </div>
                ))}
                <button className="w-full text-center text-sm text-purple-400 hover:text-white font-medium pt-2">
                  Meet Full Team →
                </button>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20">
              <h3 className="text-xl font-bold text-white mb-4">Get In Touch</h3>
              <div className="space-y-3">
                <a href={`https://instagram.com/${clubData.socialMedia.instagram}`} className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <span className="text-sm">@{clubData.socialMedia.instagram}</span>
                </a>
                <a href={`mailto:${clubData.socialMedia.email}`} className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-sm">{clubData.socialMedia.email}</span>
                </a>
                <a href={`https://youtube.com/${clubData.socialMedia.youtube}`} className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                    </svg>
                  </div>
                  <span className="text-sm">Watch on YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Join Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl border border-pink-500/30" onClick={(e) => e.stopPropagation()}>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Auditions Closed</h3>
              <p className="text-gray-400 mb-6">
                Thank you for your interest in Dramanomics! Our current auditions have concluded. 
                Follow us on Instagram for updates on future opportunities to join our troupe.
              </p>
              <button 
                onClick={closeModal}
                className="w-full bg-pink-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-pink-700 transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
