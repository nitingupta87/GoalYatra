import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../Components/Navbar.";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement
} from "chart.js";

import { Pie, Bar, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement
);

function Dashboard() {

  const [goals, setGoals] = useState([]);
  const [selectedGoalId, setSelectedGoalId] = useState("");
  const [selectedGoal, setSelectedGoal] = useState(null);

  // Fetch goals
  useEffect(() => {
    axios.get("http://localhost:3001/goaldata")
      .then(res => setGoals(res.data))
      .catch(err => console.log(err));
  }, []);

  function handleGoalSelect(e) {
    const goal = goals.find(g => g._id === e.target.value);
    setSelectedGoalId(e.target.value);
    setSelectedGoal(goal);
  }

  // ================= TASK COUNTS =================
  let pending = 0;
  let inProgress = 0;
  let completed = 0;

  selectedGoal?.tasks?.forEach(task => {
    if (task.status === "Pending") pending++;
    if (task.status === "In Progress") inProgress++;
    if (task.status === "Completed") completed++;
  });

  const totalTasks = selectedGoal?.tasks?.length || 0;

  const progress =
    totalTasks > 0 ? Math.round((completed / totalTasks) * 100) : 0;

  // ================= PIE CHART =================
  const pieData = {
    labels: ["Pending", "In Progress", "Completed"],
    datasets: [
      {
        data: [pending, inProgress, completed],
        backgroundColor: ["#facc15", "#60a5fa", "#22c55e"]
      }
    ]
  };

  // ================= BAR GRAPH =================
  const barData = {
    labels: ["Completed", "Remaining"],
    datasets: [
      {
        label: "Tasks",
        data: [completed, totalTasks - completed],
        backgroundColor: ["#22c55e", "#ef4444"]
      }
    ]
  };

  // ================= LINE GRAPH (PROGRESS TREND) =================
  const lineData = {
    labels: selectedGoal?.tasks?.map((_, i) => `Task ${i + 1}`) || [],
    datasets: [
      {
        label: "Completion Trend",
        data: selectedGoal?.tasks?.map((task, index) => {
          const completedTillNow =
            selectedGoal.tasks
              .slice(0, index + 1)
              .filter(t => t.status === "Completed").length;

          return Math.round((completedTillNow / totalTasks) * 100);
        }) || [],
        borderColor: "#6366f1",
        backgroundColor: "#6366f1",
        tension: 0.4
      }
    ]
  };

  // ================= TIME REMAINING =================
  const daysLeft = selectedGoal
    ? Math.ceil(
        (new Date(selectedGoal.deadline) - new Date()) /
        (1000 * 60 * 60 * 24)
      )
    : null;

  return (
    <div className="px-[100px] bg-white min-h-screen text-black">
      <Navbar />

      <h1 className="text-3xl font-semibold mb-8">
        📊 Dashboard
      </h1>

      {/* GOAL SELECT */}
      <div className="mb-10 w-[30vw]">
        <label className="font-medium text-lg mb-2 block">
          Select Goal
        </label>
        <select
          value={selectedGoalId}
          onChange={handleGoalSelect}
          className="border-2 p-3 w-full rounded-lg"
        >
          <option value="">-- Choose Goal --</option>
          {goals.map(goal => (
            <option key={goal._id} value={goal._id}>
              {goal.title}
            </option>
          ))}
        </select>
      </div>

      {/* DASHBOARD CONTENT */}
      {selectedGoal && (
        <>
          {/* SUMMARY */}
          <div className="border-2 p-6 rounded-xl mb-10 w-[50vw]">
            <p><b>Category:</b> {selectedGoal.category}</p>
            <p><b>Deadline:</b> {new Date(selectedGoal.deadline).toDateString()}</p>
            <p>
              <b>Time Remaining:</b>{" "}
              {daysLeft > 0 ? `${daysLeft} days` : "Deadline Passed"}
            </p>

            <div className="mt-4">
              <p>{progress}% Completed</p>
              <div className="bg-gray-200 h-3 rounded-full">
                <div
                  className="bg-green-500 h-3 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* CHARTS */}
          <div className="grid grid-cols-2 gap-10">

            {/* PIE */}
            <div className="border-2 p-6 rounded-xl">
              <h2 className="text-xl mb-4">Task Status</h2>
              <Pie data={pieData} />
            </div>

            {/* BAR */}
            <div className="border-2 p-6 rounded-xl">
              <h2 className="text-xl mb-4">Task Completion</h2>
              <Bar data={barData} />
            </div>

            {/* LINE */}
            <div className="border-2 p-6 rounded-xl col-span-2">
              <h2 className="text-xl mb-4">Progress Trend</h2>
              <Line
                data={lineData}
                options={{
                  scales: {
                    y: {
                      min: 0,
                      max: 100,
                      ticks: {
                        callback: value => value + "%"
                      }
                    }
                  }
                }}
              />
            </div>

          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
