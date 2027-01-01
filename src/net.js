// 계정과 서버 저장. Firebase 를 REST 로 부른다. 비밀번호는 어디에도 남기지 않고, 다음에 들어올 표만 이 기기에 둔다
import { SERVER } from './server.js';
export const READY = !!(SERVER.apiKey && SERVER.databaseURL), ID = /^[a-z0-9]{4,16}$/;
const MAIL = '@id.nangin.invalid', KEY = 'endless_login', say = t => Object.assign(new Error(t), { say: 1 });
const MSG = [[/CONFIGURATION_NOT_FOUND|OPERATION_NOT_ALLOWED/, '서버에서 로그인을 아직 켜지 않았다.'], [/EMAIL_EXISTS/, '이미 있는 아이디다.'], [/EMAIL_NOT_FOUND|INVALID_PASSWORD|INVALID_LOGIN/, '아이디나 비밀번호가 맞지 않는다.'], [/TOO_MANY/, '너무 여러 번 시도했다. 조금 뒤에 다시 하자.'], [/Permission|401|403/i, '서버가 허락하지 않았다.']];
export const net = { user: null, synced: false };
const store = u => { try { u ? localStorage.setItem(KEY, JSON.stringify({ uid: u.uid, id: u.id, refresh: u.refresh })) : localStorage.removeItem(KEY); } catch {} };
async function call(url, o = {}) { let r; try { r = await fetch(url, { ...o, signal: AbortSignal.timeout(8000) }); } catch { throw say('서버에 닿지 못했다. 인터넷을 확인하자.'); } const j = await r.json().catch(() => null); if (r.ok) return j; const m = `${r.status} ${j?.error?.message || j?.error || ''}`; throw Object.assign(say((MSG.find(([q]) => q.test(m)) || [0, '서버가 답하지 못했다. 조금 뒤에 다시 하자.'])[1]), { code: m }); }
const post = (url, body) => call(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
async function token(u) { if (u.token && Date.now() < u.until) return u.token; const r = await post(`https://securetoken.googleapis.com/v1/token?key=${SERVER.apiKey}`, { grant_type: 'refresh_token', refresh_token: u.refresh }); Object.assign(u, { token: r.id_token, refresh: r.refresh_token, until: Date.now() + (r.expires_in - 120) * 1000 }); if (net.user === u) store(u); return u.token; }
const at = async u => `${SERVER.databaseURL}/endless/save/${u.uid}.json?auth=${await token(u)}`;
// 지난번에 들어온 계정. 서버에 묻기 전에도 누구인지는 안다
export function recall() { if (!READY) return null; try { const u = JSON.parse(localStorage.getItem(KEY)); if (u?.uid && u.refresh) return net.user = u; } catch {} return null; }
export async function sign(id, pw, fresh) { id = id.trim().toLowerCase(); if (!READY) throw say('로그인 서버를 아직 열지 않았다.'); if (!ID.test(id)) throw say('아이디는 영어 소문자와 숫자 4~16자.'); if (pw.length < 8) throw say('비밀번호는 8자부터.'); const r = await post(`https://identitytoolkit.googleapis.com/v1/accounts:${fresh ? 'signUp' : 'signInWithPassword'}?key=${SERVER.apiKey}`, { email: id + MAIL, password: pw, returnSecureToken: true }); net.synced = false; net.user = { uid: r.localId, id, refresh: r.refreshToken, token: r.idToken, until: Date.now() + (r.expiresIn - 120) * 1000 }; store(net.user); return net.user; }
export function leave() { clearTimeout(push.t); net.user = null; net.synced = false; store(null); }
// 서버의 기록과 이 기기의 기록 가운데 나중 것을 쓴다. 맞춰 보기 전에는 서버에 쓰지 않는다
export async function sync(mine) { const u = net.user; if (!u) return null; let v; try { v = await call(await at(u)); } catch (e) { if (net.user === u && /TOKEN|USER_|400/.test(e.code || '')) { leave(); throw say('다시 로그인해야 한다.'); } throw e; } if (net.user !== u) return null; net.synced = true; if (v?.save && (v.at || 0) > (mine?.at || 0)) try { return JSON.parse(v.save); } catch {} if (mine) push(mine, 0); return null; }
export function push(save, wait = 1500) { if (!net.user || !net.synced) return; clearTimeout(push.t); const u = net.user, body = JSON.stringify({ id: u.id, at: save.at || 0, save: JSON.stringify(save) }); push.t = setTimeout(async () => { try { await call(await at(u), { method: 'PUT', body }); } catch { if (net.user === u) net.synced = false; } }, wait); }
