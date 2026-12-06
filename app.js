
// ---------- Data (Tuesday 9 December, now = 10:15 AM) ----------
const START_NOW = 615, T0 = Date.now();
const getNow = () => START_NOW + Math.floor((Date.now() - T0) / 60000);
const fmtClock = m => { const h = Math.floor(m / 60) % 24, mm = String(m % 60).padStart(2,'0'); return (h % 12 || 12) + ':' + mm + ' ' + (h < 12 ? 'AM' : 'PM'); };
const stamp = () => 'Today, ' + fmtClock(getNow());
// id, name, phone, doctor, time, day, contact status, contact time, response, status
const APPTS = {
  'APT-24817':['Prakash Gokhale','98500 32917','Dr. Anand Joshi','10:45 AM','Today','Call attempted','Today, 9:40 AM','Awaiting response','Booked'],
  'APT-24790':['Meera Kulkarni','98220 41736','Dr. Anand Joshi','11:00 AM','Today','WhatsApp sent','Yesterday, 3:04 PM','Cancellation requested','Booked'],
  'APT-24803':['Sunita Pawar','97300 54482','Dr. Sneha Patil','11:15 AM','Today','WhatsApp sent','Yesterday, 3:04 PM','Awaiting response','Booked'],
  'APT-24862':['Aarav Bhosale','98811 90346','Dr. Kavita Rane','12:00 PM','Today','Not contacted','','','Booked'],
  'APT-24809':['Kiran Jadhav','99752 40683','Dr. Rahul Mehta','12:15 PM','Today','WhatsApp sent','Yesterday, 3:05 PM','Awaiting response','Booked'],
  'APT-24755':['Rohit Deshpande','97640 18825','Dr. Sneha Patil','12:30 PM','Today','Call attempted','Yesterday, 5:12 PM','Rescheduling requested','Booked'],
  'APT-24831':['Farida Shaikh','98905 66210','Dr. Anand Joshi','10:00 AM','Tomorrow','WhatsApp sent','Yesterday, 3:06 PM','Cancellation requested','Booked'],
  'APT-24846':['Vikram Iyer','99230 07514','Dr. Rahul Mehta','5:30 PM','Tomorrow','Call attempted','Yesterday, 6:05 PM','Rescheduling requested','Booked'],
  'APT-24712':['Sanjay More','98602 71093','Dr. Kavita Rane','6:30 PM','Yesterday','WhatsApp sent','7 Dec, 3:05 PM','Confirmed','Booked'],
  'APT-24768':['Neha Chavan','96370 22158','Dr. Rahul Mehta','4:00 PM','Yesterday','WhatsApp sent','7 Dec, 3:02 PM','Confirmed','Booked']
};
Object.assign(APPTS, {
  'APT-24751':['Mohan Kelkar','98221 30458','Dr. Anand Joshi','9:00 AM','Today','WhatsApp sent','8 Dec, 3:00 PM','Confirmed','Completed'],
  'APT-24758':['Shalini Rao','97663 21904','Dr. Kavita Rane','9:15 AM','Today','Call attempted','8 Dec, 5:40 PM','Awaiting response','No-show'],
  'APT-24774':['Lata Mhatre','97300 80413','Dr. Sneha Patil','9:30 AM','Today','WhatsApp sent','8 Dec, 2:50 PM','Confirmed','Arrived'],
  'APT-24763':['Ajay Phadke','99601 48273','Dr. Rahul Mehta','9:45 AM','Today','WhatsApp sent','8 Dec, 3:02 PM','Confirmed','Completed'],
  'APT-24779':['Nandini Joshi','98507 66120','Dr. Sneha Patil','10:00 AM','Today','Call attempted','8 Dec, 6:10 PM','Confirmed','Arrived'],
  'APT-24782':['Faisal Khan','97022 51837','Dr. Anand Joshi','10:00 AM','Today','WhatsApp sent','8 Dec, 3:05 PM','Cancellation requested','Cancelled'],
  'APT-24795':['Geeta Sathe','98818 04492','Dr. Kavita Rane','2:00 PM','Today','Call attempted','Today, 8:50 AM','Rescheduling requested','Rescheduled'],
  'APT-24798':['Ravi Bhagat','96044 72315','Dr. Rahul Mehta','4:30 PM','Today','WhatsApp sent','8 Dec, 3:08 PM','Confirmed','Booked'],
  'APT-24801':['Meghna Iyer','98330 59146','Dr. Sneha Patil','5:00 PM','Today','Call attempted','Today, 9:05 AM','Confirmed','Booked']
});
Object.assign(APPTS, {
  'APT-24871':['Shubham Kale','98224 30915','Dr. Anand Joshi','9:00 AM','Tomorrow','Not contacted','','','Booked'],
  'APT-24873':['Leela Pande','97301 66248','Dr. Sneha Patil','9:30 AM','Tomorrow','Not contacted','','','Booked'],
  'APT-24876':['Arun Deshpande','99230 81457','Dr. Rahul Mehta','10:30 AM','Tomorrow','Not contacted','','','Booked'],
  'APT-24881':['Pooja Nair','98904 77125','Dr. Anand Joshi','11:00 AM','Tomorrow','WhatsApp sent','Today, 9:20 AM','Confirmed','Booked'],
  'APT-24884':['Vaishali More','96371 40582','Dr. Kavita Rane','11:30 AM','Tomorrow','Not contacted','','','Booked'],
  'APT-24886':['Hemant Kulkarni','98601 23794','Dr. Sneha Patil','12:15 PM','Tomorrow','Not contacted','','','Booked'],
  'APT-24889':['Rina Thakur','97640 55031','Dr. Rahul Mehta','2:00 PM','Tomorrow','Not contacted','','','Booked'],
  'APT-24891':['Sameer Bapat','98819 70264','Dr. Kavita Rane','3:30 PM','Tomorrow','Not contacted','','','Booked'],
  'APT-24897':['Dinesh Waghmare','97650 31208','Dr. Rahul Mehta','5:00 PM','Tomorrow','Not contacted','','','Booked'],
  'APT-24899':['Kavita Joshi','98506 18843','Dr. Anand Joshi','6:15 PM','Tomorrow','Not contacted','','','Booked']
});
// Tomorrow's appointments, earliest first, and each patient's contact preference
const TOMORROW_IDS = ['APT-24871','APT-24873','APT-24831','APT-24876','APT-24881','APT-24884','APT-24886','APT-24889','APT-24891','APT-24897','APT-24846','APT-24899'];
const PREF = { 'APT-24871':'WhatsApp','APT-24873':'Call','APT-24831':'WhatsApp','APT-24876':'WhatsApp','APT-24881':'WhatsApp','APT-24884':'No WhatsApp','APT-24886':'WhatsApp','APT-24889':'WhatsApp','APT-24891':'WhatsApp','APT-24897':'Call','APT-24846':'Call','APT-24899':'WhatsApp' };
// Today's appointments, earliest first (Follow-ups only lists Booked and Arrived)
const TODAY_IDS = ['APT-24751','APT-24758','APT-24774','APT-24763','APT-24779','APT-24782','APT-24817','APT-24790','APT-24803','APT-24862','APT-24809','APT-24755','APT-24795','APT-24798','APT-24801'];
const GROUPS = [
  { title:'Starting soon, not confirmed', hint:'Call these patients now.', ids:['APT-24817','APT-24803','APT-24862','APT-24809'] },
  { title:'Cancellation and rescheduling requests', hint:'These patients have asked for a change.', ids:['APT-24790','APT-24755','APT-24831','APT-24846'] },
  { title:'Attendance not recorded', hint:'Past appointments still marked Booked.', ids:['APT-24712','APT-24768'] }
];
// In-memory state for the dropdowns
const state = {};
Object.keys(APPTS).forEach(id => {
  const a = APPTS[id], tl = [{ t:'Booked', text:'Booked in ClinicDesk', who:'ClinicDesk' }];
  if (a[6]) tl.push({ t:a[6], text:a[5], who:/^WhatsApp/.test(a[5]) ? 'System' : 'SK' });
  if (a[7] && a[7] !== 'Awaiting response') tl.push({ t:a[6] || '', text:'Response recorded: ' + a[7], who:'SK' });
  state[id] = { resp:a[7], appt:a[8], cs:a[5], ct:a[6], tl, note:'' };
});
// WhatsApp reminder batch for tomorrow: 'ready' | 'skipped' | 'sent'
const batch = { status:'ready', sentCount:0, sentAt:'', picks:{} };
const reasonOf = id => {
  const p = PREF[id], r = state[id].resp;
  return p === 'Call' ? 'Contact preference is call' : p === 'No WhatsApp' ? 'No WhatsApp number on record' : r === 'Cancellation requested' ? 'Asked to cancel' : r === 'Rescheduling requested' ? 'Asked to reschedule' : '';
};
const BASE_SEL = TOMORROW_IDS.filter(id => !reasonOf(id)).length;
const inBatch = id => batch.picks[id] !== undefined ? batch.picks[id] : !reasonOf(id);
const selCount = () => 48 + (TOMORROW_IDS.filter(inBatch).length - BASE_SEL);
const CONTACT_OPTS = ['WhatsApp sent','WhatsApp failed','Call attempted','In-person conversation'];
const CONTACT_TONE = { 'WhatsApp failed':'#B42318' };
const log = (id, text, who) => state[id].tl.push({ t:stamp(), text, who: who || 'SK' });
function setContact(id, cs) {
  const s = state[id]; s.cs = cs; s.ct = stamp();
  log(id, cs, cs === 'WhatsApp sent' ? 'System' : 'SK');
  toast(cs + ' · ' + APPTS[id][0]);
}

