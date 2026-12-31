// An enlarged schematic. The sheet and every fleck share (u,v) coordinates,
// so reversing the scroll returns each particle to the same place.
const tau = Math.PI * 2;
const clamp = (v: number) => Math.min(1, Math.max(v, 0));
function ease(t: number) {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}

export function makeFilm(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const c = ctx;
  let seed = 912;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const grains = Array.from({ length: 2600 }, () => ({
    u: random(),
    v: random(),
    r: 0.48 + Math.pow(random(), 4) * 2.4,
    dx: random(),
    dy: random(),
    drift: random(),
  }));
  const wetSpots = Array.from({ length: 24 }, () => [
    0.07 + 0.85 * random(),
    0.12 + 0.8 * random(),
    3 + random() ** 2 * 17,
  ]);
  // Fine, stable grain across the satin highlights.
  const tile = document.createElement("canvas");
  tile.width = tile.height = 192;
  const tc = tile.getContext("2d")!;
  const pixels = tc.createImageData(192, 192);
  for (let i = 0; i < pixels.data.length; i += 4) {
    pixels.data[i] =
      pixels.data[i + 1] =
      pixels.data[i + 2] =
        random() < 0.5 ? 255 : 45;
    pixels.data[i + 3] = random() * 37;
  }
  tc.putImageData(pixels, 0, 0);
  const pattern = c.createPattern(tile, "repeat");
  const oval = (
    x: number,
    y: number,
    rx: number,
    ry: number,
    fill: string | CanvasGradient,
  ) => {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, tau);
    c.fillStyle = fill;
    c.fill();
  };
  const shade = (g: CanvasGradient, ...colors: string[]) => {
    colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
    return g;
  };
  function bead(x: number, y: number, r: number, flat: number) {
    if (r < 0.7) return;
    c.save();
    c.translate(x, y);
    c.rotate(-0.24);
    c.scale(1, flat);
    const shadow = shade(
      c.createRadialGradient(
        0.32 * r,
        0.29 * r,
        0,
        0.32 * r,
        0.29 * r,
        r * 1.29,
      ),
      "#69290642",
      "#69290633",
      "#69290600",
    );
    oval(r * 0.32, r * 0.29, r * 1.29, r * 1.29, shadow);
    const glass = c.createRadialGradient(
      -r * 0.17,
      -r * 0.17,
      r * 0.05,
      0,
      0,
      r,
    );
    [
      [0, "#fff8cf21"],
      [0.63, "#f9e4bf33"],
      [0.78, "#fff3cd73"],
      [0.95, "#d094485c"],
      [1, "#7a3e2355"],
    ].forEach(([at, color]) => glass.addColorStop(Number(at), String(color)));
    oval(0, 0, r, r, glass);
    const lens = shade(
      c.createLinearGradient(0, -r, 0, r),
      "#ffffffde",
      "#fffef433",
      "#89360b35",
      "#fff1bca1",
      "#fffef6",
    );
    oval(0, 0, r * 0.96, r * 0.96, lens);
    c.rotate(-0.34);
    oval(0, -r * 0.68, r * 0.42, r * 0.15, "#fffffa");
    oval(-r * 0.53, -r * 0.43, r * 0.085, r * 0.075, "#fff");
    oval(r * 0.13, r * 0.76, r * 0.29, r * 0.07, "#fff");
    c.restore();
  }
  let last = -1;
  return (progress: number) => {
    const w = Math.min(
      1530,
      Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio)),
    );
    if (!w || (canvas.width === w && progress === last)) return;
    if (canvas.width !== w) {
      canvas.width = w;
      canvas.height = Math.round((w * 690) / 900);
    }
    last = progress;
    c.setTransform(w / 900, 0, 0, w / 900, 0, 0);
    c.clearRect(0, 0, 900, 690);
    const wet = ease((progress - 0.08) / 0.44);
    const split = ease((progress - 0.49) / 0.54);
    const ripple = 1 - 0.45 * wet;
    const front = 1.12 - 1.23 * split;
    function edge(v: number) {
      return (
        front +
        0.045 * Math.sin(v * 17 + progress * 18) +
        0.029 * Math.cos(v * 45) +
        0.009 * Math.sin(v * 134) +
        0.004 * Math.cos(v * 347)
      );
    }
    const X = (u: number, v: number) =>
      58 + 618 * u + 160 * v + wet * (19 - 39 * v);
    const Y = (u: number, v: number) =>
      234 +
      278 * v -
      109 * u +
      61 * ripple * Math.sin(tau * u - 0.55 + v * 0.67 + 1.56 * wet) +
      wet * (29 * v - 10);
    c.save();
    c.translate(-48 * split, 0);
    c.translate(452, 604);
    c.scale(1, 0.096);
    const shadeSize = 364 - 105 * split;
    oval(
      0,
      0,
      shadeSize,
      shadeSize,
      shade(
        c.createRadialGradient(0, 0, 0, 0, 0, shadeSize),
        "#92410937",
        "#c5782919",
        "#d5873500",
      ),
    );
    c.restore();

    if (front > -0.105) {
      const sheet = new Path2D();
      sheet.moveTo(X(0, 0), Y(0, 0));
      function line(u: number, v: number) {
        sheet.lineTo(X(u, v), Y(u, v));
      }
      for (let i = 1; i <= 130; i++) line((clamp(edge(0)) * i) / 130, 0);
      for (let i = 1; i <= 236; i++) line(clamp(edge(i / 236)), i / 236);
      for (let i = 129; i >= 0; i--) line((clamp(edge(1)) * i) / 130, 1);
      sheet.closePath();
      c.save();
      c.globalAlpha = 1 - ease((split - 0.79) / 0.2);
      c.lineJoin = "round";
      c.strokeStyle = "#ab561e";
      c.lineWidth = 2.1;
      c.stroke(sheet);
      const gold = c.createLinearGradient(77, 300, 695, 300 - 354 + wet * 70);
      const light = 0.38 + 0.25 * wet;
      for (const [n, col] of [
        [0, "#b95d19"],
        [0.09, "#f4ab47"],
        [light - 0.22, "#ffc153"],
        [light - 0.11, "#f69728"],
        [light, "#d4751b"],
        [light + 0.12, "#fba336"],
        [light + 0.22, "#ffdc81"],
        [light + 0.27, "#ffe8a6"],
        [light + 0.34, "#fdbc52"],
        [1, "#c47020"],
      ] as const)
        gold.addColorStop(n, col);
      c.fillStyle = gold;
      c.fill(sheet);
      c.clip(sheet);
      // Skim the curved edges with a broad reflection and narrow rim light.
      const foil = shade(
        c.createLinearGradient(390, 105, 505, 485),
        "#fff9ddad",
        "#ffd16a55",
        "#ffda7805",
        "#ec852100",
        "#ffe69a75",
      );
      c.fillStyle = foil;
      c.fillRect(0, 0, 900, 690);
      if (pattern) {
        c.fillStyle = pattern;
        c.fillRect(0, 0, 900, 690);
      }
      for (const v of [0, 1]) {
        const rim = new Path2D();
        rim.moveTo(X(0, v), Y(0, v));
        for (let j = 1; j <= 128; j++) rim.lineTo(X(j / 128, v), Y(j / 128, v));
        c.lineWidth = 13;
        c.strokeStyle = "#fffccd30";
        c.stroke(rim);
        c.lineWidth = 4;
        c.strokeStyle = "#fff6bf";
        c.stroke(rim);
      }
      c.lineWidth = 2;
      c.strokeStyle = "#fffde1";
      c.stroke(sheet);
      // Feather the thinning edge into the surrounding flecks.
      if (split > 0) {
        c.globalCompositeOperation = "destination-out";
        for (const point of grains) {
          const d = edge(point.v) - point.u;
          if (d <= 0 || d > 0.13) continue;
          const radius =
            (1 - d / 0.13) ** 2 * (5 + 12 * point.dx) * ease(split / 0.18);
          oval(
            X(point.u, point.v),
            Y(point.u, point.v),
            radius,
            radius * 0.89,
            "#000b",
          );
        }
      }
      c.restore();
    }
    // Release follows an uneven boundary. Nothing moves once scrolling stops.
    for (const { u, v, r, dx, dy, drift } of grains) {
      const distance = u - edge(v);
      const leaving = ease((distance + 0.06 + 0.075 * dx) / 0.68);
      const size = r * (1 + 0.85 * leaving);
      const x =
        X(u, v) +
        leaving * ((dx - 0.39) * 265 + 38 * Math.sin(6 * v + 7 * progress));
      const adrift =
        Y(u, v) +
        leaving * ((dy - 0.5) * 346 - 45 * Math.cos(7 * u - 5 * progress));
      const curl =
        325 +
        97 * Math.sin(x / 138 + 0.92) +
        Math.cos(6.1 * v) * (57 - 35 * Math.cos(x / 140)) +
        (dy - 0.5) * 124;
      const y =
        adrift +
        (curl - adrift) *
          ease((progress - 0.77) / 0.23) *
          (0.97 - 0.53 * drift ** 4);
      const alpha =
        clamp(x / 65) *
        clamp((900 - x) / 66) *
        clamp(y / 65) *
        clamp((670 - y) / 85);
      if (!alpha) continue;
      c.globalAlpha = alpha * (0.25 + 0.43 * drift) * (1 - 0.32 * leaving);
      const color =
        distance > 0
          ? drift > 0.45
            ? "#cd691b"
            : "#eca438"
          : drift > 0.4
            ? "#fffbca"
            : "#aa5010";
      if (size < 1.7) {
        c.fillStyle = color;
        c.fillRect(x, y, size, size);
      } else {
        oval(x, y, size, size, color);
        oval(
          x - size * 0.22,
          y - size * 0.33,
          size * 0.4,
          size * 0.4,
          "#fffae7",
        );
      }
    }
    c.globalAlpha = 1;
    const lift = 1 - ease((progress - 0.5) / 0.2);
    for (const [u, v, r] of wetSpots)
      bead(X(u, v), Y(u, v), r * wet * lift, 0.7);
    // Distinct arrival paths converge on the same flexible plane.
    for (const [u, v, r, delay] of [
      [0.55, 0.53, 57, 0],
      [0.19, 0.42, 25, 0.06],
      [0.81, 0.69, 32, 0.1],
      [0.7, 0.19, 16, 0.13],
    ]) {
      const arrival = ease((progress - delay) / 0.34);
      const spread = ease((progress - delay - 0.3) / 0.15);
      bead(
        X(u, v) + 52 * (1 - arrival),
        Y(u, v) - (Y(u, v) - 65 - delay * 445) * (1 - arrival),
        r * (0.82 + spread * 0.44) * lift,
        1 - spread * 0.45,
      );
    }
  };
}
