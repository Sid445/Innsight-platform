import { useNavigate } from "react-router-dom";
import { login } from "../api/authApi";
import { saveAuth } from "../utils/auth";


export default function Login() {
  const navigate = useNavigate()
  const handleLogin = async () => {
    try {
      const res = await login({
        email: "customer@gmail.com",
        password: "1234",   
      });

      saveAuth(res.data.token, res.data.user);
      window.dispatchEvent(new Event("storage"));
      navigate("/");

    } catch (err) {
      alert("Login failed");
    }
  };

  const goHome = () =>{
    navigate("/")
  }

  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={handleLogin}>Login</button>
      <button onClick={goHome}>Home/propertyList</button>
    </div>
  );
}