const RESP_TONE = { 'Awaiting response':['#E0A100','#7A5200'], 'Confirmed':['#2E9E5B','#1E7A45'], 'Cancellation requested':['#D92D20','#B42318'], 'Rescheduling requested':['#3B6FE0','#2A4FB0'] };
const APPT_TONE = { 'Booked':['#E8F2FE','#537FBC','#3662A1'], 'Arrived':['#F5F2FE','#9E86D8','#6C56A0'], 'Completed':['#F1FFF6','#519C61','#3C784A'], 'Cancelled':['#F4F4F4','#A3AAB0','#66717A'], 'Rescheduled':['#EEFDFF','#51A2A7','#397E84'], 'No-show':['#FAECE9','#C83E2E','#A53224'] };
const ACTIVE = s => s === 'Booked' || s === 'Arrived';

const mins = tm => { const m = /^(\d+):(\d+) (AM|PM)$/.exec(tm); let h = +m[1] % 12; if (m[3] === 'PM') h += 12; return h * 60 + +m[2]; };
const minsLeft = a => a[4] === 'Today' ? mins(a[3]) - getNow() : (a[4] === 'Tomorrow' ? 9999 : -9999);
const relOf = left => { if (left <= 0 || left > 2000) return ''; const h = Math.floor(left / 60), m = left % 60; return 'Starts in ' + (h ? h + ' hr' : '') + (h && m ? ' ' : '') + (m ? m + ' min' : ''); };

