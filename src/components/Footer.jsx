export default function Footer(){
    return(
        <footer className="site-footer" role="contentinfo">
    <div className="container footer-inner">
      <div className="links">
        <a href="#inicio">Inicio</a>
        <a href="#precios">Precios</a>
        <a href="#contacto">Contacto</a>
      </div>
      <div className="social" aria-label="Redes sociales">
        {/*Iconos simples en SVG */}
        <a href="#" aria-label="WhatsApp">
          <svg viewBox="0 0 24 24"><path d="M12 2a9 9 0 0 0-7.8 13.5L3 22l6.7-1.2A9 9 0 1 0 12 2z"/></svg>
        </a>
        <a href="#" aria-label="Instagram">
          <svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>
        </a>
        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0zM8 8h4.8v2.2h.07c.67-1.2 2.3-2.46 4.73-2.46 5.06 0 6 3.33 6 7.65V24h-5v-7.1c0-1.7-.03-3.9-2.37-3.9-2.37 0-2.73 1.85-2.73 3.77V24H8V8z"/></svg>
        </a>
      </div>
      <p className="legal">© 2025-2026 TuWebYa. Todos los derechos reservados.</p>
    </div>
  </footer>
    )
}