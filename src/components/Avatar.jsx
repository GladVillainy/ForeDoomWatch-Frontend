import { useState } from "react";
import { Link, useNavigate } from "react-router";
import facade  from "../util/handleHttpErrors";
function Avatar() {
  const [status, setStatus] = useState(false);
  const navigate = useNavigate();

  const initial = () => {
    const username = facade.getUsername();
    if(username){
        return username.charAt(0).toLocaleUpperCase();
    }
    return "?"
  }

  const handleLogout = () => {
    facade.logout();
    navigate("/");
  };

return (
  <div
    id="avatarWrapper"
    onClick={() => setStatus(true)}
    onMouseLeave={() => setStatus(false)}
  >
    <span>{initial()}</span>
    {status && (
      <div>
        <Link to="/profil">Profil</Link>
        <button onClick={handleLogout}>Log ud</button>
      </div>
    )}
  </div>
);
}

export default Avatar;