function nextAction(id) {
  const a = APPTS[id], s = state[id], left = minsLeft(a);
  if (s.appt === 'Arrived') return ['Update appointment status', 'Mark completed after the consultation'];
  if (s.appt !== 'Booked') return ['', ''];
  if (a[4] === 'Tomorrow') {
    if (['Cancellation requested','Rescheduling requested'].includes(s.resp)) return ['Update appointment status', ''];
    if (s.resp === 'Confirmed') return ['', ''];
    if (s.ct) return ['Call patient', ''];
    if (PREF[id] === 'WhatsApp') {
      if (batch.status === 'skipped') return ['', '', 'WhatsApp reminder skipped today'];
      return ['Send WhatsApp reminder', inBatch(id) && batch.status === 'ready' ? 'Included in today\u2019s batch' : 'Not in batch'];
    }
    return ['Call patient', PREF[id] === 'Call' ? 'Prefers a call \u00b7 not in batch' : 'No WhatsApp number \u00b7 not in batch'];
  }
  if (left <= 0) return ['Update appointment status', ''];
  if (['Confirmed','Cancellation requested','Rescheduling requested'].includes(s.resp)) return ['Update appointment status', ''];
  if (!s.ct) return [left <= 180 ? 'Call patient' : 'Send WhatsApp reminder', ''];
  return ['Call patient', ''];
}

const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CHEV = '<svg class="chev" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="#3F4A5E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg>';

const respFace = v => RESP_TONE[v] ? `<span class="rdot" style="background:${RESP_TONE[v][0]}"></span><span class="tt" style="font-weight:500;color:${RESP_TONE[v][1]}">${v}</span>` : `<span class="tt" style="color:#8A93A6">Select response</span>`;
const apptFace = v => { const t = APPT_TONE[v]; return `<span class="tag" style="background:${t[0]};color:${t[2]}"><span class="dotp" style="background:${t[1]}"></span><span class="tt">${v}</span></span>`; };
const DD_OPTS = { resp:['Awaiting response','Confirmed','Cancellation requested','Rescheduling requested'], appt:Object.keys(APPT_TONE),
  pref:['','Call','WhatsApp'], fstatus:['', ...Object.keys(APPT_TONE)], fresp:['','Not contacted','Awaiting response','Confirmed','Cancellation requested','Rescheduling requested'] };
const ddFace = (k, v) => k === 'pref' ? prefFace(v) : (k === 'appt' || k === 'fstatus') ? (v ? apptFace(v) : '<span class="tt" style="color:#8A93A6">Any status</span>')
  : k === 'fresp' ? (!v ? '<span class="tt" style="color:#8A93A6">Any response</span>' : v === 'Not contacted' ? '<span class="tt">Not contacted</span>' : respFace(v)) : respFace(v);
const ddCur = (id, k) => id === '_f' ? (k === 'fstatus' ? F.status : F.resp) : k === 'pref' ? prefOf(id) : state[id][k];

