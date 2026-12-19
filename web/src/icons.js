// Iconos SVG propios de Vega Serena. Evitan depender de fuentes de emoji del sistema
// (algunos emojis nuevos, como 🪨 o 🪵, no existen en todos los equipos).

const wrap = (body) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;

const ICONS = {
  wood: wrap('<rect x="3" y="10" width="15" height="8" rx="4" fill="#c98f66"/><circle cx="18" cy="14" r="4.2" fill="#f0d3ac"/><circle cx="18" cy="14" r="1.7" fill="#c98f66"/><path d="M6 10.2 H14" stroke="#e2b27f" stroke-width="1.4" stroke-linecap="round"/>'),
  stone: wrap('<path d="M5.5 18 L8 8.5 L15 6.5 L19 12 L16.5 18 Z" fill="#b9c3d0"/><path d="M8 8.5 L15 6.5 L14 11 L9 13 Z" fill="#dbe3ec"/><path d="M9 13 L14 11 L16.5 18 L9 18 Z" fill="#a7b3c2"/>'),
  shell: wrap('<path d="M12 20 L4 9.5 A9 9 0 0 1 20 9.5 Z" fill="#ffd6e0"/><path d="M12 20 L8 8 M12 20 L12 6.5 M12 20 L16 8" stroke="#f29db4" stroke-width="1.3" stroke-linecap="round" fill="none"/>'),
  fruit: wrap('<path d="M12 6.5 C12 4 14 2.6 16 2.8 C15.6 4.8 14 6.2 12 6.5 Z" fill="#7fcb8a"/><circle cx="12" cy="13.6" r="7.4" fill="#ff6f6f"/><ellipse cx="9.2" cy="11" rx="1.7" ry="2.4" fill="#ffffff" opacity="0.35"/>'),
  seed: wrap('<path d="M12 20 C6.5 17.5 5.5 11 9 6 C11 3.5 15 4.5 17.5 7 C20 10 18.5 16 12 20 Z" fill="#d8a66a"/><path d="M8.5 16 C11 13 13.5 10 16.5 7" stroke="#8a6248" stroke-width="1.2" fill="none"/>'),
  huerto: wrap('<rect x="3" y="5" width="18" height="15" rx="2" fill="#c98f66"/><path d="M5 9 H19 M5 14 H19 M9 6 V19 M15 6 V19" stroke="#8a6248" stroke-width="1"/>'),
  fish: wrap('<path d="M3 12 C5.5 7.8 10 6.8 14 9 L20.5 6.2 L18.8 12 L20.5 17.8 L14 15 C10 17.2 5.5 16.2 3 12 Z" fill="#7cc8e8"/><circle cx="8" cy="11.4" r="1.05" fill="#2f4858"/><path d="M10.5 11 C11.4 12 11.4 13 10.5 14" stroke="#4d8fb0" stroke-width="1.2" fill="none" stroke-linecap="round"/>'),
  silla: wrap('<rect x="7" y="3.5" width="10" height="9.5" rx="2.4" fill="#ff9b8a"/><rect x="5" y="12.2" width="14" height="4.6" rx="1.8" fill="#ffb6a8"/><rect x="6.4" y="16.4" width="2.4" height="4.6" rx="1" fill="#c98f66"/><rect x="15.2" y="16.4" width="2.4" height="4.6" rx="1" fill="#c98f66"/>'),
  mesa: wrap('<rect x="11" y="11" width="2" height="8" fill="#d9a373"/><rect x="6.8" y="18.2" width="10.4" height="2.2" rx="1.1" fill="#d9a373"/><ellipse cx="12" cy="9.4" rx="9" ry="3.4" fill="#e9c894"/><ellipse cx="12" cy="8.6" rx="9" ry="3.2" fill="#fbeccd"/>'),
  lampara: wrap('<rect x="11.1" y="11" width="1.8" height="8" fill="#bfd8ea"/><rect x="7.4" y="18.3" width="9.2" height="2.3" rx="1.15" fill="#bfd8ea"/><circle cx="12" cy="13.2" r="1.7" fill="#fff3c4"/><path d="M8.2 4 H15.8 L19 11 H5 Z" fill="#ffe08a" stroke="#f2c66d" stroke-width="0.8" stroke-linejoin="round"/>'),
  banco: wrap('<rect x="2.5" y="6" width="19" height="3.8" rx="1.9" fill="#8fd6bb"/><rect x="2.5" y="10" width="19" height="4.2" rx="2" fill="#a8e0c8"/><rect x="4" y="14.2" width="2.4" height="5.6" rx="1.1" fill="#c98f66"/><rect x="17.6" y="14.2" width="2.4" height="5.6" rx="1.1" fill="#c98f66"/>'),
  planta: wrap('<path d="M12 11 C12 6.2 9 5.2 7.8 7.2 C7.8 9.8 10 11 12 11 Z" fill="#7fcb8a"/><path d="M12 11 C12 6 15 4.8 16.4 6.8 C16.3 9.7 14 11 12 11 Z" fill="#a6e3a0"/><rect x="11.2" y="8" width="1.6" height="4" fill="#5f9e6e"/><path d="M8 12 H16 L14.8 20 H9.2 Z" fill="#e8936f"/><rect x="7" y="10.8" width="10" height="2.4" rx="1.2" fill="#f0a17f"/>'),
  alfombra: wrap('<ellipse cx="12" cy="13" rx="9.6" ry="5.6" fill="#f5a3b5"/><ellipse cx="12" cy="13" rx="6.5" ry="3.7" fill="none" stroke="#fff1dc" stroke-width="1.6"/><ellipse cx="12" cy="13" rx="3" ry="1.7" fill="#ffd6a5"/>'),
  energy: wrap('<path d="M13.2 2.2 L5.4 13.2 H11 L9.8 21.8 L18.8 10.2 H13 Z" fill="#ffc94d" stroke="#f0a93a" stroke-width="1" stroke-linejoin="round"/>'),
  music: wrap('<path d="M9.5 17 V7.2 L18 5.2 V15" stroke="#4fb3c4" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7.2" cy="17.4" r="2.7" fill="#ff9b8a"/><circle cx="15.7" cy="15.4" r="2.7" fill="#ff9b8a"/>'),
  chat: wrap('<path d="M4.2 4.5 H19.8 A2.2 2.2 0 0 1 22 6.7 V14.8 A2.2 2.2 0 0 1 19.8 17 H11.4 L6.4 21 V17 H4.2 A2.2 2.2 0 0 1 2 14.8 V6.7 A2.2 2.2 0 0 1 4.2 4.5 Z" fill="#8fc7f2"/><circle cx="8" cy="10.8" r="1.25" fill="#fff"/><circle cx="12" cy="10.8" r="1.25" fill="#fff"/><circle cx="16" cy="10.8" r="1.25" fill="#fff"/>'),
  rest: wrap('<path d="M14.6 3.2 A8.2 8.2 0 1 0 20.8 14.2 A6.6 6.6 0 0 1 14.6 3.2 Z" fill="#ffe08a"/><path d="M17 4.5 l.7 1.5 1.5 .7 -1.5 .7 -.7 1.5 -.7 -1.5 -1.5 -.7 1.5 -.7 z" fill="#ffd166"/>'),
};

export function icon(id) {
  return ICONS[id] || '';
}
