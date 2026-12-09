import fs from "node:fs";
import path from "node:path";

const SR = 22050;
const OUT = path.join(process.cwd(), "public", "audio");
fs.mkdirSync(OUT, { recursive: true });

function nota(freq, t, dur, amp, armónicos = [1, 0.45, 0.22, 0.12]) {
  let valor = 0;
  for (let i = 0; i < armónicos.length; i++) {
    valor += armónicos[i] * Math.sin(2 * Math.PI * freq * (i + 1) * t);
  }
  const ataque = Math.min(1, t / 0.006);
  const caida = Math.exp(-t * 3.4);
  return valor * amp * ataque * caida * Math.min(1, dur / 0.02);
}

function ruidoSuave(indice, estado) {
  const blanco = Math.random() * 2 - 1;
  estado.y = estado.y * 0.985 + blanco * 0.015;
  return estado.y;
}

function renderizar(nombre, duracion, generador) {
  const total = Math.floor(SR * duracion);
  const datos = new Float32Array(total);
  generador(datos, duracion);
  // normalización y fades
  let pico = 0;
  for (let i = 0; i < total; i++) pico = Math.max(pico, Math.abs(datos[i]));
  const escala = pico > 0 ? 0.82 / pico : 1;
  const fade = Math.floor(SR * 1.2);
  for (let i = 0; i < total; i++) {
    let v = datos[i] * escala;
    if (i < fade) v *= i / fade;
    if (i > total - fade) v *= (total - i) / fade;
    datos[i] = Math.max(-1, Math.min(1, v));
  }
  const buffer = Buffer.alloc(44 + total * 2);
  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + total * 2, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(SR, 24);
  buffer.writeUInt32LE(SR * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(total * 2, 40);
  for (let i = 0; i < total; i++) {
    buffer.writeInt16LE(Math.round(datos[i] * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(OUT, nombre), buffer);
  console.log(nombre, (buffer.length / 1024 / 1024).toFixed(2), "MB");
}

// 1. Río: pad grave, agua y notas pentatónicas
renderizar("rio-magdalena.wav", 30, (datos, dur) => {
  const estado = { y: 0 };
  const escala = [220, 261.63, 293.66, 329.63, 392, 440];
  const notas = [];
  for (let t = 1.5; t < dur - 2; t += 2.7) {
    notas.push({ t, f: escala[Math.floor(Math.random() * escala.length)] });
  }
  for (let i = 0; i < datos.length; i++) {
    const t = i / SR;
    let v = 0;
    v += Math.sin(2 * Math.PI * 110 * t) * 0.035;
    v += Math.sin(2 * Math.PI * 164.81 * t + 0.4) * 0.024;
    v += ruidoSuave(i, estado) * 1.4;
    for (const n of notas) {
      if (t >= n.t) v += nota(n.f, t - n.t, 4, 0.16) * 0.8;
    }
    datos[i] = v;
  }
});

// 2. Tambores: pulso de tambora y llamados
renderizar("tambores-cienaga.wav", 28, (datos, dur) => {
  const golpes = [];
  const base = 0.62;
  for (let t = 1.2; t < dur - 2; t += base) {
    golpes.push({ t, f: 76, amp: 0.55 });
    golpes.push({ t: t + 0.31, f: 118, amp: 0.3 });
    if (Math.round(t / base) % 4 === 0) golpes.push({ t: t + 0.46, f: 92, amp: 0.35 });
  }
  const llamados = [];
  const escala = [392, 440, 523.25, 587.33];
  for (let t = 2; t < dur - 2; t += 3.1) {
    llamados.push({ t, f: escala[Math.floor(Math.random() * escala.length)] });
  }
  for (let i = 0; i < datos.length; i++) {
    const t = i / SR;
    let v = 0;
    for (const g of golpes) {
      if (t >= g.t && t - g.t < 0.5) {
        const tt = t - g.t;
        v += Math.sin(2 * Math.PI * g.f * tt) * Math.exp(-tt * 9) * g.amp;
        v += Math.sin(2 * Math.PI * (g.f * 2.7) * tt) * Math.exp(-tt * 18) * g.amp * 0.18;
      }
    }
    for (const l of llamados) {
      if (t >= l.t) v += nota(l.f, t - l.t, 3, 0.1, [1, 0.3, 0.12]) * 0.7;
    }
    v += Math.sin(2 * Math.PI * 65 * t) * 0.02;
    datos[i] = v;
  }
});

// 3. Mariposas: marimba luminosa ascendente
renderizar("mariposas-aracataca.wav", 32, (datos, dur) => {
  const notas = [];
  const escala = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25];
  for (let t = 1; t < dur - 2; t += 0.46) {
    const f = escala[Math.floor(Math.random() * escala.length)];
    notas.push({ t, f, amp: 0.14 + Math.random() * 0.06 });
  }
  for (let i = 0; i < datos.length; i++) {
    const t = i / SR;
    let v = 0;
    for (const n of notas) {
      if (t >= n.t && t - n.t < 2.2) {
        v += nota(n.f, t - n.t, 2.2, n.amp, [1, 0.25, 0.16, 0.06]);
      }
    }
    v += Math.sin(2 * Math.PI * 130.81 * t) * 0.02;
    datos[i] = v;
  }
});
