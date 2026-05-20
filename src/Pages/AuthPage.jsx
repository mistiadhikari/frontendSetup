import { Link } from "react-router-dom";


const AuthPage = () => {
  return (
    <div className="bg-gray-100 h-screen flex items-center justify-center">
      <div className="w-[1000px] flex justify-between items-center">

        {/* LEFT SIDE */}
        <div className="w-1/2 pr-10">
          <h1 className="text-blue-600 text-6xl font-bold mb-4">facebook</h1>
          <p className="text-2xl">
            Facebook helps you connect and share with the people in your life.
          </p>
        </div>

        {/* RIGHT SIDE LOGIN CARD */}
        <div className="w-[380px]">
          <div className="bg-white p-5 rounded-lg shadow-lg">
            <input
              type="text"
              placeholder="Email address or phone number"
              className="w-full p-3 border rounded mb-3"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border rounded mb-3"
            />

            <button className="w-full bg-blue-600 text-white p-3 rounded font-bold text-lg">
              Log in
            </button>

            <p className="text-center text-blue-600 mt-3 cursor-pointer">
              Forgotten password?
            </p>

            <hr className="my-4" />

            <Link to="/signup">
              <button className="w-full bg-green-500 text-white p-3 rounded font-bold">
                Create new account
              </button>
            </Link>
          </div>

          <p className="text-center mt-5">
            <span className="font-bold">Create a Page</span> for a celebrity, brand or business.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;