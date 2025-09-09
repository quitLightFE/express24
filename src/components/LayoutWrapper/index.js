import React, { useState } from "react";
import LayoutWrapper from "./LayoutWrapper";
import user from "../../assets/header.svg";
import logo from "../../assets/logo.png";
import hamburger from "../../assets/charm_menu-hamburger.svg";
import donut from "../../assets/chart-donut.svg";
import checkOutline from "../../assets/check-outline.svg";
import bars from "../../assets/chart-bar.svg";
import plus from "../../assets/Vector.svg";
import peoples from "../../assets/ph_users-three-light.svg";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router-dom";
import { setLogin } from "../../redux/actions";

export default function Layout() {
  const navigate = useNavigate();
  const [isHide, setIsHide] = useState(false);
  const toggleAside = () => {
    setIsHide((prevState) => !prevState);
  };
  const location = useLocation();
  const qoshish = location.pathname.startsWith("/qoshish");
  return (
    <LayoutWrapper>
      <aside className={`${(isHide && "d-none") || ""}`}>
        <img src={logo} alt="" className="logo" />
        <ul className="m-0 p-0 list-unstyled">
          <li>
            <NavLink
              to="/applications"
              className={({ isActive }) =>
                `d-flex p-2 ${isActive ? "active" : ""}`
              }
            >
              <img src={donut} alt="" />
              <div>
                <p className="mb-0">Arizalar</p>
                <span>Yetib kelgan arizalarni kuzatishingiz mumkin</span>
              </div>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/yetkazilgan"
              className={({ isActive }) =>
                `d-flex p-2 ${isActive ? "active" : ""}`
              }
            >
              <img src={checkOutline} alt="" />
              <div>
                <p className="mb-0">Yetkazilgan</p>
                <span>Yetkazilgan taomlar ro’yxati bilan tanishing</span>
              </div>
            </NavLink>
          </li>

          <li>
            <NavLink
              to=""
              className={({ isActive }) =>
                `d-flex p-2 ${isActive ? "active" : ""}`
              }
            >
              <img src={bars} alt="" />
              <div>
                <p className="mb-0">Statistika</p>
                <span>Diagrammalar bilan ishlangan statistika</span>
              </div>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/qoshish/kategoriya"
              className={`d-flex p-2 ${qoshish ? "active" : ""}`}
            >
              <img src={plus} alt="" className="p-3" />
              <div>
                <p className="mb-0">Qo'shish</p>
                <span>Yangi taom qo’shish</span>
              </div>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/foydalanuvchilar"
              className={({ isActive }) =>
                `d-flex p-2 ${isActive ? "active" : ""}`
              }
            >
              <img src={peoples} alt="" />
              <div>
                <p className="mb-0">Foydalanuvchilar</p>
                <span className="primary-color">
                  Rollarni biriktirishingiz mumkin
                </span>
              </div>
            </NavLink>
          </li>
        </ul>
      </aside>
      <main>
        <header className="align-items-center">
          <button className="btn" onClick={toggleAside}>
            <img src={hamburger} alt="" />
          </button>
          <div className="img-box ms-auto">
            <img src={user} alt="" />
          </div>
          <button
            className="btn btn-danger p-2"
            onClick={() => {
              setLogin(false);
              navigate("/login");
            }}
          >
            Log out
          </button>
        </header>
        <div className="content">
          <Outlet />
        </div>
      </main>
    </LayoutWrapper>
  );
}
