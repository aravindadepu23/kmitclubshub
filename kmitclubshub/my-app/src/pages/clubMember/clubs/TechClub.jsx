import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function TechClub() {
  const navigate = useNavigate();
  const [showJoinModal, setShowJoinModal] = useState(false);

  const clubData = {
    name: 'Tech Innovators Club',
    tagline: 'Code. Build. Innovate.',
    banner: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop',
    logo: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=400&auto=format&fit=crop',
    about: 'Tech Innovators Club is KMIT\'s premier technology community where students explore cutting-edge technologies, build innovative projects, and collaborate on real-world solutions. From web development to AI/ML, blockchain to cloud computing, we cover it all. Join us to enhance your technical skills, participate in hackathons, and connect with industry experts.',
    category: 'Technical',
    stats: {
      members: '200+',
      projects: '45',
      hackathons: '12',
      workshops: '30'
    },
    achievements: [
      'Won Smart India Hackathon 2024 - National Champions',
      'Built campus management app used by 5000+ students',
      'Hosted TechFest 2024 with 800+ participants',
      'Published 15+ research papers in AI/ML conferences',
      'Partnered with Google Developer Student Clubs',
      'Conducted 30+ technical workshops this year'
    ],
    events: [
      { 
        title: 'Web3 & Blockchain Workshop', 
        date: '2025-10-08',
        time: '2:00 PM - 5:00 PM',
        location: 'Computer Lab, Block C',
        description: 'Learn blockchain fundamentals and build your first DApp with Ethereum.'
      },
      { 
        title: 'AI/ML Bootcamp', 
        date: '2025-10-15',
        time: '10:00 AM - 4:00 PM',
        location: 'Seminar Hall',
        description: 'Intensive hands-on session on machine learning with Python and TensorFlow.'
      },
      { 
        title: 'HackNight 2024', 
        date: '2025-10-22',
        time: '6:00 PM - 6:00 AM',
        location: 'Innovation Lab',
        description: '12-hour overnight hackathon. Build, compete, and win exciting prizes!'
      },
      { 
        title: 'Cloud Computing with AWS', 
        date: '2025-10-28',
        time: '3:00 PM - 6:00 PM',
        location: 'Online (Zoom)',
        description: 'Learn AWS services and deploy your first cloud application.'
      }
    ],
    crew: [
      { 
        role: 'Club President', 
        name: 'Arjun Reddy', 
        img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
        bio: 'Full-stack developer. Won 5 hackathons. Passionate about AI and open source.'
      },
      { 
        role: 'Vice President', 
        name: 'Priya Nair', 
        img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop',
        bio: 'ML enthusiast. Published researcher. Google Summer of Code participant.'
      },
      { 
        role: 'Technical Lead', 
        name: 'Karthik Sharma', 
        img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
        bio: 'Backend specialist. Cloud architect. AWS certified solutions architect.'
      },
      { 
        role: 'Events Head', 
        name: 'Sneha Patel', 
        img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
        bio: 'Organizes hackathons and workshops. Frontend developer and UI/UX designer.'
      },
      { 
        role: 'Projects Lead', 
        name: 'Rahul Kumar', 
        img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300&auto=format&fit=crop',
        bio: 'Manages club projects. DevOps engineer. Docker and Kubernetes expert.'
      },
      { 
        role: 'Community Manager', 
        name: 'Divya Singh', 
        img: 'https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?q=80&w=300&auto=format&fit=crop',
        bio: 'Builds tech community. Content creator. Blockchain developer.'
      }
    ],
    techStack: [
      { name: 'React', icon: '⚛️' },
      { name: 'Python', icon: '🐍' },
      { name: 'Node.js', icon: '🟢' },
      { name: 'AWS', icon: '☁️' },
      { name: 'Docker', icon: '🐳' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'TensorFlow', icon: '🧠' },
      { name: 'Blockchain', icon: '⛓️' }
    ],
    projects: [
      { name: 'Campus Connect App', tech: 'React Native, Node.js', status: 'Live' },
      { name: 'AI Attendance System', tech: 'Python, OpenCV', status: 'Beta' },
      { name: 'Smart Library System', tech: 'MERN Stack', status: 'Development' },
      { name: 'Blockchain Voting', tech: 'Solidity, Web3', status: 'Research' }
    ],
    socialMedia: {
      github: 'kmit-tech-club',
      linkedin: 'kmit-tech-innovators',
      email: 'tech@kmit.edu',
      discord: 'discord.gg/kmittech'
    }
  };

  const handleJoinClick = () => {
    setShowJoinModal(true);
  };

  const closeModal = () => {
    setShowJoinModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Tech-themed Hero */}
      <div className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/50 to-purple-600/50"></div>
        
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        
        {/* Floating Code Elements */}
        <div className="absolute top-20 left-10 text-green-400 font-mono text-sm opacity-50 animate-pulse">
          {'<code>'}
        </div>
        <div className="absolute bottom-40 right-20 text-blue-400 font-mono text-sm opacity-50 animate-pulse delay-100">
          {'function() {}'}
        </div>
        
        <div className="relative h-full flex items-end p-8 md:p-12">
          <div className="max-w-7xl mx-auto w-full">
            <div className="flex flex-col md:flex-row items-end gap-6">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
                <img 
                  src={clubData.logo}
                  alt="Logo"
                  className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl object-cover border-4 border-blue-400 shadow-2xl"
                />
              </div>
              <div className="flex-1">
                <div className="inline-block px-4 py-1 bg-blue-500 text-white rounded-full text-sm font-bold mb-3">
                  {clubData.category}
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg font-mono">
                  {clubData.name}
                </h1>
                <p className="text-xl text-blue-200 font-mono">{clubData.tagline}</p>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {Object.entries(clubData.stats).map(([key, value]) => (
                  <div key={key} className="bg-white/10 backdrop-blur-md p-3 rounded-xl text-center border border-blue-400/30">
                    <div className="text-2xl font-bold text-white font-mono">{value}</div>
                    <div className="text-xs text-blue-200 capitalize">{key}</div>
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
            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-blue-500/30">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-white">About Us</h2>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">{clubData.about}</p>
              
              <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-l-4 border-blue-500 p-5 rounded-r-xl">
                <p className="text-blue-200 font-medium font-mono">"The best way to predict the future is to invent it."</p>
                <p className="text-blue-400 text-sm mt-2">— Alan Kay</p>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-bold text-white mb-4">Tech Stack We Work With</h3>
                <div className="grid grid-cols-4 gap-4">
                  {clubData.techStack.map((tech) => (
                    <div key={tech.name} className="bg-slate-700/50 p-4 rounded-xl text-center hover:bg-slate-700 transition-colors border border-slate-600">
                      <div className="text-3xl mb-2">{tech.icon}</div>
                      <div className="text-sm text-gray-300 font-medium">{tech.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Projects */}
            <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-blue-500/30">
              <h2 className="text-3xl font-bold text-white mb-6">Active Projects</h2>
              <div className="grid gap-4">
                {clubData.projects.map((project, idx) => (
                  <div key={idx} className="bg-slate-700/50 p-5 rounded-xl border border-slate-600 hover:border-blue-500/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-bold text-white mb-1">{project.name}</h4>
                        <p className="text-sm text-gray-400 font-mono">{project.tech}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        project.status === 'Live' ? 'bg-green-500/20 text-green-400' :
                        project.status === 'Beta' ? 'bg-yellow-500/20 text-yellow-400' :
                        project.status === 'Development' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-purple-500/20 text-purple-400'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl p-8 shadow-2xl border border-green-500/30">
              <h2 className="text-3xl font-bold text-white mb-6">Our Achievements</h2>
              <div className="space-y-4">
                {clubData.achievements.map((achievement, idx) => (
                  <div key={idx} className="flex gap-4 items-start bg-slate-800/50 p-4 rounded-xl">
                    <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-300 flex-1">{achievement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Join CTA */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
              <div className="text-center">
                <div className="w-20 h-20 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3">Join the Tech Revolution</h3>
                <p className="text-blue-100 mb-6">Build the future with us</p>
                <button 
                  onClick={handleJoinClick}
                  className="w-full bg-white text-blue-600 font-bold py-4 px-6 rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
                >
                  Join Tech Club
                </button>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-blue-500/30">
              <h3 className="text-xl font-bold text-white mb-4">Upcoming Events</h3>
              <div className="space-y-4">
                {clubData.events.slice(0, 3).map((event, idx) => (
                  <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2 bg-slate-700/30 rounded-r-lg">
                    <h4 className="font-semibold text-white">{event.title}</h4>
                    <p className="text-sm text-gray-400 mt-1 font-mono">{event.time}</p>
                    <p className="text-xs text-gray-500">{event.location}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Members */}
            <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-blue-500/30">
              <h3 className="text-xl font-bold text-white mb-4">Core Team</h3>
              <div className="space-y-3">
                {clubData.crew.slice(0, 4).map((member, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2 hover:bg-slate-700/50 rounded-xl transition-colors">
                    <img src={member.img} alt={member.name} className="w-12 h-12 rounded-lg object-cover border-2 border-blue-500" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-white text-sm truncate">{member.name}</h4>
                      <p className="text-xs text-gray-400 truncate">{member.role}</p>
                    </div>
                  </div>
                ))}
                <button className="w-full text-center text-sm text-blue-400 hover:text-blue-300 font-medium pt-2">
                  View All Members →
                </button>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-slate-800 rounded-2xl p-6 shadow-2xl border border-blue-500/30">
              <h3 className="text-xl font-bold text-white mb-4">Connect With Us</h3>
              <div className="space-y-3">
                <a href={`https://github.com/${clubData.socialMedia.github}`} className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-mono">/{clubData.socialMedia.github}</span>
                </a>
                <a href={`mailto:${clubData.socialMedia.email}`} className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="text-sm">{clubData.socialMedia.email}</span>
                </a>
                <a href={`https://${clubData.socialMedia.discord}`} className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors">
                  <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-mono">{clubData.socialMedia.discord}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Join Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full shadow-2xl border border-blue-500/30" onClick={(e) => e.stopPropagation()}>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Recruitments Closed</h3>
              <p className="text-gray-400 mb-6">
                Thank you for your interest in Tech Innovators Club! Recruitments are currently closed. 
                Join our Discord community to stay updated on future opportunities.
              </p>
              <button 
                onClick={closeModal}
                className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors"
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
