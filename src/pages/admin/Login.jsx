function Login() {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
  
        <div className="bg-gray-900 p-8 rounded-xl w-full max-w-md">
  
          <h1 className="text-2xl font-bold mb-6">
            Admin Login
          </h1>
  
          <input
            type="email"
            placeholder="Email address"
            className="w-full p-3 mb-4 rounded bg-gray-800 border border-gray-700"
          />
  
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-6 rounded bg-gray-800 border border-gray-700"
          />
  
          <button className="w-full bg-red-600 hover:bg-red-700 p-3 rounded font-semibold">
            Login
          </button>
  
        </div>
  
      </div>
    )
  }
  
  export default Login