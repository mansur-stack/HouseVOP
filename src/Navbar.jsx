import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-container">
        <div className="logo">
          <h2>HouseVOP</h2>
          <span>жилой комплекс</span>
        </div>

        <ul className="nav-links">
          <li>О комплексе</li>
          <li>Район</li>
          <li>Каталог квартир</li>
          <li>Ипотека</li>
          <li>Контакты</li>
        </ul>
      </div>
    </nav>
  );
}
