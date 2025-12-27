import React, { useEffect, useState } from 'react'
import { Mail, Calendar, User, MessageCircle, Trash2, Eye, CheckCircle, Clock } from 'lucide-react'

const ContactMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalMessages: 0,
        pendingMessages: 0,
        readMessages: 0,
        repliedMessages: 0
    });
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        fetchMessages();
        fetchStats();
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await fetch('http://localhost:4030/contactmessages');
            const data = await response.json();
            setMessages(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching messages:', error);
            setLoading(false);
        }
    }

    const fetchStats = async () => {
        try {
            const response = await fetch('http://localhost:4030/contactstats');
            const data = await response.json();
            setStats(data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    }

    const updateStatus = async (messageId, newStatus) => {
        try {
            const response = await fetch('http://localhost:4030/updatemessagestatus', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messageId, status: newStatus })
            });
            const data = await response.json();
            if (data.success) {
                fetchMessages();
                fetchStats();
            }
        } catch (error) {
            console.error('Error updating status:', error);
        }
    }

    const deleteMessage = async (messageId) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                const response = await fetch('http://localhost:4030/deletecontactmessage', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ messageId })
                });
                const data = await response.json();
                if (data.success) {
                    fetchMessages();
                    fetchStats();
                }
            } catch (error) {
                console.error('Error deleting message:', error);
            }
        }
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending':
                return 'bg-orange-100 text-orange-700 border-orange-300';
            case 'Read':
                return 'bg-blue-100 text-blue-700 border-blue-300';
            case 'Replied':
                return 'bg-green-100 text-green-700 border-green-300';
            default:
                return 'bg-gray-100 text-gray-700 border-gray-300';
        }
    }

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Pending':
                return <Clock size={16} />;
            case 'Read':
                return <Eye size={16} />;
            case 'Replied':
                return <CheckCircle size={16} />;
            default:
                return <MessageCircle size={16} />;
        }
    }

    const filteredMessages = messages.filter(msg => {
        if (filter === 'All') return true;
        return msg.status === filter;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#3498db]"></div>
            </div>
        )
    }

    return (
        <div className="min-h-screen p-6 bg-gray-50">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-[#2c3e50] mb-2">Contact Messages</h1>
                <p className="text-gray-600">Manage customer inquiries and messages</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-4">
                <div className="p-6 bg-white border-l-4 border-blue-500 shadow-md rounded-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="mb-1 text-sm text-gray-600">Total Messages</p>
                            <p className="text-3xl font-bold text-[#2c3e50]">{stats.totalMessages}</p>
                        </div>
                        <MessageCircle className="text-blue-500" size={40} />
                    </div>
                </div>

                <div className="p-6 bg-white border-l-4 border-orange-500 shadow-md rounded-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="mb-1 text-sm text-gray-600">Pending</p>
                            <p className="text-3xl font-bold text-[#2c3e50]">{stats.pendingMessages}</p>
                        </div>
                        <Clock className="text-orange-500" size={40} />
                    </div>
                </div>

                <div className="p-6 bg-white border-l-4 border-blue-600 shadow-md rounded-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="mb-1 text-sm text-gray-600">Read</p>
                            <p className="text-3xl font-bold text-[#2c3e50]">{stats.readMessages}</p>
                        </div>
                        <Eye className="text-blue-600" size={40} />
                    </div>
                </div>

                <div className="p-6 bg-white border-l-4 border-green-500 shadow-md rounded-xl">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="mb-1 text-sm text-gray-600">Replied</p>
                            <p className="text-3xl font-bold text-[#2c3e50]">{stats.repliedMessages}</p>
                        </div>
                        <CheckCircle className="text-green-500" size={40} />
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="p-4 mb-6 bg-white shadow-md rounded-xl">
                <div className="flex flex-wrap gap-2">
                    {['All', 'Pending', 'Read', 'Replied'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                                filter === status
                                    ? 'bg-[#3498db] text-white shadow-md'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Messages List */}
            <div className="space-y-4">
                {filteredMessages.length === 0 ? (
                    <div className="p-20 text-center bg-white shadow-md rounded-xl">
                        <MessageCircle className="mx-auto mb-4 text-gray-400" size={64} />
                        <h3 className="mb-2 text-2xl font-semibold text-gray-600">No Messages Found</h3>
                        <p className="text-gray-500">
                            {filter === 'All' 
                                ? 'No contact messages yet' 
                                : `No ${filter.toLowerCase()} messages`}
                        </p>
                    </div>
                ) : (
                    filteredMessages.map((message) => (
                        <div key={message._id} className="overflow-hidden transition-all bg-white shadow-md rounded-xl hover:shadow-lg">
                            <div className="p-6">
                                {/* Header */}
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-full bg-[#3498db]/10 flex items-center justify-center">
                                            <User className="text-[#3498db]" size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-[#2c3e50]">{message.name}</h3>
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Mail size={14} />
                                                <span>{message.email}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className={`flex items-center gap-2 px-3 py-1 rounded-full border-2 ${getStatusColor(message.status)}`}>
                                            {getStatusIcon(message.status)}
                                            <span className="text-sm font-semibold">{message.status}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Subject */}
                                <div className="mb-4">
                                    <p className="mb-1 text-sm text-gray-500">Subject:</p>
                                    <h4 className="text-lg font-semibold text-[#2c3e50]">{message.subject}</h4>
                                </div>

                                {/* Message */}
                                <div className="mb-4">
                                    <p className="mb-1 text-sm text-gray-500">Message:</p>
                                    <p className="p-4 text-gray-700 rounded-lg bg-gray-50">{message.message}</p>
                                </div>

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Calendar size={14} />
                                        <span>
                                            {new Date(message.date).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'long',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>

                                    <div className="flex gap-2">
                                        {message.status === 'Pending' && (
                                            <button
                                                onClick={() => updateStatus(message._id, 'Read')}
                                                className="flex items-center gap-2 px-4 py-2 font-semibold text-white transition-all bg-blue-500 rounded-lg hover:bg-blue-600"
                                            >
                                                <Eye size={16} />
                                                Mark as Read
                                            </button>
                                        )}
                                        {message.status === 'Read' && (
                                            <button
                                                onClick={() => updateStatus(message._id, 'Replied')}
                                                className="flex items-center gap-2 px-4 py-2 font-semibold text-white transition-all bg-green-500 rounded-lg hover:bg-green-600"
                                            >
                                                <CheckCircle size={16} />
                                                Mark as Replied
                                            </button>
                                        )}
                                        <button
                                            onClick={() => deleteMessage(message._id)}
                                            className="flex items-center gap-2 px-4 py-2 font-semibold text-white transition-all bg-red-500 rounded-lg hover:bg-red-600"
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default ContactMessages;