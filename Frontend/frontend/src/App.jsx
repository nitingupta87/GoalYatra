import {Route,Routes} from 'react-router-dom';
import HomeContainer from "../Home/HomeContainer"
import GoalContainer from '../Goals/GoalContainer';
import Login from '../Authentication/Login';
import Register from '../Authentication/Register';
import MyGoals from '../Goals/MyGoals';
import Dashboard from '../Dashboard/Dashboard';

function App(){
  return(
    <div className="bg-white w-full">
      <Routes>
        <Route path='/' element={<HomeContainer/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/goals' element={<GoalContainer/>}/>
        <Route path="/mygoals" element={<MyGoals/>} />
      </Routes>
    </div>
  )
}

export default App