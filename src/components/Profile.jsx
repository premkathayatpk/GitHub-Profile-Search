import React, { useEffect, useState } from "react";
import { LuUsersRound } from "react-icons/lu";
import { IoLocationOutline } from "react-icons/io5";
import { FaLink } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import { IoMdTime } from "react-icons/io";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";

const Profile = () => {
  const [userName, setUserName] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString(),
  );

  const BASE_URL = "https://api.github.com/users";

  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getUser = async (userName) => {
    const res = await fetch(`${BASE_URL}/${userName}`);
    if (!res.ok) return null;
    return res.json();
  };

  const getRepos = async (userName) => {
    const res = await fetch(`${BASE_URL}/${userName}/repos?sort=updated`);
    if (!res.ok) return [];
    return res.json();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (userName.trim().length <= 0) {
      alert("Please! Enter User name");
      return;
    }
    const userData = await getUser(userName);
    if (userData) {
      const repoData = await getRepos(userName);
      setUser(userData);
      setRepos(repoData);
    } else {
      alert("User Not Found");
    }
    setUserName("");
  };

  return (
    <div className="bg-gray-100 min-h-screen p-10">
      <div>
        <form
          onSubmit={handleSubmit}
          className="text-center py-5 text-xl font-semibold"
        >
          <input
            type="text"
            placeholder="Enter GitHub UserName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="border-2 border-orange-600 px-5 py-1 rounded-l-xl bg-white focus:outline-none"
          />
          <button className="border-2 border-orange-600 font-bold rounded-r-xl py-1 px-3 bg-green-800 text-white hover:bg-green-700">
            Search
          </button>
        </form>
      </div>

      <div className="flex flex-wrap justify-around bg-white py-20 px-5 rounded-2xl shadow-lg">
        {!user ? (
          <div className="text-center">
            <h1 className="text-2xl text-gray-400">
              Search a GitHub username to see the profile
            </h1>
          </div>
        ) : (
          <div className="max-w-xs">
            <img
              src={user.avatar_url}
              alt="profile"
              className="rounded-full w-64 h-64 border-4 border-orange-500 mb-4"
            />
            <h1 className="text-2xl font-semibold ">{user.name}</h1>
            <p className="text-xl text-gray-400 mb-4">{user.login}</p>

            <div className="space-y-3">
              <p className="flex items-center gap-2">
                <LuUsersRound />
                <span className="font-bold">{user.followers}</span>{" "}
                <span className="text-gray-700">followers</span> ·
                <span className="font-bold">{user.following}</span>{" "}
                <span className="text-gray-700">following</span>
              </p>

              {user.company && (
                <p className="flex gap-2 items-center text-gray-700">
                  <HiOutlineBuildingOffice2 /> {user.company}
                </p>
              )}

              {user.location && (
                <p className="flex gap-2 items-center text-gray-700">
                  <IoLocationOutline /> {user.location}
                </p>
              )}

              <p className="flex gap-2 items-center text-orange-600 font-mono font-bold">
                <IoMdTime /> {currentTime}
              </p>

              {user.email && (
                <p className="flex gap-2 items-center text-gray-700">
                  <MdOutlineMail /> {user.email}
                </p>
              )}

              {user.blog && (
                <p className="flex gap-2 items-center text-blue-500 hover:underline">
                  <FaLink />
                  <a
                    href={
                      user.blog.startsWith("http")
                        ? user.blog
                        : `https://${user.blog}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {user.blog}
                  </a>
                </p>
              )}
            </div>
          </div>
        )}

        {/* Repositories List */}
        <div className="w-full md:w-1/2 space-y-5 mt-10 md:mt-0">
          {user && (
            <h1 className="text-3xl font-bold py-4 border-b-2 border-gray-300">
              Repositories
            </h1>
          )}
          {repos.map((repo) => (
            <div
              key={repo.id}
              className="border-b-2 pb-4 border-gray-100 space-y-2 hover:bg-gray-50 p-2 transition rounded"
            >
              <h1 className="text-blue-500 text-2xl font-semibold flex items-center gap-2">
                <a href={repo.html_url} target="_blank" rel="noreferrer">
                  {repo.name}
                </a>
                <span className="border rounded-xl px-2 text-gray-500 text-xs uppercase tracking-wider">
                  {repo.visibility}
                </span>
              </h1>
              <p className="text-gray-600">
                {repo.description || "No description provided."}
              </p>
              <p className="text-gray-400 text-sm italic">
                Updated: {new Date(repo.updated_at).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
