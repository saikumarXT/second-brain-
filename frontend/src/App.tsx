import {BrowserRouter,Routes,Route} from "react-router-dom";

import { Dashboard } from "./pages/Dashboard.js";
import  { Signin } from "../src/pages/Signin.js"
import { Signup } from "./pages/Signup.js";

function App(){
  
  return<BrowserRouter>
  <Routes>
    <Route path="/signup" element={<Signup/>} />
    <Route path="/signin" element={<Signin/>} />
    <Route path="/dashboard" element={<Dashboard/>} />
  </Routes>
  </BrowserRouter>

}

export default App;