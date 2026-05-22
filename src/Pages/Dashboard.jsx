import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import {
  Home,
  Users,
  MessageCircle,
  Bell,
  Video
} from "lucide-react";

const SERVER_URL = "http://localhost:3000";
const API_URL = `${SERVER_URL}/user/api/v1`;
const API = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

const DEFAULT_USER = {
  _id: "",
  firstname: "User",
  lastname: "",
  bio: "",
  profilePicture: "",
  coverPicture: ""
};

export default function Dashboard() {
  const location = useLocation();
  const initialUser = location.state?.user || getStoredUser();
  const [posts, setPosts] = useState([]);
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [currentUser] = useState(initialUser);
  const profileImage = getImageUrl(currentUser.profilePicture);
  const currentUserName = getUserName(currentUser);

  const loadPosts = useCallback(async () => {
    try {
      const res = await API.get("/all");
      setPosts(res.data.posts || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load posts");
    }
  }, []);

  // load posts
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPosts();
  }, [loadPosts]);

  // create post
  const handleCreatePost = async () => {
    if (!caption && !image) return alert("Write something!");

    const formData = new FormData();
    formData.append("description", caption);
    if (image) formData.append("image", image);

    try {
      setError("");
      await API.post("/create", formData);

      setCaption("");
      setImage(null);
      loadPosts();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create post");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* ================= NAVBAR ================= */}
      <div className="bg-white shadow px-6 py-2 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <h1 className="text-blue-600 text-3xl font-bold">facebook</h1>
          <input
            type="text"
            placeholder="Search Facebook"
            className="bg-gray-100 px-4 py-2 rounded-full w-72 outline-none"
          />
        </div>

        <div className="flex gap-10">
          <Home size={28} className="text-blue-600 cursor-pointer" />
          <Users size={28} className="text-gray-500 cursor-pointer" />
          <Video size={28} className="text-gray-500 cursor-pointer" />
        </div>

        <div className="flex items-center gap-6">
          <MessageCircle />
          <Bell />
          <img
            src={profileImage}
            alt={currentUserName}
            className="w-10 h-10 rounded-full object-cover"
          />
        </div>
      </div>

      {/* ================= BODY ================= */}
      <div className="grid grid-cols-12 gap-6 p-6">

        {/* LEFT SIDEBAR */}
        <div className="col-span-3 space-y-4">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {currentUser.coverPicture && (
              <img
                src={getImageUrl(currentUser.coverPicture)}
                alt=""
                className="w-full h-28 object-cover"
              />
            )}
            <div className="p-4">
              <div className="flex items-center gap-3">
                <img
                  src={profileImage}
                  alt={currentUserName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h2 className="font-semibold">{currentUserName}</h2>
                  <p className="text-sm text-gray-500">{currentUser.email}</p>
                </div>
              </div>
              {currentUser.bio && (
                <p className="text-sm text-gray-600 mt-3">{currentUser.bio}</p>
              )}
            </div>
          </div>
          <SidebarItem text="Friends" />
          <SidebarItem text="Groups" />
          <SidebarItem text="Marketplace" />
          <SidebarItem text="Memories" />
          <SidebarItem text="Saved" />
          <SidebarItem text="Settings" />
        </div>

        {/* CENTER FEED */}
        <div className="col-span-6 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg border border-red-200">
              {error}
            </div>
          )}

          {/* CREATE POST */}
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex gap-3">
              <img
                src={profileImage}
                alt={currentUserName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <input
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder={`What's on your mind, ${currentUserName}?`}
                className="bg-gray-100 flex-1 px-4 py-2 rounded-full outline-none"
              />
            </div>

            <input
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
              className="mt-3"
            />

            <button
              onClick={handleCreatePost}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-3"
            >
              Post
            </button>
          </div>

          {/* POSTS FROM DATABASE */}
          {posts.map((p) => (
            <Post key={p._id} post={p} user={currentUser} />
          ))}
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="col-span-3">
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-semibold mb-4">Contacts</h2>
            <Contact name="Alex" />
            <Contact name="Maya" />
            <Contact name="David" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* COMPONENTS */

function SidebarItem({ text }) {
  return (
    <div className="flex items-center gap-3 p-3 hover:bg-gray-200 rounded-lg cursor-pointer">
      <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
      <p className="font-medium">{text}</p>
    </div>
  );
}

function Post({ post, user }) {
  const authorName = post.user ? getUserName(post.user) : getUserName(user);
  const authorImage = post.user?.profilePicture || user.profilePicture;

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex items-center gap-3">
        <img
          src={getImageUrl(authorImage)}
          alt={authorName}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold">{authorName}</h3>
          <p className="text-sm text-gray-500">Just now</p>
        </div>
      </div>

      <p className="mt-3">{post.description}</p>

      {post.image && (
        <img
          src={getImageUrl(post.image)}
          className="mt-3 rounded-lg"
        />
      )}

      <div className="flex justify-around mt-4 pt-3 border-t text-gray-600">
        <button>Like</button>
        <button>Comment</button>
        <button>Share</button>
      </div>
    </div>
  );
}

function Contact({ name }) {
  return (
    <div className="flex items-center gap-3 p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
      <img src="https://i.pravatar.cc/40" className="rounded-full" />
      <p>{name}</p>
    </div>
  );
}

function getImageUrl(imagePath) {
  if (!imagePath) return "https://i.pravatar.cc/40";
  if (imagePath.startsWith("http")) return imagePath;
  return `${SERVER_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`;
}

function getUserName(user) {
  const fullName = [user?.firstname, user?.lastname].filter(Boolean).join(" ").trim();
  return fullName || user?.username || "User";
}

function getStoredUser() {
  try {
    const savedUser = localStorage.getItem("currentUser");
    return savedUser ? JSON.parse(savedUser) : DEFAULT_USER;
  } catch {
    return DEFAULT_USER;
  }
}
