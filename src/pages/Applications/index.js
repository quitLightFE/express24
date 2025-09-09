import React from "react";
import { Table } from "react-bootstrap";

// import { tableData } from "../../data/TableData.js";

import pen from "../../assets/Pen.svg";
import trash from "../../assets/Trash.svg";
import { deleteApplications } from "../../redux/actions.js";
import { useSelector } from "react-redux";

export default function Applications() {
  const tableData = useSelector((state) => state.applicationsData);
  const toThousands = (n) => n.toLocaleString("ru-RU");
  const total = tableData.reduce(
    (sum, { price, quantity }) => sum + price * quantity,
    0
  );
  return (
    <>
      <h3 className="fw-bold">Arizalar</h3>
      <p>Yetib kelgan arizalarni kuzatishingiz mumkin</p>
      <div className="table-responsive">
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
              <th>Izoh</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {tableData.map(
              ({ id, name, food, price, quantity, phone, comment }, i) => (
                <tr key={id}>
                  <td>{i + 1}</td>
                  <td>{name}</td>
                  <td>{food}</td>
                  <td>{toThousands(price)}</td>
                  <td>{quantity}</td>
                  <td>{toThousands(price * quantity)}</td>
                  <td>{phone}</td>
                  <td>{comment}</td>
                  <td className="d-flex justify-content-end">
                    <div>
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
            <tr className="fw-bold border-bottom-0">
              <td colSpan={7} className="border-bottom-0">
                Jami
              </td>
              <td className="border-bottom-0">
                {toThousands(total) + " so'm"}
              </td>
            </tr>
          </tbody>
        </Table>
      </div>
    </>
  );
}
