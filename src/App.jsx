import React from "react";
import Profile from "./components/Profile";

const App = () => {
  return (
    <div className="p-10 min-h-[100vh]   ">
      <h1 className="text-center text-2xl font-bold py-5">
        GitHub Profile Search
      </h1>
      <Profile />
    </div>
  );
};

export default App;
