import React, { useEffect, useState } from 'react';
import {
  HomeIcon,
  ChatBubbleBottomCenterTextIcon,
  WrenchScrewdriverIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const AdminDashboard = ({ token, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMessages, setShowMessages] = useState(false);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/admin/messages', {
          credentials: 'include',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setMessages(data);
        setLoading(false);
      } catch (err) {
        console.error('Error:', err);
        setLoading(false);
      }
    };

    fetchMessages();
  }, [token]);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/messages/${id}`, {
        method: 'DELETE',
        credentials: 'include',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        setMessages(messages.filter((msg) => msg.id !== id));
      }
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-blue-700 to-blue-500 p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-extrabold mb-10">🚀 Admin Panel</h2>
          <nav className="space-y-4 text-base">
            <button className="flex items-center gap-2 hover:translate-x-1 transition">
              <HomeIcon className="w-5 h-5" /> Dashboard
            </button>
            <button
              onClick={() => setShowMessages(true)}
              className="flex items-center gap-2 hover:translate-x-1 transition"
            >
              <WrenchScrewdriverIcon className="w-5 h-5" /> Services
            </button>
          </nav>
        </div>
        <Link
          to="/"
          onClick={() => onLogout()}
          className="mt-10 flex items-center gap-2 text-sm text-red-200 hover:text-white hover:translate-x-1 transition"
        >
          <ArrowRightOnRectangleIcon className="w-5 h-5" /> Logout
        </Link>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 overflow-y-auto">
        {!showMessages ? (
          <div className="text-center mt-32">
            <h1 className="text-4xl font-bold mb-4">Welcome Admin 🎉</h1>
            <p className="text-gray-300">Please use the sidebar to view contact messages.</p>
          </div>
        ) : loading ? (
          <p>Loading...</p>
        ) : messages.length === 0 ? (
          <p className="text-gray-400">No messages found.</p>
        ) : (
          <>
            <h1 className="text-4xl font-bold mb-8 flex items-center gap-2">
              📥 Contact Messages
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className="bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:shadow-xl transition"
                >
                  <h2 className="text-lg font-semibold text-blue-400 mb-2">{msg.name}</h2>
                  <p className="text-sm mb-1">
                    <span className="font-semibold text-white/80">Email:</span> {msg.email}
                  </p>
                  <p className="text-sm text-gray-300 mt-2">{msg.message}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    <strong>Sent:</strong>{' '}
                    {new Date(msg.created_at + 'Z').toLocaleString('en-US', {
                      timeZone: 'Africa/Mogadishu',
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: true,
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                  <button
                    onClick={() => handleDelete(msg.id)}
                    className="mt-4 px-4 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
