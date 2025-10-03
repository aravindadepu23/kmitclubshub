import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const DUMMY = {
  akarshan: {
    name: 'Akarshan Art Club',
    banner: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1600&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=400&auto=format&fit=crop',
    about: 'Akarshan is the premier art collective at KMIT, dedicated to nurturing creativity and artistic expression. Established in 2015, we bring together students passionate about various art forms including painting, sketching, digital art, sculpture, and mixed media. Our mission is to provide a platform for artists of all skill levels to learn, collaborate, and showcase their work through exhibitions, workshops, and community projects.',
    category: 'Cultural',
    achievements: [
      'Won "Best Art Club" at National Youth Festival 2024',
      'Campus Corridor Mural (60ft) completed in 2024',
      'Art for Change Auction raised ₹3,75,000 for underprivileged artists',
      'Annual Fine Arts Exhibition with 120+ entries',
      'Collaborated with 15+ local artists for community projects',
      'Featured in "Art Today" magazine for innovative campus installations'
    ],
    stats: {
      members: '150+',
      events: '24',
      awards: '8',
      exhibitions: '6'
    },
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
      facebook: 'AkarshanKMIT',
      email: 'akarshan@kmit.edu',
      website: 'akarshan.kmit.edu'
    }
  },
  tech: {
    name: 'Tech Club',
    banner: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=400&auto=format&fit=crop',
    about: 'We explore software, hardware, and emerging technologies with hands-on projects and talks.',
    category: 'Technical',
    achievements: ['Won HackFest 2024', 'Hosted 12 workshops', 'Built campus app'],
    events: [
      { title: 'Intro to Web3', date: '2025-10-05' },
      { title: 'AI Study Jam', date: '2025-10-12' },
    ],
  },
  drama: {
    name: 'Drama Club',
    banner: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400&auto=format&fit=crop',
    about: 'A community for stage plays, improvisation, and acting workshops for enthusiasts.',
    category: 'Cultural',
    achievements: ['State-level theatre finalist', 'Annual play with 500+ audience'],
    events: [
      { title: 'Improv Basics', date: '2025-10-02' },
      { title: 'Monologue Night', date: '2025-10-18' },
    ],
  },
  sports: {
    name: 'Sports Club',
    banner: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1600&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?q=80&w=400&auto=format&fit=crop',
    about: 'We organize tournaments, fitness events, and support various campus sports.',
    category: 'Sports',
    achievements: ['Inter-college champions 2023', 'Marathon 10k with 300 runners'],
    events: [
      { title: 'Basketball Tryouts', date: '2025-10-09' },
      { title: '5K Run', date: '2025-10-21' },
    ],
  },
};

