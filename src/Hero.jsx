import "./Hero.css";
import bg from "../assets/bg.jpg"; // ⬅ fon rasmi shu yerga qo‘yiladi

export default function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="overlay"></div>

      <div className="hero-content">
        <h1>Жилой комплекс<br />в историческом центре</h1>

        <div className="scroll-icon">⭣</div>

        <div className="info-bar">
          <p>Наб. реки Фонтанки 10–15</p>
          <p>8 (812) 123-45-67</p>
        </div>
      </div>
    </section>
  );
}