function rowHtml(id, last) {
  const a = APPTS[id], s = state[id], left = minsLeft(a);
  const rel = s.appt === 'Booked' ? relOf(left) : '';
  const relStyle = left > 0 && left <= 60 ? 'color:#B42318;font-weight:600' : 'color:#5A6478';
  const [next, note, plain] = nextAction(id);
  const rt = RESP_TONE[s.resp], at = APPT_TONE[s.appt];
  const respOpts = ['', 'Awaiting response', 'Confirmed', 'Cancellation requested', 'Rescheduling requested']
    .map(v => `<option value="${v}"${v === s.resp ? ' selected' : ''}>${v || 'Select response'}</option>`).join('');
  const apptOpts = Object.keys(APPT_TONE).map(v => `<option${v === s.appt ? ' selected' : ''}>${v}</option>`).join('');
  return `<tr class="row${last ? ' last' : ''}" data-row="${id}" tabindex="0"><td class="sp"></td>
  <td><div class="sub">${id}</div><div style="font-weight:600;font-size:14px">${esc(a[0])}</div><div class="sub" style="margin-top:1px">${esc(a[2])}</div><div class="phone">${a[1]}</div></td>
  <td><div style="font-weight:400;font-size:14px">${a[3]}</div><div style="color:#5A6478">${a[4]}</div>${rel ? `<div style="${relStyle};margin-top:2px">${rel}</div>` : ''}</td>
  <td><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><div>
    <div style="${s.ct ? 'font-weight:500;color:' + (CONTACT_TONE[s.cs] || 'inherit') : 'color:#8A93A6'}">${s.cs}</div>${s.ct ? `<div class="sub" style="margin-top:2px">${s.ct}</div>` : ''}</div>
    <button class="plus" type="button" aria-label="Log contact for ${esc(a[0])}" data-menu="${id}"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#0E6195" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M7 2v10M2 7h10"/></svg></button></div></td>
  <td><div class="dd" style="max-width:200px"><button type="button" class="ddbtn" data-dd="resp" data-id="${id}" aria-haspopup="listbox" aria-label="Patient&#39;s response for ${esc(a[0])}"><span class="face">${respFace(s.resp)}</span>${CHEV}</button></div></td>
  <td><div class="dd" style="max-width:196px"><button type="button" class="ddbtn" data-dd="appt" data-id="${id}" aria-haspopup="listbox" aria-label="Appointment status for ${esc(a[0])}"><span class="face">${apptFace(s.appt)}</span>${CHEV}</button></div></td>
  <td>${next ? `<span class="next"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#0E6195" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4"/></svg>${next}</span>` : ''}${note ? `<div class="sub nextnote" style="margin-top:6px">${note}</div>` : ''}${plain ? `<div class="plain">${plain}</div>` : ''}</td>
  <td class="sp"></td></tr>`;
}

const viewOf = () => location.hash === '#all' ? 'all' : location.hash === '#today' ? 'today' : location.hash === '#tomorrow' ? 'tomorrow' : 'needs';
let view = viewOf();
function setChrome() {
  const all = view === 'all';
  $('fu').hidden = all; $('all').hidden = !all;
  $('hd-title').textContent = all ? 'All appointments' : 'Follow-ups';
  $('hd-sub').textContent = all ? 'View and manage appointment details, communication history and outcomes.' : 'Manage appointment reminders, patient responses and pending follow-ups.';
  [['nav-fu', !all, '#0A4C78'], ['nav-all', all, '#0A4C78']].forEach(([id, on]) => {
    const a = $(id); a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    a.querySelector('svg').setAttribute('stroke', on ? '#0A4C78' : '#5A6478');
  });
  document.title = (all ? 'All appointments' : 'Needs attention') + ' \u00b7 MedStar Care';
}
function render() {
  setChrome();
  if (view === 'all') { ensureAllData(); renderAll(); return; }
  const needsCount = GROUPS.reduce((n, g) => n + g.ids.filter(id => ACTIVE(state[id].appt)).length, 0);
  const tab = (key, label, extra) => {
    const on = key === view;
    return (key === 'needs' || key === 'today' || key === 'tomorrow')
      ? `<a class="tab${on ? ' on' : ''}" role="tab" aria-selected="${on}" href="#${key === 'needs' ? 'needs-attention' : key}">${label}${extra || ''}</a>`
      : `<button class="tab off" role="tab" aria-selected="false" type="button" data-soon>${label}${extra || ''}</button>`;
  };
  document.getElementById('tabs').innerHTML =
    tab('needs', 'Needs attention', ` <span class="count">${needsCount}</span>`) +
    tab('today', "Today's appointments") +
    tab('tomorrow', "Tomorrow's appointments", batch.status === 'ready' ? ' <span class="reddot" role="img" aria-label="Reminder batch ready" title="Reminder batch ready"></span>' : '') +
    tab('upcoming', 'Upcoming appointments');

  let html = '';
  $('fu').classList.toggle('tmr', view === 'tomorrow');
  $('batch').innerHTML = view === 'tomorrow' ? batchHtml() : '';
  if (view === 'tomorrow') {
    const ids = TOMORROW_IDS.filter(id => ACTIVE(state[id].appt));
    ids.forEach((id, i) => { html += rowHtml(id, i === ids.length - 1); });
  } else if (view === 'today') {
    const ids = TODAY_IDS.filter(id => ACTIVE(state[id].appt)).sort((x, y) => mins(APPTS[x][3]) - mins(APPTS[y][3]));
    ids.forEach((id, i) => { html += rowHtml(id, i === ids.length - 1); });
  } else {
    const shown = GROUPS.map(g => ({ ...g, items: g.ids.filter(id => ACTIVE(state[id].appt)) })).filter(g => g.items.length);
    shown.forEach((g, gi) => {
      html += `<tr><td class="sp"></td><td colspan="6" class="grp"><div><span style="font-size:13px;font-weight:600;color:#083A5E">${g.title}</span><span style="font-size:12px;font-weight:600;color:#0A4C78;background:#D9E9F4;border-radius:10px;padding:1px 8px;margin-left:8px">${g.items.length}</span><span class="sub" style="margin-left:12px">${g.hint}</span></div></td><td class="sp"></td></tr>`;
      g.items.forEach((id, i) => { html += rowHtml(id, gi === shown.length - 1 && i === g.items.length - 1); });
    });
  }
  document.getElementById('body').innerHTML = html || `<tr><td class="sp"></td><td colspan="6" class="empty-state">Nothing needs follow-up here right now.</td><td class="sp"></td></tr>`;
}

let openId = null;
const $ = id => document.getElementById(id);

function change(id, k, v) {
  const s = state[id], a = APPTS[id], prev = s[k];
  s[k] = v;
  log(id, k === 'resp' ? (v ? 'Response recorded: ' + v : 'Response cleared') : 'ClinicDesk status set to ' + v);
  if (k === 'appt' && view !== 'all' && ACTIVE(prev) && !ACTIVE(v)) showUndo(id, prev, v);
}

document.addEventListener('change', e => {
  const t = e.target;
  if (!t.dataset || !t.dataset.id) return;
  change(t.dataset.id, t.dataset.k, t.value);
  refresh();
});

function refresh() { render(); if (openId) renderPanel(); }

// ---- contact menu ----
function openMenu(id, btn) {
  const m = $('menu'), r = btn.getBoundingClientRect();
  m.innerHTML = `<div class="menu-h">Log contact</div>` + CONTACT_OPTS.map(o => `<button type="button" data-log="${id}" data-v="${o}">${o}</button>`).join('');
  m.hidden = false;
  const w = 210, left = Math.min(r.right - w, innerWidth - w - 8);
  m.style.left = Math.max(8, left) + 'px';
  m.style.top = Math.min(r.bottom + 6, innerHeight - m.offsetHeight - 8) + 'px';
}
const closeMenu = () => { $('menu').hidden = true; closeDD(); };
// ---- styled dropdown menu ----
function closeDD() { const m = $('ddmenu'); if (m) m.hidden = true; document.querySelectorAll('.ddbtn[aria-expanded]').forEach(b => b.removeAttribute('aria-expanded')); }
function openDD(btn) {
  const m = $('ddmenu'), k = btn.dataset.dd, id = btn.dataset.id, cur = ddCur(id, k), r = btn.getBoundingClientRect();
  m.innerHTML = DD_OPTS[k].map(v => `<button type="button" role="option" class="ddopt${v === cur ? ' sel' : ''}" data-pick="${v}" data-id="${id}" data-k="${k}">${ddFace(k, v)}</button>`).join('');
  m.hidden = false; btn.setAttribute('aria-expanded','true');
  m.style.width = Math.max(r.width, 220) + 'px';
  m.style.left = Math.min(r.left, innerWidth - m.offsetWidth - 8) + 'px';
  const below = r.bottom + 6, h = m.offsetHeight;
  m.style.top = (below + h > innerHeight - 8 ? Math.max(8, r.top - 6 - h) : below) + 'px';
}

// ---- side panel ----
function openPanel(id) { openId = id; renderPanel(); $('panel').classList.add('open'); $('scrim').classList.add('open'); $('panel').setAttribute('aria-hidden','false'); $('pclose').focus(); }
function closePanel() { openId = null; $('panel').classList.remove('open'); $('scrim').classList.remove('open'); $('panel').setAttribute('aria-hidden','true'); }

function renderPanel() {
  const id = openId, a = APPTS[id], s = state[id], left = minsLeft(a);
  const rel = s.appt === 'Booked' ? relOf(left) : '';
  const [next, note, plain] = nextAction(id);
  const respOpts = ['', 'Awaiting response', 'Confirmed', 'Cancellation requested', 'Rescheduling requested'].map(v => `<option value="${v}"${v === s.resp ? ' selected' : ''}>${v || 'Select response'}</option>`).join('');
  const apptOpts = Object.keys(APPT_TONE).map(v => `<option${v === s.appt ? ' selected' : ''}>${v}</option>`).join('');
  const tl = s.tl.slice().reverse().map(e => `<li><span class="dot"></span><div><div style="font-weight:500">${esc(e.text)}</div><div class="sub">${esc(e.t)}${e.t ? ' · ' : ''}${esc(e.who)}</div></div></li>`).join('');
  $('pbody').innerHTML = `
  <div class="pgrid">
    <div><div class="sub">Doctor</div><div class="pv">${esc(a[2])}</div></div>
    <div><div class="sub">Time</div><div class="pv">${a[3]}, ${a[4]}</div>${rel ? `<div class="sub" style="${left <= 60 ? 'color:#B42318;font-weight:600' : ''}">${rel}</div>` : ''}</div>
    <div><div class="sub">Phone</div><div class="pv" style="color:#0E6195">${a[1]}</div></div>
    <div><div class="sub">Last contact</div><div class="pv">${s.cs}</div>${s.ct ? `<div class="sub">${s.ct}</div>` : ''}</div>
  </div>
  ${next ? `<div class="pnext"><div class="sub">Suggested next action</div><span class="next">${next}</span>${note ? `<div class="sub nextnote" style="margin-top:6px">${note}</div>` : ''}</div>` : `<div class="pnext"><div class="sub">Suggested next action</div><div class="pv">${plain || (ACTIVE(s.appt) ? 'None right now.' : 'None. This appointment is closed.')}</div></div>`}
  <div class="psec"><label class="sub" for="p-resp">Patient&#39;s response</label><select class="psel" id="p-resp" data-id="${id}" data-k="resp">${respOpts}</select>
    <label class="sub" for="p-appt" style="margin-top:12px;display:block">ClinicDesk status</label><select class="psel" id="p-appt" data-id="${id}" data-k="appt">${apptOpts}</select></div>
  <div class="psec"><div class="sub" style="margin-bottom:8px">Log contact</div><div class="chips">${CONTACT_OPTS.map(o => `<button type="button" class="chip" data-log="${id}" data-v="${o}">${o}</button>`).join('')}</div></div>
  <div class="psec"><label class="sub" for="p-note">Staff note</label><textarea id="p-note" rows="2" placeholder="e.g. Prefers calls after 5 PM">${esc(s.note)}</textarea><button type="button" class="btn" data-addnote="${id}">Add note</button></div>
  <div class="psec"><div class="sub" style="margin-bottom:10px">Activity timeline</div><ul class="tl">${tl}</ul></div>`;
  $('ptitle').textContent = a[0];
  $('psub').textContent = id;
}

function doAction(id) {
  const [next] = nextAction(id);
  if (next === 'Send WhatsApp reminder') { setContact(id, 'WhatsApp sent'); refresh(); }
  else { openPanel(id); }
}

// ---- undo toast (15 s) ----
let undoState = null;
function hideUndo() { if (undoState) { clearInterval(undoState.iv); clearTimeout(undoState.to); undoState = null; } $('undo').classList.remove('show'); }
function showUndo(id, prev, v) {
  hideUndo();
  const el = $('undo'); let left = 15;
  el.innerHTML = `<span class="umsg">${esc(APPTS[id][0])} marked ${v}. Moved to All appointments.</span><button type="button" class="ubtn" data-undo>Undo</button><span class="ucd" id="ucd" aria-hidden="true">15s</span><i class="ubar"></i>`;
  void el.offsetWidth; el.classList.add('show');
  undoState = { id, prev,
    iv: setInterval(() => { left--; const c = $('ucd'); if (c) c.textContent = left + 's'; }, 1000),
    to: setTimeout(hideUndo, 15000) };
}
function doUndo() {
  if (!undoState) return;
  const { id, prev } = undoState, s = state[id];
  s.tl.pop(); s.appt = prev; log(id, 'Status change undone. Back to ' + prev);
  hideUndo(); toast(APPTS[id][0] + ' restored to Follow-ups'); refresh();
}
// ---- WhatsApp reminder batch card ----
const WA = c => `<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="${c}"/><path d="M9.2 7.4c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.4 2.5 1 3 .8 3.5.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.4l-2-1c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5l-.9-2.4z" fill="#fff"/></svg>`;
const CLOCK = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#6A7489" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 5v3l2 1.2"/></svg>';
function batchHtml() {
  const st = batch.status, sel = selCount();
  const iconBg = st === 'ready' ? '#E3F7EA' : st === 'sent' ? '#E3F7EA' : '#F5F6FA', iconCol = st === 'skipped' ? '#A3AAB0' : '#25D366';
  const sub = st === 'ready' ? 'Reminder batch ready for tomorrow\u2019s appointments.' : 'Reminder batch for tomorrow\u2019s appointments.';
  const info = `<p class="bsched">${CLOCK}Scheduled preparation: 12:00 PM \u00b7 Wednesday, 10 December</p>`;
  const head = (tag) => `<div class="bhead"><div style="display:flex;gap:16px;align-items:flex-start;min-width:0"><div class="bicon" style="background:${iconBg}">${WA(iconCol)}</div><div style="min-width:0"><h2 class="btitle">WhatsApp reminders</h2><p class="bsub">${sub}</p>${info}</div></div>${tag || ''}</div>`;
  if (st === 'ready') return `<section class="bcard" aria-labelledby="wa-title"><div class="bhead"><div style="display:flex;gap:16px;align-items:flex-start;min-width:0"><div class="bicon" style="background:${iconBg}">${WA(iconCol)}</div><div style="min-width:0"><h2 class="btitle" id="wa-title">WhatsApp reminders</h2><p class="bsub">${sub}</p>${info}</div></div>
    <div style="flex:none;display:flex;gap:12px"><div class="bstat" style="background:#EFFAF3;border-color:#D3F0DE"><div class="bnum" style="color:#1E7A45">${sel}</div><div class="blab">Eligible patients</div><div class="bdesc">Will get a reminder message</div></div>
    <div class="bstat" style="background:#F5F6FA;border-color:#E3E7EF"><div class="bnum">${53 - sel}</div><div class="blab">Excluded patients</div><div class="bdesc" style="line-height:1.4">Prefer a call, have no WhatsApp number, or can\u2019t get automatic reminders</div></div></div></div>
    <div style="display:flex;gap:12px"><button type="button" class="bbtn bbtn-s" data-skip style="flex:1">Skip reminders today</button><button type="button" class="bbtn bbtn-p" data-review style="flex:1">Review patient list</button></div></section>`;
  if (st === 'skipped') return `<section class="bcard" style="gap:20px">${head('<span class="btag" style="background:#F4F4F4;color:#66717A"><span class="bdot" style="background:#A3AAB0"></span>Skipped today</span>')}
    <div class="binfo"><div style="display:flex;gap:12px;align-items:flex-start;min-width:0"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#5A6478" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" style="flex:none;margin-top:1px"><circle cx="9" cy="9" r="7"/><path d="M9 8v4.5M9 5.5v.1"/></svg><div><div style="font-size:14px;font-weight:600">Reminders have not been sent.</div><div style="font-size:13px;color:#5A6478;margin-top:2px">The batch is saved and available if you decide to send them later.</div></div></div><button type="button" class="bbtn bbtn-s" data-review>View and send reminders</button></div></section>`;
  return `<section class="bcard" style="gap:20px">${head('<span class="btag" style="background:#E8F7EE;color:#1E7A45"><span class="bdot" style="background:#2E9E5B"></span>Sent today</span>')}
    <div class="binfo" style="background:#EFFAF3"><div style="display:flex;gap:12px;align-items:flex-start;min-width:0"><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#1E7A45" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:1px"><circle cx="9" cy="9" r="7"/><path d="M5.8 9.2l2.3 2.3 4-4.6"/></svg><div><div style="font-size:14px;font-weight:600">Reminders sent to ${batch.sentCount} patients at ${batch.sentAt}.</div><div style="font-size:13px;color:#5A6478;margin-top:2px">Replies arrive in the branch WhatsApp inbox. Record each response here.</div></div></div></div></section>`;
}

