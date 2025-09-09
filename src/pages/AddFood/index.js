import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Table } from "react-bootstrap";
import { useSelector } from "react-redux";

export default function AddFood() {
    const [foods, setFoods] = useState([]);
    const [newFood, setNewFood] = useState({
        photo: "",
        name: "",
        price: "",
        comment: "",
        category: ""
    });

    const categories = useSelector(state => state.categories)
    // const { categories } = useContext(CategoryContext);

    const addFood = e => {
        e.preventDefault();
        const { name, photo, price, comment, category } = newFood;
        if (!name || !photo || !price || !comment || !category) return;
        setFoods(prev => [...prev, newFood]);
        setNewFood({
            photo: "",
            name: "",
            price: "",
            comment: "",
            category: ""
        });
    };

    const newData = e => {
        setNewFood(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const toThousands = n => n.toLocaleString("ru-RU");
    const total = foods.reduce((sum, food) => {
        return sum + +food.price;
    }, 0);
    return (
        <>
            <h3 className="fw-bold">Qo'shish</h3>
            <p>Yangi kategoriya/taom qo'shish</p>
            <div className="d-flex btn-group mb-5">
                <Link to="/qoshish/kategoriya" className="btn">
                    Kategoriya
                </Link>
                <Link to="" className="btn rounded primary-btn">
                    Taom
                </Link>
            </div>
            <form className="mb-5" onSubmit={addFood} id="form-food">
                <div className="d-flex gap-3 mb-3">
                    <input
                        type="text"
                        name="photo"
                        value={newFood.photo}
                        onChange={newData}
                        className="form-control p-3"
                        placeholder="Rasmga yo'l"
                    />
                    <input
                        name="name"
                        value={newFood.name}
                        onChange={newData}
                        type="text"
                        className="form-control p-3"
                        placeholder="Taom nomi"
                    />
                </div>
                <textarea
                    name="comment"
                    value={newFood.comment}
                    onChange={newData}
                    className="form-control p-3 mb-3"
                    rows="6"
                    placeholder="Ta'rif"
                ></textarea>
                <div className="d-flex gap-3 mb-3">
                    <input
                        type="text"
                        name="price"
                        value={newFood.price}
                        onChange={newData}
                        className="form-control p-3"
                        placeholder="Narxi"
                    />
                    <select
                        name="category"
                        value={newFood.category || "kategoriya"}
                        onChange={newData}
                        defaultValue="kategoriya"
                        className="rounded border-1 border-top border-start border-secondary-subtle w-100 bg-white p-3"
                    >
                        <option
                            value="kategoriya"
                            className=""
                            disabled
                            selected
                        >
                            kategoriya
                        </option>
                        {categories.map((ctg, i) => (
                            <option key={i} value={ctg}>
                                {ctg}
                            </option>
                        ))}
                    </select>
                </div>
            </form>
            <div className="d-flex justify-content-center">
                <button
                    type="submit"
                    form="form-food"
                    className="btn primary-btn px-5"
                >
                    Qo'shish
                </button>
            </div>
            {foods.length !== 0 && (
                <Table hover responsive>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Taom rasmi</th>
                            <th>Taom nomi</th>
                            <th>Narxi</th>
                            <th>Kategoriya</th>
                            <th>Izoh</th>
                        </tr>
                    </thead>
                    <tbody>
                        {foods.map((food, i) => (
                            <tr key={i + 100}>
                                <td>{i + 1}</td>
                                <td>
                                    <img src={food.photo} alt="" width="60" />
                                </td>
                                <td>{food.name}</td>
                                <td>{toThousands(+food.price)} so'm</td>
                                <td>{food.category}</td>
                                <td>{food.comment}</td>
                            </tr>
                        ))}
                        <tr className="fw-bold border-bottom-0">
                            <td colSpan={5} className="border-bottom-0">
                                Jami
                            </td>
                            <td className="border-bottom-0">
                                {toThousands(total) + " so'm"}
                            </td>
                        </tr>
                    </tbody>
                </Table>
            )}
        </>
    );
}
