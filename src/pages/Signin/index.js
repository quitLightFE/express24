import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormWrapper from "../../components/FormWrapper/FormWrapper";
import { FaUser } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import logo from "../../assets/logo.png";
import { setLogin, setUsers } from "../../redux/actions";
import { useSelector } from "react-redux";

export default function Signin() {
  const navigate = useNavigate();

  const allUsers = useSelector((state) => state.allUsers);
  const [formData, setFormData] = useState({ name: "", password: "" });

  const addUser = (e) => {
    e.preventDefault();
    const exists = allUsers.some((user) => user.name === formData.name);

    if (!exists) {
      setUsers(formData);
      setLogin(true);
      navigate("/applications");
    } else alert("Bunday admin bor");
  };

  const [show, setShow] = useState(false);

  return (
    <div className="container vh-100 justify-content-center d-flex flex-column">
      <div className="row justify-content-center">
        <div className="col col-sm-8 col-md-6 col-lg-4 justify-content-center d-flex">
          <img src={logo} alt="" className="mb-4" />
        </div>
        <div className="row justify-content-center">
          <div className="col col-sm-8 col-md-6 col-lg-4 justify-content-center d-flex">
            <FormWrapper
              className="p-4 border rounded shadow w-100"
              onSubmit={addUser}
            >
              <h4 className="mb-3 text-center fw-bold text-success">Sign in</h4>
              <div className="mb-3 position-relative">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control shadow-sm"
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                />
                <span className="btn p-0 position-absolute end-0 top-50">
                  <FaUser />
                </span>
              </div>
              <div className="mb-3 position-relative">
                <label className="form-label">Password</label>
                <input
                  type={(show && "text") || "password"}
                  className="form-control shadow-sm"
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                />
                <span
                  className="btn p-0 position-absolute end-0 top-50"
                  onClick={() => setShow((prev) => !prev)}
                >
                  {(show && <FaRegEye />) || <FaEyeSlash />}
                </span>
              </div>
              <div className="d-flex justify-content-between">
                <button type="submit" className="btn btn-success">
                  Sign In
                </button>
                <button
                  type="button"
                  className="btn text-primary p-0"
                  onClick={() => navigate("/login")}
                >
                  Back to Login
                </button>
              </div>
            </FormWrapper>
          </div>
        </div>
      </div>
    </div>
  );
}
