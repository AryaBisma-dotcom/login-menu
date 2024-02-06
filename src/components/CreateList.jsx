import React, { useState } from "react";
import { Table, Input, Pagination } from "semantic-ui-react";
import "./CreateList.css";

function CreateList({ data, handleUpdate, handleDelete }) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handlePageChange = (e, { activePage }) => {
    setCurrentPage(activePage);
  };

  const filteredList = data.filter((item) => {
    return (
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.address.toLowerCase().includes(search.toLowerCase())
    );
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredList.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div>
      <Input
        type="text"
        placeholder="Type to search"
        value={search}
        onChange={handleSearch}
      />
      <Table celled>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell>Name</Table.HeaderCell>
            <Table.HeaderCell>Address</Table.HeaderCell>
            <Table.HeaderCell>Actions</Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {currentItems.map((list) => (
            <Table.Row key={list.id}>
              <Table.Cell>{list.name}</Table.Cell>
              <Table.Cell>{list.address}</Table.Cell>
              <Table.Cell>
                <button
                  onClick={() => handleUpdate(list.id)}
                  className="ui primary button"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(list.id)}
                  className="ui negative button"
                >
                  Del
                </button>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
      <Pagination
        activePage={currentPage}
        onPageChange={handlePageChange}
        totalPages={Math.ceil(filteredList.length / itemsPerPage)}
      />
    </div>
  );
}

export default CreateList;
