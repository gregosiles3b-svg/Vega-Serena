// HUD y paneles de interfaz de usuario para Vega Serena (isla).
// Extraído de web/src/main.js (sección HUD, líneas ~1723-1897).
// Se importa en main.js y se inicializa pasando las referencias necesarias.

export function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

export function costText(cost, RESOURCES) {
  return Object.entries(cost).map(([id, n]) => `${RESOURCES[id].name} x${n}`).join(', ');
}

export function buildNeedsHud(needsList, NEED_ORDER, NEED_META) {
  const needRows = {};
  for (const key of NEED_ORDER) {
    const meta = NEED_META[key];
    const row = document.createElement('div');
    row.className = 'need-row';
    row.innerHTML = `<span class="need-icon" title="${meta.label}">${meta.icon}</span><div class="need-track"><div class="need-fill"></div></div><span class="need-val">0</span>`;
    row.querySelector('.need-fill').style.background = meta.color;
    needsList.appendChild(row);
    needRows[key] = {
      row,
      fill: row.querySelector('.need-fill'),
      val: row.querySelector('.need-val'),
    };
  }
  return needRows;
}

export function buildTray(buildTray, FURNITURE_ORDER, FURNITURE, icon, onSelectItem) {
  const trayCards = {};
  for (const id of FURNITURE_ORDER) {
    const def = FURNITURE[id];
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'tray-card';
    card.innerHTML = `<span class="tray-icon">${icon(id)}</span><span class="tray-name">${def.name}</span><span class="tray-cost"></span>`;
    const costEl = card.querySelector('.tray-cost');
    for (const [resId, n] of Object.entries(def.cost)) {
      const chip = document.createElement('span');
      chip.className = 'cost-chip';
      chip.innerHTML = `${icon(resId)}<span>${n}</span>`;
      costEl.appendChild(chip);
    }
    card.addEventListener('click', () => onSelectItem(id));
    buildTray.appendChild(card);
    trayCards[id] = card;
  }
  return trayCards;
}

export function refreshTraySelection(trayCards, FURNITURE_ORDER, buildItemId) {
  for (const id of FURNITURE_ORDER) {
    trayCards[id].classList.toggle('selected', id === buildItemId);
  }
}

export function refreshTrayAffordability(trayCards, FURNITURE_ORDER, FURNITURE, canAffordFn) {
  for (const id of FURNITURE_ORDER) {
    const def = FURNITURE[id];
    const ok = canAffordFn(def.cost);
    trayCards[id].classList.toggle('unaffordable', !ok);
    trayCards[id].querySelector('.tray-cost').classList.toggle('short', !ok);
  }
}

export function refreshHud(needRows, NEED_ORDER, needs, MOODS, ui, lastMoodIndex) {
  for (const key of NEED_ORDER) {
    const v = needs.values[key];
    const r = needRows[key];
    r.fill.style.width = `${clamp(v / 100, 0, 1) * 100}%`;
    r.val.textContent = String(Math.round(v));
    r.row.classList.toggle('critical', needs.isCritical(key));
  }

  const moodIndex = needs.mood;
  const mood = MOODS[moodIndex];
  ui.moodFace.textContent = mood.emoji;
  ui.moodLabel.textContent = mood.label;
  ui.moodOrb.style.setProperty('--orb', mood.color);

  let newLastMoodIndex = lastMoodIndex;
  if (moodIndex !== lastMoodIndex) {
    newLastMoodIndex = moodIndex;
    ui.moodOrb.classList.remove('pulse');
    void ui.moodOrb.offsetWidth;
    ui.moodOrb.classList.add('pulse');
  }
  return newLastMoodIndex;
}

export function renderBag(bagList, bagCapacityText, bagCapacityFill, INVENTORY_CAPACITY, getCountFn, inventoryTotalFn, RESOURCE_ORDER, RESOURCES, NEED_META, removeItemFn, needs, iconFn, spawnPopupFn, refreshHudFn, saveNowFn) {
  const total = inventoryTotalFn();
  bagCapacityText.textContent = `${total} / ${INVENTORY_CAPACITY}`;
  bagCapacityFill.style.width = `${Math.min(100, (total / INVENTORY_CAPACITY) * 100)}%`;
  bagList.innerHTML = '';

  const owned = RESOURCE_ORDER.filter((id) => getCountFn(id) > 0);
  if (owned.length === 0) {
    bagList.innerHTML = '<p class="empty-msg">Tu bolsa está vacía. Recoge fruta, madera, piedra, conchas y peces por la isla.</p>';
    return;
  }

  for (const id of owned) {
    const res = RESOURCES[id];
    const row = document.createElement('div');
    row.className = 'bag-row';

    const info = document.createElement('div');
    info.className = 'bag-info';
    const strong = document.createElement('strong');
    strong.textContent = res.name;
    const small = document.createElement('small');
    small.textContent = res.edible
      ? `Comer: +${res.edible.amount} ${NEED_META[res.edible.need].label}`
      : 'Material de construcción';
    info.append(strong, small);

    const iconEl = document.createElement('span');
    iconEl.className = 'bag-icon';
    iconEl.innerHTML = iconFn(res.icon);

    const qty = document.createElement('span');
    qty.className = 'bag-qty';
    qty.textContent = `×${getCountFn(id)}`;

    row.append(iconEl, info, qty);

    if (res.edible) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn primary';
      btn.textContent = 'Comer';
      btn.addEventListener('click', () => {
        removeItemFn(id, 1);
        needs.modify(res.edible.need, res.edible.amount);
        const meta = NEED_META[res.edible.need];
        spawnPopupFn(`+${res.edible.amount} ${meta.label}`, { x: 0, y: 1.55, z: 0 }, 'need', meta.iconId);
        refreshHudFn();
        saveNowFn();
      });
      row.appendChild(btn);
    }
    bagList.appendChild(row);
  }
}

export function onInventoryChanged(bagBadge, inventoryTotalFn, refreshTrayAffordabilityFn, bagPanel, renderBagFn, canAffordFn) {
  bagBadge.textContent = String(inventoryTotalFn());
  refreshTrayAffordabilityFn(canAffordFn);
  if (!bagPanel.classList.contains('hidden')) renderBagFn();
}

export function updateClock(ui) {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  ui.clockTime.textContent = `${hh}:${mm}`;
  const h = d.getHours() + d.getMinutes() / 60;
  ui.clockIcon.textContent = (h >= 7 && h < 18) ? '☀️' : (h >= 5 && h < 7) ? '🌅' : (h >= 18 && h < 20.5) ? '🌇' : '🌙';
}