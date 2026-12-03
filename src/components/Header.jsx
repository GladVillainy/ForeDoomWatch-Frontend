import { Link } from "react-router";

/**
 * A simple function used for headers
 * @returns a logo and project name, both are clickle and links to index.
 */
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