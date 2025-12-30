import { Link } from "react-router-dom";
import { AuthContext } from "../Authentication/AuthContext";
import { useState, useContext, useEffect } from "react";
import axios from "axios";

function GoalContainer() {
  const { user } = useContext(AuthContext);
  console.log("GoalContainer",user);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    deadline: "",
    category: "",
    userEmail: ""
  });

  // ✅ keep userEmail synced when user loads
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        userEmail: user
      }));
    }
  }, [user]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!user) {
      alert("Please login first");
      return;
    }

    axios
      .post("http://localhost:3001/goaldata", formData)
      .then(result => {
        console.log(result);
        alert("Goal added successfully!");

        setFormData({
          title: "",
          description: "",
          deadline: "",
          category: "",
          userEmail: user.email 
        });
      })
      .catch(err => console.log(err));
  }

  return (
    <div className="px-20 bg-gray-50 min-h-screen text-black">
      {/* Navbar */}
      <div className="w-full h-[10vh] flex flex-row justify-between py-5">
        <h1 className="font-semibold text-2xl">GoalYatra</h1>

        <div className="flex flex-row gap-10 text-md font-medium">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/goals" className="hover:underline">Goal</Link>
          <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        </div>
      </div>

      <div className="flex flex-row gap-10">
        {/* Sidebar */}
        <div className="w-60 min-h-[90vh] bg-white p-5 rounded-xl shadow-md flex flex-col gap-4 font-medium text-lg">
          <Link to="/goals" className="hover:text-purple-700 hover:font-semibold">Add Goals</Link>
          <Link to="/mygoals" className="hover:text-purple-700 hover:font-semibold">My Goals</Link>
        </div>

        {/* Form */}
        <div className="flex-1">
          <h1 className="text-3xl font-semibold mb-6">Make Your Goal</h1>

          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-xl shadow-md max-w-2xl"
          >
            <div className="flex flex-col gap-6">
              <div>
                <label className="font-medium text-lg">Title</label>
                <input
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="border-2 p-2 rounded-lg w-full"
                />
              </div>

              <div>
                <label className="font-medium text-lg">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  required
                  className="border-2 p-2 rounded-lg w-full resize-none"
                />
              </div>

              <div>
                <label className="font-medium text-lg">Deadline</label>
                <input
                  name="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={handleChange}
                  required
                  className="border-2 p-2 rounded-lg w-full"
                />
              </div>

              <div>
                <label className="font-medium text-lg">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="border-2 p-2 rounded-lg w-full"
                >
                  <option value="" disabled>Select Category</option>
                  <option value="education">Education</option>
                  <option value="fitness">Fitness</option>
                  <option value="finance">Finance</option>
                  <option value="personal_growth">Personal Growth</option>
                  <option value="health">Health & Wellness</option>
                  <option value="mental">Mental Well-being</option>
                  <option value="career">Career</option>
                  <option value="skills">Skill Development</option>
                  <option value="habits">Habit Building</option>
                  <option value="productivity">Productivity</option>
                  <option value="lifestyle">Lifestyle</option>
                  <option value="travel">Travel</option>
                  <option value="spiritual">Spiritual</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800 transition w-1/3 self-end"
              >
                Add Goal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default GoalContainer;