export default function ClubDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const club = DUMMY[id] || DUMMY.tech;

  // Redirect to new dedicated club routes if known
  useEffect(() => {
    const map = {
      akarshan: '/clubs/akarshan',
      tech: '/clubs/tech',
      drama: '/clubs/drama',
      sports: '/clubs/sports',
    };
    if (map[id]) {
      navigate(map[id], { replace: true });
    }
  }, [id, navigate]);

  if (id === 'akarshan') {
    return (
      <div className="p-4 md:p-6 lg:p-8 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <img 
              src={club.banner} 
              alt={club.name} 
              className="w-full h-56 md:h-72 lg:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-6">
                <div className="relative">
                  <img 
                    src={club.logo} 
                    alt={club.name} 
                    className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-xl border-4 border-white object-cover bg-white shadow-lg" 
                  />
                  <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                    {club.category}
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg">
                    {club.name}
                  </h1>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['Visual Arts', 'Exhibitions', 'Workshops', 'Community Projects'].map((tag, i) => (
                      <span key={i} className="px-2 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full border border-white/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2 md:gap-4 mt-4 md:mt-0">
                  <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg text-center">
                    <div className="text-white font-bold text-lg">{club.stats?.members || '150+'}</div>
                    <div className="text-white/80 text-xs">Members</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg text-center">
                    <div className="text-white font-bold text-lg">{club.stats?.events || '24'}</div>
                    <div className="text-white/80 text-xs">Events</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg text-center">
                    <div className="text-white font-bold text-lg">{club.stats?.awards || '8'}</div>
                    <div className="text-white/80 text-xs">Awards</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg text-center">
                    <div className="text-white font-bold text-lg">{club.stats?.exhibitions || '6'}</div>
                    <div className="text-white/80 text-xs">Exhibitions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content grid */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left main column */}
            <div className="lg:col-span-2 space-y-6">
              {/* About Section */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-900">About Akarshan</h2>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">{club.about}</p>
                
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r mb-6">
                  <p className="text-blue-800 font-medium">"Art enables us to find ourselves and lose ourselves at the same time."</p>
                  <p className="text-blue-600 text-sm mt-1">— Thomas Merton</p>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-3">What We Do</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="text-blue-600 bg-blue-50 p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385V4.804zM10 15.5c1.11 0 2.19.19 3.19.542V2.25a.75.75 0 00-.544-.721C11.728 1.148 10.877 1 10 1c-.877 0-1.728.148-2.646.529a.75.75 0 00-.354.672v13.5c0 .31.19.582.461.697 1.121.48 2.375.782 3.689.782zM14.5 4c-1.255 0-2.443.29-3.5.804v10a7.969 7.969 0 003.5-.804V4z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Weekly Workshops</h4>
                      <p className="text-sm text-gray-600">Hands-on sessions covering various art techniques and mediums</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="text-purple-600 bg-purple-50 p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Exhibitions</h4>
                      <p className="text-sm text-gray-600">Showcase your work in our bi-annual art exhibitions</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="text-green-600 bg-green-50 p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Community Projects</h4>
                      <p className="text-sm text-gray-600">Collaborate on murals and public art installations</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="text-red-600 bg-red-50 p-2 rounded-full">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Artist Talks</h4>
                      <p className="text-sm text-gray-600">Learn from established artists and industry professionals</p>
                    </div>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Skills You'll Develop</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {[
                    'Painting', 'Sketching', 'Digital Art', 'Sculpture', 'Printmaking', 
                    'Art History', 'Color Theory', 'Composition', 'Art Critique', 'Exhibition Design',
                    'Mural Painting', 'Mixed Media', 'Figure Drawing', 'Portraiture', 'Landscape Art'
                  ].map((skill, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 border border-blue-100 hover:bg-blue-100 transition-colors cursor-pointer"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Achievements Section */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-1.5 h-6 bg-green-600 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-gray-900">Our Achievements</h2>
                </div>
                <div className="grid gap-4">
                  {club.achievements.map((achievement, index) => (
                    <div 
                      key={index} 
                      className="flex gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
                    >
                      <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-600">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-gray-800">{achievement}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                  <h4 className="font-semibold text-indigo-800 mb-2">Annual Events</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-indigo-700">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      <span>Spring Art Exhibition (March)</span>
                    </li>
                    <li className="flex items-center gap-2 text-indigo-700">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      <span>Art for Charity Auction (August)</span>
                    </li>
                    <li className="flex items-center gap-2 text-indigo-700">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      <span>Annual Art Competition (November)</span>
                    </li>
                    <li className="flex items-center gap-2 text-indigo-700">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      <span>Winter Art & Crafts Fair (December)</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Gallery Section */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-6 bg-purple-600 rounded-full"></div>
                    <h2 className="text-2xl font-bold text-gray-900">Gallery</h2>
                  </div>
                  <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                    View All Photos
                  </button>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-12 gap-2 md:gap-3">
                  {club.gallery.slice(0, 12).map((src, idx) => (
                    <div 
                      key={idx}
                      className={`relative group overflow-hidden rounded-lg ${
                        idx === 0 ? 'md:col-span-6 md:row-span-2 h-48 md:h-64' :
                        [1, 2, 6, 7].includes(idx) ? 'md:col-span-3 h-32 md:h-40' :
                        'md:col-span-2 h-24 md:h-32'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`Artwork ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button className="bg-white/90 text-gray-900 p-2 rounded-full hover:bg-white transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 flex justify-end">
                  <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                    <span>View Full Portfolio</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Upcoming Events */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Upcoming Events</h3>
                  <button className="text-sm text-blue-600 hover:text-blue-800">View All</button>
                </div>
                <div className="space-y-4">
                  {club.events.map((event, index) => (
                    <div key={index} className="group p-3 -mx-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex flex-col items-center justify-center text-white font-bold">
                          <div className="text-xs">{new Date(event.date).toLocaleString('default', { month: 'short' })}</div>
                          <div className="text-lg">{new Date(event.date).getDate()}</div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{event.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{event.time} • {event.location}</p>
                          <p className="text-xs text-gray-500 mt-1 line-clamp-2">{event.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-4 w-full py-2 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                  + Add to Calendar
                </button>
              </div>

              {/* Club Leadership */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Meet the Team</h3>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    {club.crew.length} Members
                  </span>
                </div>
                <div className="space-y-4">
                  {club.crew.slice(0, 4).map((member, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="relative">
                        <img 
                          src={member.img} 
                          alt={member.name} 
                          className="w-12 h-12 rounded-lg object-cover border-2 border-white shadow-sm"
                        />
                        {member.role.includes('President') && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-yellow-800" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-gray-900 truncate">{member.name}</h4>
                        <p className="text-xs text-gray-600 truncate">{member.role}</p>
                        <p className="text-xs text-gray-500 truncate mt-1">{member.bio}</p>
                      </div>
                      <button className="text-blue-600 hover:text-blue-800 p-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </button>
                    </div>
                  ))}
                  {club.crew.length > 4 && (
                    <button className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-medium">
                      View all team members
                    </button>
                  )}
                </div>
              </div>

              {/* Join Club Card */}
              <div className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Join Our Community</h3>
                  <p className="text-indigo-100 mb-6">Be part of KMIT's most vibrant art community</p>
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        const modal = document.getElementById('join-modal');
                        if (modal) modal.showModal();
                      }}
                      className="w-full bg-white text-indigo-700 hover:bg-indigo-50 font-semibold py-3 px-4 rounded-lg transition-colors"
                    >
                      Join Akarshan
                    </button>
                    <button className="w-full text-indigo-100 hover:text-white text-sm font-medium">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>

              {/* Contact & Social */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect With Us</h3>
                <div className="space-y-4">
                  <a 
                    href={`https://instagram.com/${club.socialMedia?.instagram}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-700 hover:text-pink-600 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
                      <svg className="w-4 h-4 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </div>
                    <span>@{club.socialMedia?.instagram || 'akarshan_art_club'}</span>
                  </a>
                  <a 
                    href={`mailto:${club.socialMedia?.email}`}
                    className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span>{club.socialMedia?.email || 'akarshan@kmit.edu'}</span>
                  </a>
                  <a 
                    href={`https://${club.socialMedia?.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-700 hover:text-green-600 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </div>
                    <span>{club.socialMedia?.website || 'akarshan.kmit.edu'}</span>
                  </a>
                </div>
                <div className="mt-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Meeting Schedule</h4>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Every Wednesday</span><br/>
                      4:00 PM - 6:00 PM<br/>
                      <span className="text-gray-500">Fine Arts Block, Room F-12</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-xl overflow-hidden shadow-lg mb-8">
          <img src={club.banner} alt={club.name} className="w-full h-48 md:h-64 lg:h-80 object-cover" />
          <div className="absolute bottom-0 left-6 transform translate-y-1/2 flex items-center gap-4">
            <img src={club.logo} alt={club.name} className="w-16 h-16 md:w-20 md:h-20 rounded-xl border-4 border-white object-cover bg-white" />
            <div>
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 m-0">{club.name}</h1>
              <div className="text-gray-600 text-sm md:text-base">{club.category}</div>
            </div>
          </div>
        </div>

        <div className="h-12"></div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed mb-6">{club.about}</p>

            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-3">Achievements</h3>
            <ul className="list-disc list-inside space-y-2 mb-6">
              {club.achievements.map((a, i) => (
                <li key={i} className="text-gray-700">{a}</li>
              ))}
            </ul>

            {club.gallery && (
              <>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Gallery</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                  {club.gallery.map((src, idx) => (
                    <img key={idx} src={src} alt="gallery" className="w-full h-24 md:h-32 object-cover rounded-lg" />
                  ))}
                </div>
              </>
            )}

            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Gallery</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[1,2,3,4,5,6].map((i) => (
                <img key={i} src={`https://picsum.photos/seed/${id}-${i}/300/200`} alt="gallery" className="w-full h-24 md:h-32 object-cover rounded-lg" />
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h3>
              <ul className="space-y-3">
                {club.events.map((e, i) => (
                  <li key={i} className="text-gray-700">
                    <strong className="text-gray-900">{e.title}</strong> — 
                    <span className="text-gray-600 ml-1">{new Date(e.date).toLocaleDateString()}</span>
                  </li>
                ))}
              </ul>
            </div>
            {club.crew && (
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Club Heads & Core Crew</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {club.crew.map((member, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <img src={member.img} alt={member.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{member.name}</div>
                        <div className="text-xs text-gray-600">{member.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">Join this club</h3>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => alert('Recruitings are closed for now')}
                  className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  Join via Google Form
                </button>
                <button 
                  onClick={() => navigate('/clubs')} 
                  className="w-full px-4 py-3 bg-gray-100 text-gray-800 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                >
                  Back to clubs
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}



