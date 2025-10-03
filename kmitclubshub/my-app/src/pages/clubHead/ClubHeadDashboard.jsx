import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, UserPlus, Settings } from 'lucide-react';

const ClubHeadDashboard = () => {
  const navigate = useNavigate();

  const go = (path) => navigate(`/clubhead/${path}`);

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Club Head Dashboard</h1>
        <p className="text-gray-600 mt-1">Quick overview and primary actions</p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-blue-50 mr-3"><Users className="w-5 h-5 text-blue-700"/></div>
            <div>
              <p className="text-xs text-gray-500">Total Members</p>
              <p className="text-xl font-semibold text-gray-900">—</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-green-50 mr-3"><Calendar className="w-5 h-5 text-green-700"/></div>
            <div>
              <p className="text-xs text-gray-500">Upcoming Events</p>
              <p className="text-xl font-semibold text-gray-900">—</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <div className="flex items-center">
            <div className="p-3 rounded-lg bg-amber-50 mr-3"><UserPlus className="w-5 h-5 text-amber-700"/></div>
            <div>
              <p className="text-xs text-gray-500">Pending Requests</p>
              <p className="text-xl font-semibold text-gray-900">—</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button onClick={() => go('members/add')} className="bg-white rounded-xl border border-gray-200 p-5 text-left hover:border-blue-200">
          <div className="flex items-center">
            <div className="p-2 rounded-lg bg-blue-50 mr-3"><UserPlus className="w-5 h-5 text-blue-700"/></div>
            <div>
              <p className="font-semibold text-gray-800">Add Members</p>
              <p className="text-sm text-gray-600">Invite new members</p>
            </div>
          </div>
        </button>
        <button onClick={() => go('events/create')} className="bg-white rounded-xl border border-gray-200 p-5 text-left hover:border-blue-200">
          <div className="flex items-center">
            <div className="p-2 rounded-lg bg-purple-50 mr-3"><Calendar className="w-5 h-5 text-purple-700"/></div>
            <div>
              <p className="font-semibold text-gray-800">Create Event</p>
              <p className="text-sm text-gray-600">Schedule a club event</p>
            </div>
          </div>
        </button>
        <button onClick={() => go('settings')} className="bg-white rounded-xl border border-gray-200 p-5 text-left hover:border-blue-200">
          <div className="flex items-center">
            <div className="p-2 rounded-lg bg-gray-100 mr-3"><Settings className="w-5 h-5 text-gray-700"/></div>
            <div>
              <p className="font-semibold text-gray-800">Club Settings</p>
              <p className="text-sm text-gray-600">Manage preferences</p>
            </div>
          </div>
        </button>
      </section>
    </div>
  );
};

export default ClubHeadDashboard;