// ---- modals: review list and skip confirmation ----
let modal = null;
function closeModal() { modal = null; const m = $('modal'); m.hidden = true; m.innerHTML = ''; }
function openModal(kind) { modal = kind; renderModal(); $('modal').hidden = false; const f = $('modal').querySelector('[data-focus]'); if (f) f.focus(); }
function renderModal() {
  const m = $('modal');
  if (modal === 'skip') {
    m.innerHTML = `<div class="mdlg" role="alertdialog" aria-modal="true" aria-labelledby="c-title" style="width:480px;padding:28px">
      <div style="width:48px;height:48px;border-radius:12px;background:#FFF6E0;display:flex;align-items:center;justify-content:center;margin-bottom:20px"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#B07A00" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3l9 16H2z"/><path d="M11 9v4.5M11 16.2v.1"/></svg></div>
      <h2 id="c-title" style="margin:0;font-size:20px;font-weight:600;letter-spacing:-0.01em">Skip today\u2019s reminders?</h2>
      <p style="margin:10px 0 0;font-size:14px;line-height:1.6;color:#5A6478">The ${selCount()} patients with appointments tomorrow won\u2019t get an automatic WhatsApp reminder. The batch will be saved, so you can still send it later today.</p>
      <div style="display:flex;gap:12px;margin-top:28px"><button type="button" class="bbtn bbtn-s" data-closemodal data-focus style="flex:1">Cancel</button><button type="button" class="bbtn bbtn-p" data-skipconfirm style="flex:1">Skip reminders</button></div></div>`;
    return;
  }
  const keep = m.querySelector('.scrollbox'), top = keep ? keep.scrollTop : 0;
  const rows = TOMORROW_IDS.map(id => {
    const a = APPTS[id], reason = reasonOf(id), on = inBatch(id);
    const note = !on ? (reason || 'Removed by you') : (reason ? 'Added by you' : 'Reminder will be sent');
    const pref = PREF[id] === 'No WhatsApp' ? 'No preference' : PREF[id];
    return `<label class="mrow" style="background:${on ? '#fff' : '#F8F9FC'}"><span><input type="checkbox" class="chk" data-pid="${id}" ${on ? 'checked' : ''} aria-label="Send reminder to ${esc(a[0])}"></span>
      <span style="min-width:0"><span style="display:block;font-size:12px;color:#5A6478">${id}</span><span style="display:block;font-size:14px;font-weight:600">${esc(a[0])}</span></span>
      <span style="font-weight:500">${a[3]}</span><span style="color:#0E6195;font-weight:500">${a[1]}</span>
      <span style="${PREF[id] === 'Call' ? 'font-weight:600' : 'color:#5A6478'}">${pref}</span>
      <span style="display:inline-flex;align-items:center;gap:8px;${on ? 'color:#5A6478' : 'font-weight:600'}"><span style="flex:none;width:7px;height:7px;border-radius:4px;background:${on ? '#2E9E5B' : '#A3AAB0'}"></span>${note}</span></label>`;
  }).join('');
  const sel = selCount(), all = TOMORROW_IDS.every(inBatch);
  m.innerHTML = `<div class="mdlg" role="dialog" aria-modal="true" aria-labelledby="m-title" style="width:min(980px,calc(100% - 48px))">
    <div style="padding:28px 32px 20px;display:flex;justify-content:space-between;align-items:flex-start;gap:16px"><div style="display:flex;gap:16px;align-items:flex-start">
      <div style="flex:none;width:44px;height:44px;border-radius:12px;background:#E5F0F8;display:flex;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#0E6195" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 18l1.2-3.6A7.5 7.5 0 1 1 8 17.2L4 18z"/><path d="M8.5 8.5c.3 1.6 1.4 2.8 3 3.2"/></svg></div>
      <div><h2 id="m-title" style="margin:0;font-size:22px;font-weight:600;letter-spacing:-0.01em">Patients selected for automatic reminders</h2><p style="margin:8px 0 0;font-size:14px;line-height:1.55;color:#6A7489;max-width:640px">Patients with appointments tomorrow will get a WhatsApp reminder. Patients who prefer a call, or who have asked to cancel or reschedule, are left out. Review the list and choose who gets a reminder.</p></div></div>
      <button type="button" class="mx" data-closemodal aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#3F4A5E" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12"/></svg></button></div>
    <div style="padding:0 32px 20px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px"><span class="mpill"><strong>48</strong> eligible</span><span class="mpill"><strong>5</strong> excluded</span><span style="margin-left:auto;font-weight:600;color:#0A4C78">${sel} of 53 selected</span></div>
    <div style="margin:0 32px;border:1px solid #E3E7EF;border-radius:16px;overflow:hidden"><div class="mrow mhead"><span><input type="checkbox" class="chk" data-pall aria-label="Select all patients" ${all ? 'checked' : ''}></span><span>Patient</span><span>Time</span><span>Mobile</span><span>Contact preference</span><span>Note</span></div>
      <div class="scrollbox">${rows}</div></div>
    <div style="padding:20px 32px 24px;display:flex;justify-content:flex-end;align-items:center;gap:12px"><button type="button" class="bbtn bbtn-s" data-closemodal>Cancel</button><button type="button" class="bbtn bbtn-p" data-sendbatch data-focus>Send reminders to ${sel} patients</button></div></div>`;
  const nb = m.querySelector('.scrollbox'); if (nb) nb.scrollTop = top;
}
function sendBatch() {
  let n = 0;
  TOMORROW_IDS.forEach(id => { if (inBatch(id) && !state[id].ct) { const s = state[id]; s.cs = 'WhatsApp sent'; s.ct = stamp(); log(id, 'WhatsApp sent', 'System'); n++; } });
  batch.status = 'sent'; batch.sentCount = selCount(); batch.sentAt = fmtClock(getNow());
  closeModal(); toast('Reminders sent to ' + batch.sentCount + ' patients'); refresh();
}
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset && t.dataset.pid) { batch.picks[t.dataset.pid] = t.checked; renderModal(); const c = $('modal').querySelector(`[data-pid="${t.dataset.pid}"]`); if (c) c.focus(); }
  else if (t.dataset && 'pall' in t.dataset) { TOMORROW_IDS.forEach(id => { batch.picks[id] = t.checked; }); renderModal(); }
});

