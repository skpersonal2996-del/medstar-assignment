// ---- All appointments screen ----
const ISO_TODAY = '2025-12-09';
const ALL_DOCS = ['Dr. Anand Joshi', 'Dr. Sneha Patil', 'Dr. Kavita Rane', 'Dr. Rahul Mehta'];
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const F = { q:'', from:'', to:'', mode:'single', pick:'start', status:'', resp:'', docs:[], dpY:2025, dpM:11, page:1 };
const DATE = {}, PREFALL = {};
let allReady = false;

function allSeed() {
  const docNames = ALL_DOCS;
  const data = [
    // Same 10 appointments as Follow-ups > Needs attention (pinned to the top, in that order)
    ['APT-24817','Prakash Gokhale','98500 32917','Dr. Anand Joshi','2025-12-09','10:45 AM','Call attempted','Today, 9:40 AM','Awaiting response','Booked','Call',1],
    ['APT-24803','Sunita Pawar','97300 54482','Dr. Sneha Patil','2025-12-09','11:15 AM','WhatsApp sent','Yesterday, 3:04 PM','Awaiting response','Booked','WhatsApp',2],
    ['APT-24862','Aarav Bhosale','98811 90346','Dr. Kavita Rane','2025-12-09','12:00 PM','Not contacted','','Not contacted','Booked','No preference',3],
    ['APT-24809','Kiran Jadhav','99752 40683','Dr. Rahul Mehta','2025-12-09','12:15 PM','WhatsApp sent','Yesterday, 3:05 PM','Awaiting response','Booked','WhatsApp',4],
    ['APT-24790','Meera Kulkarni','98220 41736','Dr. Anand Joshi','2025-12-09','11:00 AM','WhatsApp sent','Yesterday, 3:04 PM','Cancellation requested','Booked','WhatsApp',5],
    ['APT-24755','Rohit Deshpande','97640 18825','Dr. Sneha Patil','2025-12-09','12:30 PM','Call attempted','Yesterday, 5:12 PM','Rescheduling requested','Booked','Call',6],
    ['APT-24831','Farida Shaikh','98905 66210','Dr. Anand Joshi','2025-12-10','10:00 AM','WhatsApp sent','Yesterday, 3:06 PM','Cancellation requested','Booked','WhatsApp',7],
    ['APT-24846','Vikram Iyer','99230 07514','Dr. Rahul Mehta','2025-12-10','5:30 PM','Call attempted','Yesterday, 6:05 PM','Rescheduling requested','Booked','Call',8],
    ['APT-24712','Sanjay More','98602 71093','Dr. Kavita Rane','2025-12-08','6:30 PM','WhatsApp sent','7 Dec, 3:05 PM','Confirmed','Completed','No preference'],
    ['APT-24768','Neha Chavan','96370 22158','Dr. Rahul Mehta','2025-12-08','4:00 PM','WhatsApp sent','7 Dec, 3:02 PM','Confirmed','No-show','WhatsApp'],
    ['APT-24705','Kunal Vaidya','98901 27734','Dr. Anand Joshi','2025-12-08','5:15 PM','Call attempted','7 Dec, 6:20 PM','Confirmed','Completed','Call'],
    ['APT-24718','Asha Gokhale','97641 83302','Dr. Sneha Patil','2025-12-08','12:00 PM','WhatsApp sent','7 Dec, 3:01 PM','Confirmed','Completed','WhatsApp'],
    ['APT-24722','Prasad Mulay','99229 41065','Dr. Kavita Rane','2025-12-08','11:00 AM','WhatsApp sent','7 Dec, 3:03 PM','Confirmed','No-show','No preference'],
    ['APT-24902','Anita Kale','98230 11476','Dr. Sneha Patil','2025-12-11','10:30 AM','Not contacted','','Not contacted','Booked','No preference'],
    ['APT-24897','Dinesh Waghmare','97650 31208','Dr. Rahul Mehta','2025-12-10','5:00 PM','Not contacted','','Not contacted','Booked','Call'],
    ['APT-24881','Pooja Nair','98904 77125','Dr. Anand Joshi','2025-12-10','11:00 AM','WhatsApp sent','Today, 9:20 AM','Confirmed','Booked','WhatsApp'],
    ['APT-24774','Lata Mhatre','97300 80413','Dr. Sneha Patil','2025-12-09','9:30 AM','WhatsApp sent','8 Dec, 2:50 PM','Confirmed','Arrived','WhatsApp'],
    // Today's appointments that already have a clear status
    ['APT-24751','Mohan Kelkar','98221 30458','Dr. Anand Joshi','2025-12-09','9:00 AM','WhatsApp sent','8 Dec, 3:00 PM','Confirmed','Completed','WhatsApp'],
    ['APT-24758','Shalini Rao','97663 21904','Dr. Kavita Rane','2025-12-09','9:15 AM','Call attempted','8 Dec, 5:40 PM','Awaiting response','No-show','Call'],
    ['APT-24763','Ajay Phadke','99601 48273','Dr. Rahul Mehta','2025-12-09','9:45 AM','WhatsApp sent','8 Dec, 3:02 PM','Confirmed','Completed','No preference'],
    ['APT-24779','Nandini Joshi','98507 66120','Dr. Sneha Patil','2025-12-09','10:00 AM','Call attempted','8 Dec, 6:10 PM','Confirmed','Arrived','Call'],
    ['APT-24782','Faisal Khan','97022 51837','Dr. Anand Joshi','2025-12-09','10:00 AM','WhatsApp sent','8 Dec, 3:05 PM','Cancellation requested','Cancelled','WhatsApp'],
    ['APT-24795','Geeta Sathe','98818 04492','Dr. Kavita Rane','2025-12-09','2:00 PM','Call attempted','Today, 8:50 AM','Rescheduling requested','Rescheduled','Call'],
    ['APT-24798','Ravi Bhagat','96044 72315','Dr. Rahul Mehta','2025-12-09','4:30 PM','WhatsApp sent','8 Dec, 3:08 PM','Confirmed','Booked','WhatsApp'],
    ['APT-24801','Meghna Iyer','98330 59146','Dr. Sneha Patil','2025-12-09','5:00 PM','Call attempted','Today, 9:05 AM','Confirmed','Booked','Call'],
    ['APT-24731','Imran Qureshi','99221 56674','Dr. Anand Joshi','2025-12-08','10:15 AM','Call attempted','7 Dec, 11:10 AM','Confirmed','Completed','Call'],
    ['APT-24699','Rekha Bapat','98336 20987','Dr. Sneha Patil','2025-12-05','3:30 PM','WhatsApp sent','4 Dec, 3:00 PM','Rescheduling requested','Rescheduled','WhatsApp'],
    ['APT-24655','Suresh Naik','97730 45521','Dr. Kavita Rane','2025-12-04','1:00 PM','Call attempted','3 Dec, 5:20 PM','Awaiting response','No-show','No preference'],
    ['APT-24612','Tanvi Desai','98190 63340','Dr. Rahul Mehta','2025-12-03','11:45 AM','WhatsApp sent','2 Dec, 2:40 PM','Cancellation requested','Cancelled','WhatsApp']
  ].map((a) => ({ id:a[0], name:a[1], phone:a[2], doctor:a[3], date:a[4], time:a[5], cs:a[6], csTime:a[7], resp:a[8], status:a[9], pref:a[10], attn:a[11] || 0 }));
  const firsts = ['Rahul','Swati','Nikhil','Kavya','Amit','Shreya','Vivek','Ritu','Omkar','Anjali','Harsh','Sneha','Yash','Prachi','Manoj','Divya','Siddharth','Pallavi','Gaurav','Isha','Tushar'];
  const lasts = ['Joshi','Kulkarni','Patil','Deshmukh','Shinde','Gaikwad','Pawar','Sawant','Kadam','Bhide','Apte','Mane','Karve','Thorat'];
  const times = ['9:00 AM','9:30 AM','10:00 AM','11:30 AM','12:30 PM','2:00 PM','3:15 PM','4:30 PM','5:45 PM','6:15 PM'];
  for (let i = 0; i < 42; i++) {
    const day = 12 - (i % 12);
    const iso = '2025-12-' + (day < 10 ? '0' + day : day);
    const future = day >= 10, past = day < 9;
    const tm = times[(i * 3) % times.length];
    const started = /AM$/.test(tm) && (parseInt(tm, 10) % 12) * 60 + parseInt(tm.split(':')[1], 10) < 615;
    // Past appointments always carry an outcome; today's only once they have started
    const st = future ? 'Booked' : past ? ['Completed','Completed','No-show','Completed','Cancelled','Rescheduled','Completed','Arrived'][i % 8] : started ? ['Completed','Arrived','Completed','No-show'][i % 4] : 'Booked';
    const contacted = !(future && i % 3 === 0);
    const rsp = !contacted ? 'Not contacted' : st === 'Cancelled' ? 'Cancellation requested' : st === 'Rescheduled' ? 'Rescheduling requested' : (future && i % 4 === 1) ? 'Awaiting response' : 'Confirmed';
    data.push({ pref: ['No preference','Call','WhatsApp'][i % 3], attn: 0, id: 'APT-' + (24600 + i * 7), name: firsts[i % firsts.length] + ' ' + lasts[(i * 5) % lasts.length], phone: '9' + (8100000000 + i * 1234567).toString().slice(1, 5) + ' ' + (10000 + i * 389).toString().slice(0, 5), doctor: docNames[i % 4], date: iso, time: times[(i * 3) % times.length], cs: contacted ? (i % 2 ? 'WhatsApp sent' : 'Call attempted') : 'Not contacted', csTime: contacted ? (day - 1) + ' Dec, ' + times[(i + 4) % times.length] : '', resp: rsp, status: st });
  }
  // A past appointment always has an outcome: none stays Booked
  data.forEach((r, k) => { if (r.date < '2025-12-09' && (r.status === 'Booked' || r.status === 'Arrived')) r.status = k % 4 === 0 ? 'No-show' : 'Completed'; });
  
  return data;
}
function ensureAllData() {
  if (allReady) return; allReady = true;
  const seen = {};
  allSeed().forEach(r => {
    if (APPTS[r.id] || seen[r.id]) { if (APPTS[r.id]) { DATE[r.id] = r.date; PREFALL[r.id] = r.pref; } return; }
    seen[r.id] = 1;
    const day = r.date === ISO_TODAY ? 'Today' : r.date === '2025-12-10' ? 'Tomorrow' : 'Other';
    APPTS[r.id] = [r.name, r.phone, r.doctor, r.time, day, r.cs, r.csTime, r.resp === 'Not contacted' ? '' : r.resp, r.status];
    DATE[r.id] = r.date; PREFALL[r.id] = r.pref;
    const a = APPTS[r.id], tl = [{ t:'Booked', text:'Booked in ClinicDesk', who:'ClinicDesk' }];
    if (a[6]) tl.push({ t:a[6], text:a[5], who:/^WhatsApp/.test(a[5]) ? 'System' : 'SK' });
    if (a[7] && a[7] !== 'Awaiting response') tl.push({ t:a[6] || '', text:'Response recorded: ' + a[7], who:'SK' });
    state[r.id] = { resp:a[7], appt:a[8], cs:a[5], ct:a[6], tl, note:'' };
  });
}
const dateOf = id => DATE[id] || (APPTS[id][4] === 'Tomorrow' ? '2025-12-10' : APPTS[id][4] === 'Yesterday' ? '2025-12-08' : ISO_TODAY);
const prefOf = id => PREF[id] !== undefined ? (PREF[id] === 'No WhatsApp' ? '' : PREF[id]) : (PREFALL[id] && PREFALL[id] !== 'No preference' ? PREFALL[id] : '');
function setPref(id, v) { if (PREF[id] !== undefined) PREF[id] = v || 'No WhatsApp'; else PREFALL[id] = v || 'No preference'; }
const dayLabel = iso => { const d = new Date(iso + 'T00:00:00'), diff = Math.round((d - new Date(ISO_TODAY + 'T00:00:00')) / 86400000); return diff === 0 ? 'Today' : diff === 1 ? 'Tomorrow' : diff === -1 ? 'Yesterday' : DOW[d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()]; };
const fmtD = iso => { const d = new Date(iso + 'T00:00:00'); return d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); };
const fmtS = iso => { const d = new Date(iso + 'T00:00:00'); return d.getDate() + ' ' + MON[d.getMonth()]; };
const prefFace = v => `<span class="tt" style="${v ? 'font-weight:400;color:#3F4A5E' : 'color:#8A93A6'}">${v || 'No preference'}</span>`;

