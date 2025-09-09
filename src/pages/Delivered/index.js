import React from "react";
import { Table } from "react-bootstrap";

// import { tableData } from "../../data/TableData.js";

import pen from "../../assets/Pen.svg";
import trash from "../../assets/Trash.svg";
import { useSelector } from "react-redux";
import { changeStatus, deleteApplications } from "../../redux/actions.js";

export default function Delivered() {
  const tableData = useSelector((state) => state.applicationsData);
  const toThousands = (n) => n.toLocaleString("ru-RU");

  const total = tableData.reduce(
    (sum, { price, quantity }) => sum + price * quantity,
    0
  );
  const handleStatus = (id, status) => {
    changeStatus(id, !status)
  }
  return (
    <>
      <h3 className="fw-bold">Arizalar</h3>
      <p>Yetib kelgan arizalarni kuzatishingiz mumkin</p>
      <Table hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>To'liq ismi</th>
            <th>Taom nomi</th>
            <th>Narxi</th>
            <th>Soni</th>
            <th>Umumiy narx</th>
            <th>Telefon raqami</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tableData.map(
            ({ id, name, food, price, quantity, phone, delivered }, i) => (
              <tr key={id + name}>
                <td>{i + 1}</td>
                <td>{name}</td>
                <td>{food}</td>
                <td>{toThousands(price)}</td>
                <td>{quantity}</td>
                <td>{toThousands(price * quantity)}</td>
                <td>{phone}</td>
                <td className={(delivered && "text-dark") || "text-danger"}>
                  {(delivered && "yetkazilgan") || "yetkazilmagan"}
                </td>
                <td className="d-flex justify-content-end">
                  <div>
                    <button
                      className="btn p-0 me-3"
                      onClick={()=>handleStatus(id, delivered)}
                    >
                      <img src={pen} alt="" />
                    </button>
                    <button
                      className="btn p-0"
                      onClick={() => deleteApplications(id)}
                    >
                      <img src={trash} alt="" />
                    </button>
                  </div>
                </td>
              </tr>
            )
          )}
          <tr className="fw-bold">
            <td colSpan={7} className="border-bottom-0">
              Jami
            </td>
            <td className="border-bottom-0">{toThousands(total) + " so'm"}</td>
          </tr>
        </tbody>
      </Table>
    </>
  );
}
