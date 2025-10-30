

function Header() {
  return (
    <header className="main-header">
        <div className="logo">AppDost</div>

        {/* Hidden checkbox toggle */}
        <input type="checkbox" id="menu-toggle" className="menu-toggle" />
        <label htmlFor="menu-toggle" className="menu-icon">&#9776;</label>

        <nav className="nav-links">
            <ul>
            <li><a href="#First">Home</a></li>
            <li><a href="#About">About</a></li>
            <li><a href="#expertises">Expertise</a></li>
            <li><a href="#Services">Services</a></li>
            <li><a href="#development">Process</a></li>
            <li><a href="#featured">Projects</a></li>
            <li><a href="#innovation">Innovation</a></li>
            <li><a href="#footer">Contact</a></li>
            </ul>
        </nav>
    </header>

  );
}

export default Header;