let tt;
function toast(msg) { const el = $('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2600); }

document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-undo]')) { doUndo(); return; }
  if (t.closest('[data-review]')) { openModal('review'); return; }
  if (t.closest('[data-skip]')) { openModal('skip'); return; }
  if (t.closest('[data-skipconfirm]')) { batch.status = 'skipped'; closeModal(); toast('Today\u2019s reminders skipped. The batch is saved.'); refresh(); return; }
  if (t.closest('[data-sendbatch]')) { sendBatch(); return; }
  if (t.closest('[data-closemodal]') || t.id === 'modal') { closeModal(); return; }
  const pk = t.closest('[data-pick]');
  if (pk && (pk.dataset.id === '_f' || pk.dataset.k === 'pref')) { closeDD(); allPick(pk.dataset.id, pk.dataset.k, pk.dataset.pick); return; }
  if (pk) { closeDD(); if (state[pk.dataset.id][pk.dataset.k] !== pk.dataset.pick) { change(pk.dataset.id, pk.dataset.k, pk.dataset.pick); refresh(); } return; }
  const db = t.closest('[data-dd]');
  if (db) { const was = db.hasAttribute('aria-expanded'); closeMenu(); if (!was) openDD(db); return; }
  if (!t.closest('#ddmenu')) closeDD();
  const lg = t.closest('[data-log]');
  if (lg) { setContact(lg.dataset.log, lg.dataset.v); closeMenu(); refresh(); return; }
  const mb = t.closest('[data-menu]');
  if (mb) { e.stopPropagation(); const wasOpen = !$('menu').hidden; closeMenu(); if (!wasOpen) openMenu(mb.dataset.menu, mb); return; }
  if (!t.closest('#menu')) closeMenu();
  const ac = t.closest('[data-act]');
  if (ac) { doAction(ac.dataset.act); return; }
  const an = t.closest('[data-addnote]');
  if (an) { const v = $('p-note').value.trim(); if (v) { log(an.dataset.addnote, 'Note: ' + v); state[an.dataset.addnote].note = ''; toast('Note added'); refresh(); } return; }
  if (t.closest('#pclose') || t.id === 'scrim') { closePanel(); return; }
  const s = t.closest('[data-soon]');
  if (s) { e.preventDefault(); toast('Not part of this prototype yet.'); return; }
  const row = t.closest('tr[data-row]');
  if (row && !t.closest('select,button,a,.dd')) openPanel(row.dataset.row);
});
document.addEventListener('input', e => { if (e.target.id === 'p-note' && openId) state[openId].note = e.target.value; });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (popKind) closePop(); else if (modal) closeModal(); else if (!$('ddmenu').hidden) closeDD(); else if (!$('menu').hidden) closeMenu(); else if (openId) closePanel(); }
  if (e.key === 'Enter' && e.target.matches('tr[data-row]')) openPanel(e.target.dataset.row);
});
setInterval(refresh, 60000);
render();
window.addEventListener('hashchange', () => { view = viewOf(); closePanel(); closeMenu(); closeModal(); closePop(); hideUndo(); render(); const sc = document.querySelector('.scroll'); if (sc) sc.scrollTop = 0; });
