// Chạy mô hình AI ngay trên máy người dùng, trong luồng riêng để trang không bị đứng.
// Trang chính gửi {cmd:'bg'|'up'|'asr', ...}; worker trả {type:'load'|'run'|'mask'|'tile'|'text'|'done'|'error', ...}.
import { ort, env, pipeline } from '/assets/vendor/ai.min.mjs';

const V = '/assets/vendor/';
const HF = 'https://huggingface.co/';
const BG = HF + 'Ko033/isnet-general-use-onnx/resolve/5349b617911fd60c619b52f32e2b593517b78df3/onnx/model_fp16.onnx';
const ASR = {
  fast: ['huuquyet/PhoWhisper-base', '7623a803636be73f54c30dfa4ce1c42cdc9bbbcf'],
  best: ['huuquyet/PhoWhisper-small', '515c6b55639f2944aa8b64f2b0268b41c944353c'],
  multi: ['onnx-community/whisper-base', '27a07b4b52b3a4c5886134bb4320e93e1a4bbc7c'],
};
const post = (m, t) => postMessage(m, t || []);
env.allowLocalModels = false;
ort.env.logLevel = 'error';
// Bản wasm thường nhẹ bằng nửa bản có WebGPU, chỉ tải bản lớn khi thật sự dùng card đồ họa.
const runtime = gpu => { const f = V + 'ort-wasm-simd-threaded' + (gpu ? '.asyncify' : ''); ort.env.wasm.wasmPaths = { mjs: f + '.mjs', wasm: f + '.wasm' }; };
const cores = () => { ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(8, Math.max(1, navigator.hardwareConcurrency || 4)) : 1; };

// Tải tệp mô hình có báo tiến độ, lưu vào bộ nhớ đệm để lần sau khỏi tải lại.
async function model(url) {
  let cache = null;
  try { cache = await caches.open('tcc-ai'); const hit = await cache.match(url); if (hit) return new Uint8Array(await hit.arrayBuffer()); } catch (e) {}
  const r = await fetch(url);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const total = +r.headers.get('content-length') || 0, rd = r.body.getReader(), parts = [];
  let got = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; post({ type: 'load', got, total }); }
  const out = new Uint8Array(got);
  let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
  try { await cache.put(url, new Response(out)); } catch (e) {}
  return out;
}

/* ----- Xóa nền: ISNet, vào 1024x1024 RGBA, ra mặt nạ 1024x1024 ----- */
let bgS = null;
async function bg({ data }) {
  if (!bgS) { runtime(false); cores(); bgS = await ort.InferenceSession.create(await model(BG), { executionProviders: ['wasm'], logSeverityLevel: 3 }); }
  post({ type: 'run' });
  const N = 1024, n = N * N, x = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { x[i] = data[i * 4] / 255 - 0.5; x[i + n] = data[i * 4 + 1] / 255 - 0.5; x[i + 2 * n] = data[i * 4 + 2] / 255 - 0.5; }
  const out = (await bgS.run({ [bgS.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, N, N]) }))[bgS.outputNames[0]].data;
  let lo = Infinity, hi = -Infinity;
  for (const v of out) { if (v < lo) lo = v; if (v > hi) hi = v; }
  const mask = new Uint8Array(n), k = 255 / (hi - lo || 1);
  for (let i = 0; i < n; i++) mask[i] = (out[i] - lo) * k + 0.5;
  post({ type: 'mask', mask }, [mask.buffer]);
}

