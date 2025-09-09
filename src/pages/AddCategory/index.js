import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { addCategory } from "../../redux/actions";

export default function AddCategory() {
  const [newCategory, setNewCategory] = useState("");
  const categories = useSelector((state) => state.categories);
  const submited = (e) => {
    e.preventDefault();
    addCategory(newCategory);
    setNewCategory("");
  };
  return (
    <>
      <h3 className="fw-bold">Qo'shish</h3>
      <p>Yangi kategoriya/taom qo'shish</p>
      <div className="d-flex btn-group mb-5">
        <Link to="" className="btn rounded primary-btn">
          Kategoriya
        </Link>
        <Link to="/qoshish/taom" className="btn">
          Taom
        </Link>
      </div>
      <form className="mb-5" id="form-category" onSubmit={(e) => submited(e)}>
        <input
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="form-control p-4 mb-3"
          placeholder="Ketegoriya nomi"
        />
      </form>
      <div className="d-flex justify-content-center">
        <button
          form="form-category"
          type="submit"
          className="btn primary-btn px-5"
        >
          Qo'shish
        </button>
      </div>
      <div className="my-4">
        {categories.length !== 0 && <h1>Kategoriyalar</h1>}
        {categories.map((ctg, i) => (
          <span className="badge primary-bg p-2 me-2 text-dark">
            {i + 1} {ctg}
          </span>
        ))}
      </div>
    </>
  );
}
