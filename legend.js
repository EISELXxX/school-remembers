export function legendCard() {
  return `<section class="legend-feature" aria-labelledby="legend-title">
    <p class="legend-label">ЛЕГЕНДЫ ШКОЛЫ</p>
    <a class="legend-card" href="zhaksybaev.html">
      <div class="legend-portrait"><div class="legend-mount"><img src="assets/zhaksybaev/portrait.webp" alt="Архивный портрет Ахата Жаксыбаева" loading="lazy"></div></div>
      <div class="legend-copy">
        <svg class="legend-insignia" viewBox="0 0 160 64" aria-hidden="true">
          <defs><g id="legend-laurel">
            <path d="M72 56C47 55 27 41 23 19" fill="none"/>
            <path d="M32 38Q15 37 12 25Q24 27 32 38ZM28 29Q16 23 18 12Q26 16 28 29ZM37 43Q27 33 33 23Q41 32 37 43ZM45 48Q26 50 21 40Q34 39 45 48ZM52 52Q42 41 47 34Q55 39 52 52ZM62 55Q43 61 36 52Q48 48 62 55Z" fill="currentColor" stroke="none"/>
          </g></defs>
          <g stroke="currentColor"><use href="#legend-laurel"/><use href="#legend-laurel" transform="translate(160 0) scale(-1 1)"/>
          <path d="M80 5 99 31 80 57 61 31Z M80 11 94 31 80 51 66 31Z M80 19V43 M74 23H86 M74 39H86" fill="none"/>
          <path d="M49 18H57 M103 18H111 M53 10H60 M100 10H107" opacity=".6"/></g>
        </svg>
        <p class="legend-label">01 / ЛЕГЕНДА ШКОЛЫ</p>
        <h2 id="legend-title">Ахат<br><em>Жаксыбаев</em></h2>
        <p>Писатель, публицист, заслуженный деятель Республики Казахстан.</p>
        <span class="legend-link">Открыть историю <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  </section>`;
}