function allFiltered() {
  const q = F.q.trim().toLowerCase(), qd = q.replace(/\D/g, '');
  return Object.keys(APPTS).filter(id => {
    const a = APPTS[id], s = state[id];
    if (q && !(a[0].toLowerCase().includes(q) || id.toLowerCase().includes(q) || (qd && a[1].replace(/\D/g, '').includes(qd)))) return false;
    const d = dateOf(id);
    if (F.from && d < F.from) return false;
    if (F.to && d > F.to) return false;
    if (F.status && s.appt !== F.status) return false;
    if (F.resp && (F.resp === 'Not contacted' ? s.resp !== '' : s.resp !== F.resp)) return false;
    if (F.docs.length && !F.docs.includes(a[2])) return false;
    return true;
  }).sort((x, y) => { const dx = dateOf(x), dy = dateOf(y); return dx === dy ? mins(APPTS[y][3]) - mins(APPTS[x][3]) : (dx < dy ? 1 : -1); });
}

function allRowHtml(id, last) {
  const a = APPTS[id], s = state[id], d = dateOf(id), left = d === ISO_TODAY ? mins(a[3]) - getNow() : -1;
  const rel = s.appt === 'Booked' && left > 0 ? relOf(left) : '';
  return `<tr class="row${last ? ' last' : ''}" data-row="${id}" tabindex="0"><td class="sp"></td>
  <td><div class="sub">${id}</div><div style="font-weight:600;font-size:14px">${esc(a[0])}</div><div class="sub" style="margin-top:1px">${esc(a[2])}</div><div class="phone">${a[1]}</div></td>
  <td><div style="font-weight:400;font-size:14px">${a[3]}</div><div style="color:#5A6478">${dayLabel(d)}</div>${rel ? `<div style="${left <= 60 ? 'color:#B42318;font-weight:600' : 'color:#5A6478'};margin-top:2px">${rel}</div>` : ''}</td>
  <td><div class="dd" style="max-width:160px"><button type="button" class="ddbtn" data-dd="pref" data-id="${id}" aria-haspopup="listbox" aria-label="Contact preference for ${esc(a[0])}"><span class="face">${prefFace(prefOf(id))}</span>${CHEV}</button></div></td>
  <td><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><div style="min-width:0"><div style="${s.ct ? 'font-weight:500;color:' + (CONTACT_TONE[s.cs] || 'inherit') : 'color:#8A93A6'}">${s.cs}</div>${s.ct ? `<div class="sub" style="margin-top:2px">${s.ct}</div>` : ''}</div>
    <button class="plus" type="button" aria-label="Log contact for ${esc(a[0])}" data-menu="${id}"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#0E6195" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M7 2v10M2 7h10"/></svg></button></div></td>
  <td><div class="dd" style="max-width:200px"><button type="button" class="ddbtn" data-dd="resp" data-id="${id}" aria-haspopup="listbox" aria-label="Patient&#39;s response for ${esc(a[0])}"><span class="face">${respFace(s.resp)}</span>${CHEV}</button></div></td>
  <td><div class="dd" style="max-width:196px"><button type="button" class="ddbtn" data-dd="appt" data-id="${id}" aria-haspopup="listbox" aria-label="Appointment status for ${esc(a[0])}"><span class="face">${apptFace(s.appt)}</span>${CHEV}</button></div></td>
  <td class="sp"></td></tr>`;
}

