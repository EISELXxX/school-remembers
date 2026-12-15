export const rooms = [
  ['home', 'Главная'],
  ['history', 'История школы'],
  ['life', 'Выпускники и школьная жизнь'],
  ['directors', 'Директора'],
  ['about', 'О проекте'],
];
const aliases = { people: 'directors', collection: 'directors', graduates: 'life', wall: 'life' };
export function resolveRoute(hash) {
  const id = hash.replace(/^#/, '') || 'home';
  return Object.hasOwn(aliases, id) ? aliases[id] : rooms.some((r) => r[0] === id) ? id : 'home';
}
export const modeForRoute = (id) => (id === 'directors' ? 'people' : id === 'life' ? 'wall' : id);