/* ----- Làm nét, phóng to: Real-ESRGAN general x4v3, chạy theo từng ô ----- */
const TILE = 256, PAD = 16, CORE = TILE - 2 * PAD;
let upS = null, upGpu = false;
const upModel = () => model(V + 'realesr-general-x4v3.onnx');
const upCreate = async gpu => { upS = await ort.InferenceSession.create(await upModel(), { executionProviders: [gpu ? 'webgpu' : 'wasm'], logSeverityLevel: 3 }); upGpu = gpu; };
const hasGpu = async () => { try { const a = await navigator.gpu.requestAdapter(); return !!a && !(a.info && a.info.isFallbackAdapter); } catch (e) { return false; } };
const upRun = async x => { const t = (await upS.run({ [upS.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, TILE, TILE]) }))[upS.outputNames[0]]; const d = t.location === 'cpu' ? t.data : await t.getData(); t.dispose && t.location !== 'cpu' && t.dispose(); return d; };
// Card đồ họa lỗi có thể trả ảnh rác mà không báo: so màu trung bình của ô ra với ô vào.
const sane = (x, y) => { let a = 0, b = 0; for (let i = 0; i < x.length; i += 7) a += x[i]; for (let i = 0; i < y.length; i += 112) b += y[i]; return Math.abs(a / Math.ceil(x.length / 7) - b / Math.ceil(y.length / 112)) < 0.08; };
async function up({ data, w, h, scale, gpu }) {
  if (!upS) { const g = gpu && await hasGpu(); runtime(g); cores(); try { await upCreate(g); } catch (e) { if (!g) throw e; await upCreate(false); } }
  const cols = Math.ceil(w / CORE), rows = Math.ceil(h / CORE), n = cols * rows, k = 4 / scale, P = TILE * TILE;
  post({ type: 'run', gpu: upGpu, n });
  let i = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x0 = c * CORE, y0 = r * CORE, cw = Math.min(CORE, w - x0), ch = Math.min(CORE, h - y0), x = new Float32Array(P * 3);
    for (let y = 0; y < TILE; y++) { const sy = Math.min(h - 1, Math.max(0, y0 + y - PAD)); for (let q = 0; q < TILE; q++) { const s = (sy * w + Math.min(w - 1, Math.max(0, x0 + q - PAD))) * 4, d = y * TILE + q; x[d] = data[s] / 255; x[d + P] = data[s + 1] / 255; x[d + 2 * P] = data[s + 2] / 255; } }
    let y;
    try { y = await upRun(x); if (upGpu && i === 0 && !sane(x, y)) throw new Error('gpu'); }
    catch (e) { if (!upGpu) throw e; await upCreate(false); post({ type: 'run', gpu: false, n }); y = await upRun(x); }
    // Mô hình luôn ra gấp 4; cần gấp 2 hoặc giữ cỡ thì lấy trung bình từng cụm điểm ảnh.
    const ow = cw * scale, oh = ch * scale, W = TILE * 4, Q = W * W, out = new Uint8ClampedArray(ow * oh * 4), off = PAD * 4;
    for (let v = 0; v < oh; v++) for (let u = 0; u < ow; u++) {
      const d = (v * ow + u) * 4;
      for (let ch3 = 0; ch3 < 3; ch3++) { let s = 0; for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) s += y[ch3 * Q + (off + v * k + a) * W + off + u * k + b]; out[d + ch3] = s / (k * k) * 255; }
      out[d + 3] = 255;
    }
    post({ type: 'tile', i: ++i, n, x: x0 * scale, y: y0 * scale, w: ow, h: oh, data: out }, [out.buffer]);
  }
  post({ type: 'done' });
}

/* ----- Giọng nói thành chữ: PhoWhisper (tiếng Việt), Whisper (tiếng khác) ----- */
const pipes = {};
// Cắt ở chỗ im lặng nhất trong khoảng 18 đến 28 giây để không đứt giữa từ.
function cuts(a, sr = 16000) {
  const out = [], win = sr / 10; let s = 0;
  while (a.length - s > 28 * sr) {
    let best = s + 28 * sr, low = Infinity;
    for (let p = s + 18 * sr; p + win <= s + 28 * sr; p += win / 2) { let e = 0; for (let i = p; i < p + win; i += 4) e += a[i] * a[i]; if (e < low) { low = e; best = p + win / 2; } }
    out.push([s, best]); s = best;
  }
  if (a.length - s > sr / 5) out.push([s, a.length]);
  return out;
}
// Nhạc hoặc chọn sai ngôn ngữ dễ làm Whisper lặp mãi một cụm từ, chỉ giữ lại một lần.
const unloop = s => s.replace(/(\S.{3,120}?)(?:[\s,.;]*\1){2,}/gu, '$1');
async function asr({ audio, model: key, lang }) {
  const [id, revision] = ASR[key];
  if (!pipes[key]) {
    runtime(false); cores();
    const files = {};
    pipes[key] = await pipeline('automatic-speech-recognition', id, { revision, dtype: 'q8', device: 'wasm', session_options: { logSeverityLevel: 3 },
      progress_callback: p => { if (p.status !== 'progress' || !p.total) return; files[p.file] = [p.loaded, p.total]; const f = Object.values(files); post({ type: 'load', got: f.reduce((s, x) => s + x[0], 0), total: f.reduce((s, x) => s + x[1], 0) }); } });
  }
  const seg = cuts(audio);
  post({ type: 'run', n: seg.length });
  for (let i = 0; i < seg.length; i++) {
    const a = audio.slice(seg[i][0], seg[i][1]);
    let peak = 0; for (const v of a) { const m = Math.abs(v); if (m > peak) peak = m; }
    // Đoạn im lặng làm Whisper bịa ra chữ, bỏ qua.
    const text = peak < 0.01 ? '' : unloop((await pipes[key](a, { language: lang, task: 'transcribe', max_new_tokens: 256 })).text.trim());
    post({ type: 'text', i: i + 1, n: seg.length, start: seg[i][0] / 16000, text });
  }
  post({ type: 'done' });
}

const CMD = { bg, up, asr };
onmessage = async e => { try { await CMD[e.data.cmd](e.data); } catch (err) { console.error(err); post({ type: 'error', message: String(err && err.message || err) }); } };
