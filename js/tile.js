import { CONFIG } from './config.js';

export function netWorthLevel(netWorth) {
  if (netWorth >= CONFIG.NET_WORTH.HIGH) return 'high';
  if (netWorth >= CONFIG.NET_WORTH.MID) return 'mid';
  return 'low';
}

function el(tag, className, text = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

export function createTile(person) {
  const tile = el('div', 'tile tile--' + netWorthLevel(person.netWorth));

  const top = el('div', 'tile__top');
  const country = el('span', 'tile__country', person.country);
  const age = el('span', 'tile__age', person.age);
  top.append(country, age);

  const photo = el('img', 'tile__photo');
  photo.src = person.photo;
  photo.alt = person.name;

  const name = el('div', 'tile__name', person.name);
  const interest = el('div', 'tile__interest', person.interest);
  tile.append(top, photo, name, interest);

  return tile;
}