import React from "react";
import { Button, Form } from "semantic-ui-react";
import "semantic-ui-css/semantic.min.css";
import "./CreateForm.css";
import axios from "axios";

const CreateForm = ({
  list,
  setList,
  update,
  setUpdate,
  formData,
  setFormData,
}) => {
  const handleInputChange = (event) => {
    let data = { ...formData };
    data[event.target.name] = event.target.value;
    setFormData(data);
  };

  const handleUpdateMode = () => {
    setFormData({ name: "", address: "" });
    setUpdate({ id: null, status: false });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.name === "" || formData.address === "") {
      return false;
    }

    if (update.status) {
      const updatedList = list.map((item) => {
        if (item.id === update.id) {
          return { ...item, name: formData.name, address: formData.address };
        }
        return item;
      });

      axios
        .put(`http://localhost:3000/list/${update.id}`, {
          name: formData.name,
          address: formData.address,
        })
        .then((res) => {
          alert("Data has been updated");
          setList(updatedList);
          setFormData({ name: "", address: "" });
          setUpdate({ id: null, status: false });
        });
    } else {
      const maxId = list.reduce((max, item) => Math.max(item.id, max), 0);
      const newId = maxId + 1;
      const data = {
        id: newId,
        name: formData.name,
        address: formData.address,
      };
      const updatedList = [...list, data];
      setList(updatedList);
      console.log(updatedList);
      setFormData({ name: "", address: "" });
      axios.post("http://localhost:3000/list", data).then((res) => {
        alert("Data has been stored");
      });
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Field>
        <label>Name</label>
        <input
          placeholder="Name"
          value={formData.name}
          onChange={handleInputChange}
          name="name"
          required={true}
          autoComplete="off"
        />
      </Form.Field>
      <Form.Field>
        <label>Address</label>
        <input
          placeholder="Address"
          value={formData.address}
          onChange={handleInputChange}
          name="address"
          required={true}
          autoComplete="off"
        />
      </Form.Field>
      {update.status && (
        <Button type="button" onClick={handleUpdateMode}>
          Quit Update Mode
        </Button>
      )}
      <Button onSubmit={handleSubmit} type="submit">
        Submit
      </Button>
    </Form>
  );
};

export default CreateForm;
