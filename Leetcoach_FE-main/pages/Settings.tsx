import React from 'react';

const Settings: React.FC = () => {

    return (
        <div className="p-4 md:p-6 text-gray-900">
            <h1 className="text-3xl font-bold mb-6">Settings</h1>

            <div className="max-w-2xl space-y-8">
                {/* Profile Section */}
                <div className="bg-card p-6 rounded-xl shadow-card">
                    <h2 className="text-xl font-semibold mb-4">Profile</h2>
                    <div className="flex flex-col sm:flex-row items-center sm:space-x-4 space-y-4 sm:space-y-0">
                        <img src="https://picsum.photos/80/80" alt="User Avatar" className="w-20 h-20 rounded-full" />
                        <div className="text-center sm:text-left">
                            <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors">
                                Change Avatar
                            </button>
                            <p className="text-xs text-gray-500 mt-2">JPG, GIF or PNG. 1MB max.</p>
                        </div>
                    </div>
                    <div className="mt-6 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Username</label>
                            <input type="text" defaultValue="alex_doe" className="w-full bg-gray-50 border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
                            <input type="email" defaultValue="alex.doe@example.com" className="w-full bg-gray-50 border border-border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button className="px-6 py-2 font-semibold bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;