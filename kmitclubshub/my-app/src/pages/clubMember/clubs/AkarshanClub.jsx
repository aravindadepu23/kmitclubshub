import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AkarshanClub() {
  const navigate = useNavigate();
  const [showJoinModal, setShowJoinModal] = useState(false);

  const clubData = {
    name: 'Akarshan Art Club',
    tagline: 'Where Creativity Meets Expression',
    banner: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1600&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=400&auto=format&fit=crop',
    about: 'Akarshan is the premier art collective at KMIT, dedicated to nurturing creativity and artistic expression. Established in 2015, we bring together students passionate about various art forms including painting, sketching, digital art, sculpture, and mixed media. Our mission is to provide a platform for artists of all skill levels to learn, collaborate, and showcase their work through exhibitions, workshops, and community projects.',
    category: 'Cultural',
    stats: {
      members: '150+',
      events: '24',
      awards: '8',
      exhibitions: '6'
    },
    achievements: [
      'Won "Best Art Club" at National Youth Festival 2024',
      'Campus Corridor Mural (60ft) completed in 2024',
      'Art for Change Auction raised ₹3,75,000 for underprivileged artists',
      'Annual Fine Arts Exhibition with 120+ entries',
      'Collaborated with 15+ local artists for community projects',
      'Featured in "Art Today" magazine for innovative campus installations'
    ],
    events: [
      { 
        title: 'Watercolor Landscapes Masterclass', 
        date: '2025-10-10',
        time: '3:00 PM - 6:00 PM',
        location: 'Fine Arts Block, Room F-12',
        description: 'Learn advanced watercolor techniques with renowned artist Priya Mehta. All materials provided.'
      },
      { 
        title: 'Figure Drawing Workshop', 
        date: '2025-10-15',
        time: '2:00 PM - 5:00 PM',
        location: 'Art Studio, Main Building',
        description: 'Improve your figure drawing skills with live models and professional guidance.'
      },
      { 
        title: 'Digital Art Showcase', 
        date: '2025-10-22',
        time: '4:00 PM - 7:00 PM',
        location: 'Auditorium Foyer',
        description: 'Exhibition of digital artworks by club members and guest digital artists.'
      },
      { 
        title: 'Art Therapy Session', 
        date: '2025-10-29',
        time: '3:30 PM - 5:30 PM',
        location: 'Wellness Center',
        description: 'Relax and express through art in this guided therapeutic session.'
      }
    ],
    crew: [
      { 
        role: 'Club President', 
        name: 'Ananya Sharma', 
        img: 'https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?q=80&w=300&auto=format&fit=crop',
        bio: 'Final year BFA student specializing in Oil Painting. Passionate about bringing art to public spaces.'
      },
      { 
        role: 'Vice President', 
        name: 'Rahul Verma', 
        img: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=300&auto=format&fit=crop',
        bio: '3rd year Design student. Digital artist and muralist with a love for street art.'
      },
      { 
        role: 'Creative Director', 
        name: 'Meera Iyer', 
        img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop',
        bio: 'Graphic designer and illustrator. Organizes our annual zine publication.'
      },
      { 
        role: 'Events Coordinator', 
        name: 'Kunal Mehta', 
        img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
        bio: 'Manages all club events and workshops. Specializes in printmaking.'
      },
      { 
        role: 'PR & Outreach', 
        name: 'Tanya Kapoor', 
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
        bio: 'Handles social media and collaborations. Watercolor artist and art historian.'
      },
      { 
        role: 'Exhibition Curator', 
        name: 'Zaid Khan', 
        img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
        bio: 'Manages gallery spaces and exhibitions. Specializes in installation art.'
      },
      { 
        role: 'Treasurer', 
        name: 'Neha Reddy', 
        img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
        bio: 'Manages club finances and funding. Mixed media artist focusing on sustainability.'
      },
      { 
        role: 'Workshop Lead', 
        name: 'Arjun Patel', 
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
        bio: 'Designs and leads our workshop series. Specializes in portraiture and figure drawing.'
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1554080351-a576cf803bda?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578926375602-e1b1eb702e1d?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1574169208507-843761a3d8f4?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1579783928621-7a13d66d62e4?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1579762714450-bb65c1ab5e5b?q=80&w=600&auto=format&fit=crop'
    ],
    socialMedia: {
      instagram: 'akarshan_art_club',
      email: 'akarshan@kmit.edu',
      website: 'akarshan.kmit.edu'
    }
  };

  const handleJoinClick = () => {
    setShowJoinModal(true);
  };

  const closeModal = () => {
    setShowJoinModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Hero Section - simplified */}
      <div className="relative h-[360px] overflow-hidden">
        <img 
          src={clubData.banner} 
          alt={clubData.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-end gap-6">
              <div className="relative">
                <img 
                  src={clubData.logo}
                  alt="Logo"
                  className="relative w-28 h-28 md:w-32 md:h-32 rounded-2xl object-cover border-4 border-white shadow-xl"
                />
              </div>
              <div className="flex-1">
                <div className="inline-block px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-xs font-semibold mb-2">
                  {clubData.category}
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-1 drop-shadow">
                  {clubData.name}
                </h1>
                <p className="text-base md:text-lg text-white/80">{clubData.tagline}</p>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {Object.entries(clubData.stats).map(([key, value]) => (
                  <div key={key} className="bg-white/80 backdrop-blur p-3 rounded-lg text-center border border-white/60">
                    <div className="text-xl font-bold text-gray-900">{value}</div>
                    <div className="text-xs text-gray-600 capitalize">{key}</div>
                  </div>
                ))}
              </div>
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
            <div className="bg-white rounded-2xl p-8 shadow border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-rose-200 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">About Us</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-6">{clubData.about}</p>
              
              <div className="bg-rose-50 border-l-4 border-rose-400 p-5 rounded-r-xl">
                <p className="text-rose-900 font-medium italic">"Art enables us to find ourselves and lose ourselves at the same time."</p>
                <p className="text-rose-700 text-sm mt-2">— Thomas Merton</p>
              </div>

              <div className="mt-8">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">Skills You'll Master</h3>
                <div className="flex flex-wrap gap-2">
                  {['Painting', 'Sketching', 'Digital Art', 'Sculpture', 'Printmaking', 'Color Theory', 'Composition', 'Art Critique', 'Exhibition Design', 'Mural Painting', 'Mixed Media', 'Figure Drawing'].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-full text-xs font-medium hover:bg-slate-200 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Gallery */}
            <div className="bg-white rounded-2xl p-8 shadow border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Gallery</h2>
                <button className="text-rose-600 hover:text-rose-700 font-medium">View All →</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {clubData.gallery.slice(0, 8).map((img, idx) => (
                  <img key={idx} src={img} alt={`Art ${idx + 1}`} className={`w-full h-36 md:h-40 object-cover rounded-xl ${idx === 0 ? 'md:col-span-2 md:h-80' : ''}`} />
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-2xl p-8 shadow border border-slate-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Achievements</h2>
              <div className="space-y-4">
                {clubData.achievements.map((achievement, idx) => (
                  <div key={idx} className="flex gap-4 items-start bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-800 flex-1 text-sm">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Join CTA */}
            <div className="bg-white rounded-2xl p-8 shadow border border-slate-100">
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Join Akarshan</h3>
                <p className="text-gray-600 mb-5">Be part of KMIT's vibrant art community</p>
                <button 
                  onClick={handleJoinClick}
                  className="w-full bg-rose-600 text-white font-semibold py-3.5 px-6 rounded-xl hover:bg-rose-700 transition-colors"
                >
                  Request to Join
                </button>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white rounded-2xl p-6 shadow border border-slate-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Upcoming Events</h3>
              <div className="space-y-4">
                {clubData.events.slice(0, 3).map((event, idx) => (
                  <div key={idx} className="border-l-4 border-rose-400 pl-4 py-2 hover:bg-rose-50 transition-colors rounded-r-lg">
                    <h4 className="font-semibold text-gray-900">{event.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{event.time}</p>
                    <p className="text-xs text-gray-500">{event.location}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Members */}
            <div className="bg-white rounded-2xl p-6 shadow border border-slate-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Meet the Team</h3>
              <div className="space-y-3">
                {clubData.crew.slice(0, 4).map((member, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-xl transition-colors">
                    <img src={member.img} alt={member.name} className="w-12 h-12 rounded-full object-cover border-2 border-yellow-400" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 text-sm truncate">{member.name}</h4>
                      <p className="text-xs text-gray-600 truncate">{member.role}</p>
                    </div>
                  </div>
                ))}
                <button className="w-full text-center text-sm text-rose-600 hover:text-rose-700 font-medium pt-2">
                  View All Members →
                </button>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-2xl p-6 shadow border border-slate-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Connect With Us</h3>
              <div className="space-y-3">
                <a href={`https://instagram.com/${clubData.socialMedia.instagram}`} className="flex items-center gap-3 text-gray-700 hover:text-rose-600 transition-colors">
                  <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-rose-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <span className="text-sm">@{clubData.socialMedia.instagram}</span>
                </a>
                <a href={`mailto:${clubData.socialMedia.email}`} className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-colors">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-sm">{clubData.socialMedia.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Join Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Recruitments Closed</h3>
              <p className="text-gray-600 mb-6">
                Thank you for your interest in Akarshan Art Club! Recruitments are currently closed. 
                Please check back next semester or follow us on social media for updates.
              </p>
              <button 
                onClick={closeModal}
                className="w-full bg-yellow-500 text-white font-bold py-3 px-6 rounded-xl hover:bg-yellow-600 transition-colors"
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
