import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="w-full h-[10vh] flex flex-row justify-between text-white py-5">
      <h1 className="font-semibold text-2xl">GoalYatra</h1>

      <div className="flex flex-row gap-10 text-md font-medium">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/goals" className="hover:underline">Goal</Link>
        <Link to="/dashboard" className="hover:underline">Dashboard</Link>
        
      </div>
    </div>
  );
}

export default Navbar;
