import PageTransition from "./PageTransition";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="heroTitle">
      <div className="container hero-inner">
        <h1 id="heroTitle">Tu web lista en 72 horas, sin tecnicismos</h1>
        <p className="subtitle">Diseño profesional, económico y con soporte humano</p>
        <div className="hero-actions">
          <a className="btn btn-primary btn-lg" href="#contacto">Pide tu web ahora</a>
        </div>
      </div>
    </section>
  );
}