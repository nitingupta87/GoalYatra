import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../Authentication/AuthContext";


import { useEffect, useState } from "react";
import axios from "axios";

function MyGoals() {
  const { user } = useContext(AuthContext);
  console.log("mygoal",user);
  const [goals, setGoals] = useState([]);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [taskData, setTaskData] = useState({ name: "", deadline: "", status: "Pending" });
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if(!user)return;
    axios.get("http://localhost:3001/goaldata" ,{
      params: { email: user}
    })
      .then(res => setGoals(res.data))
      .catch(err => console.log(err));
  }, [user]);

  function handleTaskChange(e) {
    setTaskData({ ...taskData, [e.target.name]: e.target.value });
  }

  function addTask(e) {
    e.preventDefault();
    axios.post(`http://localhost:3001/goal/${selectedGoal._id}/task`, taskData)
      .then(res => {
        setSelectedGoal(res.data);
        setTaskData({ name: "", deadline: "", status: "Pending" });
      })
      .catch(err => console.log(err));
  }

  function updateStatus(index, status) {
    axios.put(`http://localhost:3001/goal/${selectedGoal._id}/task/${index}`, { status })
      .then(res => setSelectedGoal(res.data))
      .catch(err => console.log(err));
  }

  useEffect(() => {
    if (!selectedGoal) return;
    const today = new Date();
    const notif = [];

    const goalDaysLeft = Math.ceil((new Date(selectedGoal.deadline) - today) / (1000 * 60 * 60 * 24));
    if (goalDaysLeft <= 3 && goalDaysLeft >= 0) {
      notif.push(`⚠ Goal "${selectedGoal.title}" deadline is in ${goalDaysLeft} day(s)!`);
    }

    selectedGoal.tasks?.forEach(task => {
      if (task.deadline) {
        const taskDaysLeft = Math.ceil((new Date(task.deadline) - today) / (1000 * 60 * 60 * 24));
        if (taskDaysLeft <= 3 && taskDaysLeft >= 0 && task.status !== "Completed") {
          notif.push(`⚠ Task "${task.name}" deadline is in ${taskDaysLeft} day(s)!`);
        }
      }
    });

    setNotifications(notif);
  }, [selectedGoal]);

  const completedTasks = selectedGoal?.tasks?.filter(t => t.status === "Completed").length || 0;
  const progress = selectedGoal?.tasks?.length ? Math.round((completedTasks / selectedGoal.tasks.length) * 100) : 0;

  return (
    <div className="px-20 bg-gray-50 min-h-screen text-black">

    <div className="w-full h-[10vh] flex flex-row justify-between py-5">
      <h1 className="font-semibold text-2xl">GoalYatra</h1>

      <div className="flex flex-row gap-10 text-md font-medium">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/goals" className="hover:underline">Goal</Link>
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        
      </div>
    </div>


      <div className="flex flex-row gap-10">
       
        <div className="w-60 min-h-[90vh] bg-white p-5 rounded-xl shadow-md flex flex-col gap-4 font-medium text-lg">
          <Link to="/goals" className="hover:text-purple-700 hover:font-semibold">Add Goals</Link>
          <Link to="/mygoals" className="hover:text-purple-700 hover:font-semibold">My Goals</Link>
        </div>

       
        <div className="flex-1">
       
          {!selectedGoal && (
            <>
              <h1 className="text-3xl font-semibold mb-6">Your Goals</h1>
              <div className="grid grid-cols-2 gap-6">
                {goals.map(goal => (
                  <div
                    key={goal._id}
                    onClick={() => setSelectedGoal(goal)}
                    className="p-5 bg-white rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-all"
                  >
                    <h2 className="text-xl font-semibold mb-2">{goal.title}</h2>
                    <p className="text-gray-500">{goal.category}</p>
                    <p className="text-gray-400 text-sm mt-1">Deadline: {new Date(goal.deadline).toDateString()}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          
          {selectedGoal && (
            <>
              <div className="mb-6 flex justify-between items-center">
                <h1 className="text-3xl font-semibold">{selectedGoal.title}</h1>
                <button
                  onClick={() => setSelectedGoal(null)}
                  className="text-blue-600 hover:underline"
                >
                  ← Back
                </button>
              </div>

              
              {notifications.length > 0 && (
                <div className="mb-6 bg-yellow-100 border-l-4 border-yellow-400 p-4 rounded-lg">
                  {notifications.map((note, idx) => (
                    <p key={idx} className="text-yellow-800">{note}</p>
                  ))}
                </div>
              )}

              
              <form onSubmit={addTask} className="bg-white p-6 rounded-xl shadow-md mb-8">
                <h2 className="text-2xl font-semibold mb-4">Add Task</h2>
                <div className="flex flex-col gap-3">
                  <input
                    name="name"
                    value={taskData.name}
                    onChange={handleTaskChange}
                    placeholder="Task Name"
                    required
                    className="border-2 p-2 rounded-lg w-full"
                  />
                  <input
                    type="date"
                    name="deadline"
                    value={taskData.deadline}
                    onChange={handleTaskChange}
                    className="border-2 p-2 rounded-lg w-full"
                  />
                  <select
                    name="status"
                    value={taskData.status}
                    onChange={handleTaskChange}
                    className="border-2 p-2 rounded-lg w-full"
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                  <button className="bg-purple-700 text-white px-6 py-2 rounded-lg hover:bg-purple-800 transition">
                    Add Task
                  </button>
                </div>
              </form>

             
              <div className="grid gap-4 mb-6">
                {selectedGoal.tasks?.map((task, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    <div>
                      <p className="font-medium text-lg">{task.name}</p>
                      <p className="text-gray-500 text-sm">
                        Deadline: {task.deadline ? new Date(task.deadline).toDateString() : "No deadline"}
                      </p>
                      <p className="text-gray-400 text-sm">Status: {task.status}</p>
                    </div>
                    <select
                      value={task.status}
                      onChange={(e) => updateStatus(index, e.target.value)}
                      className="border p-1 rounded-lg"
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </div>
                ))}
              </div>

             
<div className="bg-white p-6 rounded-xl shadow-md w-96">
  <h2 className="text-xl font-semibold mb-2">Goal Progress</h2>
  <p className="mb-2">{progress}% Completed</p>
  <div className="bg-gray-200 h-3 rounded-full">
    <div
      className="h-3 rounded-full"
      style={{
        width: `${progress}%`,
        background: "linear-gradient(to right, #4ade80, #16a34a)"
      }}
    />
  </div>
</div>

            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyGoals;
