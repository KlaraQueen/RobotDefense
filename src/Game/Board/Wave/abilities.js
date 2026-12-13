// Distance is expressed in percentage points of board width.
function nearby(active, from, radius, excluded) {
  let nearest, limit = radius;
  for (const other of active.values()) {
    if (other === from || excluded.has(other.id)) continue;
    const d = Math.hypot(from.x - other.x, (from.y - other.y) * 9 / 16);
    if (d <= limit) { nearest = other; limit = d; }
  }
  return nearest;
}

export function impact(sim, target, shot, hit) {
  const { type, damage, pulse } = shot;
  const seen = new Set([target.id]);
  let origin = target;
  let jumps = 0;
  let radius = 6;
  if (type === "foam" || type === "frost") {
    const ice = type === "frost";
    const key = ice ? "iceUntil" : "foamUntil";
    target[key] = sim.elapsed + (ice ? 420 : 1700);
    if (!ice) {
      const other = nearby(sim.active, target, 5, seen);
      if (other) other.foamUntil = target.foamUntil;
    }
  }
  if (type === "spring" && pulse) jumps = 1;
  if (type === "gong" && pulse) { jumps = 3; radius = 8; }
  if (type === "storm" && pulse) { jumps = 2; radius = 7; }
  const pierce = type === "thorn" && pulse && target.layers > 1;
  hit(sim, target, damage + (pierce ? 1 : 0));
  for (let j = 0; j < jumps; j++) {
    const next = nearby(sim.active, origin, radius, seen);
    if (!next) break;
    seen.add(next.id);
    sim.links.push({ x: origin.x, y: origin.y, tx: next.x, ty: next.y,
      type, expiresAt: sim.elapsed + 155 });
    hit(sim, next, damage);
    if (type === "storm") origin = next;
  }
}

export function moveTime(balloon, now) {
  const start = balloon.lastMove ?? balloon.bornAt;
  const ice = Math.max(0, Math.min(now, balloon.iceUntil || 0) - start);
  const foam = Math.max(0, Math.min(now, balloon.foamUntil || 0) - start - ice);
  const resistance = balloon.type === "vip" ? 0.5 : 1;
  balloon.delay = (balloon.delay || 0) + resistance * (ice + foam * 0.35);
  balloon.lastMove = now;
  balloon.effect = balloon.iceUntil > now ? "ice" : balloon.foamUntil > now ? "foam" : "";
  return now - balloon.bornAt - balloon.delay;
}
