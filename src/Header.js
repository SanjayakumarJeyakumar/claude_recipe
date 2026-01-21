import logo from "./srcs/chef-claude-icon.png";

function Header() {
  return (
    <div className="header">
      <img src={logo} className="header-img" alt="robot" />
      <h1 className="header-name">Chef Claude</h1>
    </div>
  );
}

export default Header;