function renderAll() {
  const list = allFiltered(), per = 20, pages = Math.max(1, Math.ceil(list.length / per));
  F.page = Math.min(F.page, pages);
  const start = (F.page - 1) * per, slice = list.slice(start, start + per);
  const hasF = !!(F.q || F.from || F.to || F.status || F.resp || F.docs.length);
  const dateLabel = !F.from ? 'Date' : (F.mode === 'single' || (F.to && F.to === F.from)) ? fmtD(F.from) : fmtS(F.from) + ' \u2013 ' + (F.to ? fmtS(F.to) : '\u2026');
  const fb = (k, face, w) => `<div style="flex:0 0 ${w}px"><span class="lbl">${k[1]}</span><div class="dd"><button type="button" class="ddbtn tall" data-dd="${k[0]}" data-id="_f" aria-haspopup="listbox"><span class="face">${face}</span>${CHEV}</button></div></div>`;
  const docLabel = F.docs.length === 0 ? '<span class="tt" style="color:#8A93A6">Select</span>' : `<span class="tt">${F.docs.length === 1 ? F.docs[0] : F.docs.length + ' doctors'}</span>`;
  $('fctl').innerHTML = `<button type="button" class="ddbtn tall datebtn" data-pop="date" aria-label="Filter by date" style="width:auto;flex:none"><svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="#3F4A5E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="3.5" width="13" height="12" rx="2"/><path d="M2.5 7.5h13M6 2v3M12 2v3"/></svg><span style="margin-left:8px;white-space:nowrap;${F.from ? 'color:#0A4C78;font-weight:600' : ''}">${dateLabel}</span></button>
    ${fb(['fstatus','Appointment status'], F.status ? apptFace(F.status) : '<span class="tt" style="color:#8A93A6">Select</span>', 172)}
    ${fb(['fresp','Patient\u2019s response'], F.resp ? (F.resp === 'Not contacted' ? '<span class="tt">Not contacted</span>' : respFace(F.resp)) : '<span class="tt" style="color:#8A93A6">Select</span>', 196)}
    <div style="flex:0 0 180px"><span class="lbl">Doctor</span><div class="dd"><button type="button" class="ddbtn tall" data-pop="docs" aria-haspopup="dialog"><span class="face">${docLabel}</span>${CHEV}</button></div></div>
    ${hasF ? '<button type="button" class="clearf" data-clearf>Clear filters</button>' : ''}`;
  $('abody').innerHTML = slice.map((id, i) => allRowHtml(id, i === slice.length - 1)).join('');
  $('aempty').hidden = list.length > 0;
  $('apage').textContent = 'Page ' + F.page;
  $('aprev').disabled = F.page === 1; $('anext').disabled = F.page === pages;
  if (popKind) renderPop();
}

