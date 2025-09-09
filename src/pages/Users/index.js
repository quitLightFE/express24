import React, { useState } from "react";
import { Table } from "react-bootstrap";

import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

// import { usersData } from "../../data/TableData.js";

import pen from "../../assets/Pen.svg";
import trash from "../../assets/Trash.svg";
import { useSelector } from "react-redux";
import { changeRole, deleteUsers } from "../../redux/actions";

export default function Users() {
  const users = useSelector((state) => state.usersData);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleChangeRole = (id, newRole) => {
    changeRole(id, newRole);
    setSelectedUser(null);
  };
  return (
    <>
      <h3 className="fw-bold">Foydalanuvchilar</h3>
      <p className="primary-color">Rollarni biriktirishingiz mumkin</p>
      <Table hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>To'liq ismi</th>
            <th>Telefon raqami</th>
            <th>Roli</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, i) => (
            <tr key={user.id + user.name}>
              <td>{i + 1}</td>
              <td>{user.name}</td>
              <td>{user.phone}</td>
              <td>{user.role}</td>
              <td className="d-flex justify-content-end">
                <div>
                  <button
                    className="btn p-0 me-3"
                    onClick={() => setSelectedUser(user)}
                  >
                    <img src={pen} alt="" />
                  </button>
                  <button
                    className="btn p-0"
                    onClick={() => deleteUsers(user.id)}
                  >
                    <img src={trash} alt="" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {users.length !== 0 && (
            <tr className="fw-bold">
              <td colSpan={3} className="border-bottom-0">
                Jami
              </td>
              <td className="border-bottom-0">{users.length} ta akkaunt</td>
            </tr>
          )}
        </tbody>
      </Table>
      {selectedUser && (
        <MyModal
          show={true}
          onSave={handleChangeRole}
          user={selectedUser}
          onHide={() => setSelectedUser(null)}
        />
      )}
    </>
  );
}

function MyModal({ show, onSave, user, onHide }) {
  const [role, setRole] = useState(user.role);
  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Body className="p-5">
        <h4 className="text-center mb-4">Foydalanuvchi uchun rol tanglang</h4>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="mb-4 rounded border-1 border-top border-start border-secondary-subtle w-100 bg-white p-3"
        >
          <option value="admin">admin</option>
          <option value="yetkazuvchi">yetkazuvchi</option>
          <option value="foydalanuvchi">foydalanuvchi</option>
        </select>
        <div className="d-flex justify-content-center gap-3">
          <Button variant="danger" className="px-5 btn-lg" onClick={onHide}>
            Bekor qilish
          </Button>
          <button
            className="primary-bg btn btn-lg px-5"
            onClick={() => onSave(user.id, role)}
          >
            Saqlash
          </button>
        </div>
      </Modal.Body>
    </Modal>
  );
}
