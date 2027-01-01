// 그림과 소리를 읽는 길. 파일 하나로 묶은 판(tools/one.mjs)에서는 안에 든 것을, 아니면 곁의 파일을 읽는다
const IN = globalThis.NANGIN_FILES || {};
export const at = p => IN[p] || p;
export const bytes = p => { const d = IN[p]; if (!d) return fetch(p).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error(p))); const s = atob(d.slice(d.indexOf(',') + 1)), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return Promise.resolve(a.buffer); };