// ---- date and doctor popovers ----
let popKind = null, popAnchor = null;
function closePop() { popKind = null; popAnchor = null; $('pop').hidden = true; }
function openPop(kind, btn) { popKind = kind; popAnchor = btn; renderPop(); const p = $('pop'), r = btn.getBoundingClientRect(); p.hidden = false; p.style.width = (kind === 'date' ? 300 : 220) + 'px'; p.style.left = Math.max(8, Math.min(r.right - p.offsetWidth, innerWidth - p.offsetWidth - 8)) + 'px'; p.style.top = (r.bottom + 6) + 'px'; }
function renderPop() {
  const p = $('pop');
  if (popKind === 'docs') { p.innerHTML = ALL_DOCS.map(n => `<label class="plabel"><input type="checkbox" class="chk" data-doc="${n}" ${F.docs.includes(n) ? 'checked' : ''}> ${n}</label>`).join(''); return; }
  const yr = F.dpY, mo = F.dpM, lead = new Date(yr, mo, 1).getDay(), dim = new Date(yr, mo + 1, 0).getDate(), pad = n => (n < 10 ? '0' : '') + n;
  let cells = '<span></span>'.repeat(lead);
  for (let d = 1; d <= dim; d++) {
    const iso = yr + '-' + pad(mo + 1) + '-' + pad(d), end = iso === F.from || iso === F.to, mid = F.mode === 'range' && F.from && F.to && iso > F.from && iso < F.to;
    cells += `<button type="button" class="cal${end ? ' end' : mid ? ' mid' : ''}" data-day="${iso}">${d}</button>`;
  }
  p.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><button type="button" class="calnav" data-mnav="-1" aria-label="Previous month">\u2039</button><span style="font-size:14px;font-weight:600">${MON[mo]} ${yr}</span><button type="button" class="calnav" data-mnav="1" aria-label="Next month">\u203a</button></div>
    <div class="calgrid" style="font-size:11px;font-weight:500;color:#6A7489;margin-bottom:4px;text-align:center">${DOW.map(d => `<span>${d.slice(0, 2)}</span>`).join('')}</div><div class="calgrid">${cells}</div>
    <div style="border-top:1px solid #E3E7EF;margin-top:12px;padding-top:12px;display:flex;flex-direction:column;gap:6px">${F.mode === 'range' ? `<div style="font-size:12px;color:#5A6478">${F.pick === 'end' ? 'Now choose the end date.' : 'Choose the start date, then the end date.'}</div>` : ''}<button type="button" class="linkbtn" data-dmode>${F.mode === 'range' ? 'Select a single date' : 'Select date range'}</button></div>`;
}
function pickDay(iso) {
  if (F.mode === 'single') { F.from = F.to = iso; }
  else if (F.pick === 'end' && F.from) { if (iso < F.from) { F.from = iso; F.to = ''; } else { F.to = iso; F.pick = 'start'; } }
  else { F.from = iso; F.to = ''; F.pick = 'end'; }
  F.page = 1; renderAll();
}
function allPick(id, k, v) {
  if (id === '_f') { F[k === 'fstatus' ? 'status' : 'resp'] = v; F.page = 1; }
  else if (k === 'pref') setPref(id, v);
  renderAll();
}
function clearFilters() { Object.assign(F, { q:'', from:'', to:'', status:'', resp:'', docs:[], pick:'start', page:1 }); $('q').value = ''; closePop(); renderAll(); }
document.addEventListener('input', e => { if (e.target.id === 'q') { F.q = e.target.value; F.page = 1; renderAll(); } });
document.addEventListener('change', e => { const t = e.target; if (t.dataset && t.dataset.doc) { F.docs = t.checked ? [...F.docs, t.dataset.doc] : F.docs.filter(x => x !== t.dataset.doc); F.page = 1; renderAll(); } });
document.addEventListener('click', e => {
  const t = e.target;
  const pb = t.closest('[data-pop]');
  if (pb) { const same = popKind === pb.dataset.pop; closePop(); if (!same) openPop(pb.dataset.pop, pb); return; }
  if (t.closest('[data-day]')) { pickDay(t.closest('[data-day]').dataset.day); return; }
  const mn = t.closest('[data-mnav]');
  if (mn) { let m = F.dpM + +mn.dataset.mnav, y = F.dpY; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } F.dpM = m; F.dpY = y; renderPop(); return; }
  if (t.closest('[data-dmode]')) { F.mode = F.mode === 'range' ? 'single' : 'range'; F.from = F.to = ''; F.pick = 'start'; F.page = 1; renderAll(); return; }
  if (t.closest('[data-clearf]')) { clearFilters(); return; }
  if (t.closest('#aprev')) { if (F.page > 1) { F.page--; renderAll(); $('ascroll').scrollTop = 0; } return; }
  if (t.closest('#anext')) { F.page++; renderAll(); $('ascroll').scrollTop = 0; return; }
  if (popKind && !t.closest('#pop')) closePop();
}, true);
