import React from 'react'

function ProfileScreen() {
    return (
        <div className="bg-gray-100 min-h-screen p-6">

            <h1 className="text-xl font-semibold mb-4">Profile</h1>

            <div className="grid grid-cols-4 gap-6">

                {/* LEFT PROFILE */}
                <div className="bg-white p-5 rounded-xl shadow col-span-1">

                    <div className="text-center">
                        <img
                            src="https://i.pravatar.cc/100"
                            className="w-24 h-24 rounded-full mx-auto mb-3"
                        />
                        <h2 className="font-semibold">Christina Mason</h2>
                        <p className="text-gray-500 text-sm">Lead Developer</p>

                        <div className="flex gap-2 justify-center mt-3">
                            <button className="bg-blue-600 text-white px-3 py-1 rounded">
                                Follow
                            </button>
                            <button className="bg-gray-200 px-3 py-1 rounded">
                                Message
                            </button>
                        </div>
                    </div>

                    {/* Skills */}
                    <div className="mt-5">
                        <h3 className="text-sm font-semibold mb-2">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {["HTML", "JS", "React", "Redux", "UI"].map((skill, i) => (
                                <span
                                    key={i}
                                    className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* About */}
                    <div className="mt-5 text-sm text-gray-600">
                        <p>📍 Lives in San Francisco</p>
                        <p>💼 Works at GitHub</p>
                        <p>🎓 From Boston</p>
                    </div>
                </div>

                {/* RIGHT FEED */}
                <div className="col-span-3 bg-white p-5 rounded-xl shadow">

                    <h2 className="font-semibold mb-4">Activities</h2>

                    {/* Activity Item */}
                    <div className="border-b pb-4 mb-4">
                        <p className="text-sm">
                            <span className="font-semibold">Vanessa Tucker</span> started following Christina
                        </p>
                        <p className="text-xs text-gray-500">Today 7:51 pm</p>
                    </div>

                    <div className="border-b pb-4 mb-4">
                        <p className="text-sm">
                            <span className="font-semibold">Charles Hall</span> posted something
                        </p>
                        <p className="text-xs text-gray-500">Today 7:21 pm</p>

                        <div className="bg-gray-100 p-3 rounded mt-2 text-sm">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit...
                        </div>

                        <button className="mt-2 text-red-500 text-sm">❤️ Like</button>
                    </div>

                    {/* Images */}
                    <div className="border-b pb-4 mb-4">
                        <p className="text-sm font-semibold">William Harris posted photos</p>

                        <div className="grid grid-cols-2 gap-3 mt-3">
                            <img
                                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
                                className="rounded-lg h-40 w-full object-cover"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
                                className="rounded-lg h-40 w-full object-cover"
                            />
                        </div>

                        <button className="mt-2 text-red-500 text-sm">❤️ Like</button>
                    </div>

                    {/* Load More */}
                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4">
                        Load more
                    </button>

                </div>

            </div>
        </div>
    )
}

export default ProfileScreen
