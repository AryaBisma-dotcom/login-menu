import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import "../components/Home.css";
import "semantic-ui-css/semantic.min.css";
import CreateForm from "../components/CreateForm";
import CreateList from "./CreateList";
import axios from "axios";

function Home() {
  const [navigate, setNavigate] = useState(false);
  const [username, setUsername] = useState("");
  const [update, setUpdate] = useState({ id: null, status: false });

  const isAuthenticated = localStorage.getItem("access_token") !== null;

  const [list, setList] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
  });

  useEffect(() => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  useEffect(() => {
    axios.get("http://localhost:3000/list").then((res) => {
      console.log(res.data);
      setList(res?.data ?? []);
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("token_expiration");
    alert("Log Out Success");
    setNavigate(true);
  };
  if (navigate) {
    return <Navigate to="/login" />;
  }

  const handleUpdate = (id) => {
    const data = [...list];
    const foundData = data.find((item) => item.id === id);
    setFormData({ name: foundData.name, address: foundData.address });
    setUpdate({ id: id, status: true });
  };

  const handleDelete = (id) => {
    const data = [...list];
    const filterData = data.filter((item) => item.id !== id);
    setList(filterData);
    axios.delete(`http://localhost:3000/list/${id}`).then((res) => {
      alert("Data has been Deleted");
    });
  };

  return (
    <div>
      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>
      <div className="login-status">
        {isAuthenticated ? (
          <h1>You are currently logged in as {username}.</h1>
        ) : (
          <h1>You are currently not logged in as {username}.</h1>
        )}
      </div>
      <CreateForm
        list={list}
        setList={setList}
        update={update}
        setUpdate={setUpdate}
        formData={formData}
        setFormData={setFormData}
      />
      <CreateList
        data={list}
        handleUpdate={handleUpdate}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default Home;
