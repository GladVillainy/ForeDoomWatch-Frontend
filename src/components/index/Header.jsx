import { Link } from "react-router";
function Header() {
  return (
    <header>
      <Link to="/">
        <img src="/logo.png" alt="" />
          <span>ForeDoomWatch</span>
      </Link>
    </header>
  );
}
export default Header