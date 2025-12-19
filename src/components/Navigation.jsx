import logo from "/images/brand_logo.png";

const Navigation = () => {
  return (
    <>
      <header>
        <img src={logo} alt="" />

        <nav>
          <li>
            <a href="Menu">Menu</a>
          </li>
          <li>
            <a href="About">About</a>
          </li>
          <li>
            <a href="Contact">Contact</a>
          </li>
          <li>
            <a href="Info">Info</a>
          </li>
        </nav>

        <button id="login_btn">Login</button>
      </header>
    </>
  );
};

export default Navigation;
