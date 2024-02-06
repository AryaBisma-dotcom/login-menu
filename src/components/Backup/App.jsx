import "./App.css";
import Login from "./components/Login";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import { useState } from "react";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [update, setUpdate] = useState({ id: null, status: false });
  const [list, setList] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
  });

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={<Login setIsAuthenticated={setIsAuthenticated} />}
          />
          <Route
            path="/home/*"
            element={
              <ProtectedRoute
                isAuthenticated={isAuthenticated}
                list={list}
                setList={setList}
                update={update}
                setUpdate={setUpdate}
                formData={formData}
                setFormData={setFormData}
              />
            }
          >
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
