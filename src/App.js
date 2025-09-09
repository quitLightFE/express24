import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import Layout from "./components/LayoutWrapper";
import Applications from "./pages/Applications";
import Delivered from "./pages/Delivered";
import Users from "./pages/Users";
import AddCategory from "./pages/AddCategory";
import AddFood from "./pages/AddFood";
import Login from "./pages/Login";
import Signin from "./pages/Signin";
import { useSelector } from "react-redux";

/*
    5 - vazifa: edit ishlatildi, foydalanuvchilar reduxga ko'chirildi
*/

function App() {
  const isLogin = useSelector((state) => state.login.isLogin);

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route
            path="/"
            element={(isLogin && <Layout />) || <Navigate to="/login" />}
          >
            <Route path="/applications" element={<Applications />}></Route>
            <Route path="/yetkazilgan" element={<Delivered />}></Route>
            <Route path="/foydalanuvchilar" element={<Users />}></Route>
            <Route path="/qoshish/kategoriya" element={<AddCategory />}></Route>
            <Route path="/qoshish/taom" element={<AddFood />}></Route>
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/signin" element={<Signin />} />
          <Route
            path="*"
            element={
              <div className="vh-100 d-flex justify-content-center align-items-center">
                <h1>404 not found</h1>
              </div>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
