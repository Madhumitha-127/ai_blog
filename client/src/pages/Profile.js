import Navbar from "../components/Navbar.js";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
        <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 w-full max-w-md">
          
          {/* Avatar */}
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 
                            flex items-center justify-center text-white text-3xl font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>

          {/* User Info */}
          <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white">
            {user?.name}
          </h2>

          <p className="text-center text-gray-500 dark:text-gray-300 mt-1">
            {user?.email}
          </p>

          <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Member since AI Blog 🚀
          </div>
        </div>
      </div>
    </>
  );
}
