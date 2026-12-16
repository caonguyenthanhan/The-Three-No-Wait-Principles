const screen = document.querySelector('#screen');
const clock = document.querySelector('#clock');
const status = document.querySelector('#status');
const palette = ['#a7332d','#ae5524','#816515','#7752a4','#24588f','#28704a'];
const roles = {
  cam: ['Câm','Chọn hai ô cần đổi để gửi dấu cho Điếc.'],
  diec: ['Điếc','Xem dấu Câm gửi, chọn hai ô rồi bấm Đọc lệnh.'],
  mu: ['Mù','Nghe hoặc đọc khẩu lệnh rồi chọn hai ô để đổi thẻ.']
};
const getToken = () => sessionStorage.getItem('tbh-token') || crypto.randomUUID();
let token = getToken();
let view, selected = [], rendered, queued = false, busy = false, lastCue = 0;
const button = (title, css = '') => {
  const node = document.createElement('button');
  node.className = css;
  node.textContent = title;
  return node;
};
const paragraph = text => Object.assign(document.createElement('p'),{textContent:text});
function heading(text) {
  const item = document.createElement('h2');
  item.textContent = text;
  return item;
}
async function request(action, extra = {}) {
  if (busy) return;
  busy = true;
  try {
    const response = await fetch('/api/match',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({token,action,version:view?.version,...extra})
    });
    if (response.status === 404 && action === 'poll') {
      queued = false;
      view = null;
      rendered = null;
      sessionStorage.removeItem('tbh-token');
      render();
      return;
    }
    if (!response.ok) {
      status.textContent = [409,422].includes(response.status) ? 'Lượt vừa thay đổi. Hãy chọn lại nếu cần.' : 'Chưa kết nối được máy chủ. Thử lại sau.';
      return;
    }
    if (action === 'join') sessionStorage.setItem('tbh-token',token);
    if (action === 'leave') sessionStorage.removeItem('tbh-token');
    const incoming = await response.json();
    if (incoming.swaps !== view?.swaps) selected = [];
    view = incoming;
    queued = action !== 'leave';
    status.textContent = '';
    if (view.cue && view.cue.id !== lastCue) {
      lastCue = view.cue.id;
      if ('speechSynthesis' in window && Date.now() - view.cue.time < 4000) {
        speechSynthesis.cancel();
        const spoken = new SpeechSynthesisUtterance(view.cue.text);
        spoken.lang = 'vi-VN';
        speechSynthesis.speak(spoken);
      }
    }
    render();
  } catch { status.textContent = 'Mất kết nối. Đang chờ máy chủ.'; }
  finally { busy = false; }
}
function render() {
  const signature = JSON.stringify([queued,view,selected]);
  if (signature === rendered) return;
  rendered = signature;
  screen.replaceChildren();
  document.querySelector('main').classList.toggle('mono',view?.ready && view.role === 'mu');
  if (!queued) {
    const join = button('Tìm trận','primary');
    join.onclick = () => {
      token = crypto.randomUUID();
      selected = [];
      lastCue = 0;
      request('join');
    };
    screen.append(heading('Xếp sáu thẻ cùng hai người chơi'),paragraph('Ba vai ngẫu nhiên. Một hàng thẻ. Cả đội có 3 phút.'),join);
    return;
  }
  if (!view?.ready) {
    const leave = button('Rời hàng chờ');
    leave.onclick = () => request('leave');
    screen.append(heading(`Đang ghép trận · ${view?.count || 0}/3`),leave);
    return;
  }
  if (view.won || view.expired) {
    const again = button('Tìm trận mới','primary');
    again.onclick = () => { queued = false; view = null; sessionStorage.removeItem('tbh-token'); render(); };
    screen.append(heading(view.won ? 'Cả đội đã xếp đúng' : 'Hết giờ'),paragraph(`Đã đổi ${view.swaps} lần.`),again);
    return;
  }
  screen.append(heading(roles[view.role][0]),paragraph(roles[view.role][1]));
  if (view.target) screen.append(paragraph(view.target.join(' · ')));
  const tiles = Object.assign(document.createElement('div'),{className:'tiles'});
  view.board.forEach((color,index) => {
    const tile = button(String(index+1),'tile');
    tile.setAttribute('aria-label',`Ô ${index+1}`);
    if (color !== null) tile.style.setProperty('--tile',palette[color]);
    if (selected.includes(index) || view.mark?.includes(index)) tile.classList.add('chosen');
    tile.setAttribute('aria-pressed', String(selected.includes(index)));
    tile.onclick = () => {
      selected = selected.includes(index) ? selected.filter(i => i !== index) : [...selected.slice(-1),index];
      render();
    };
    tiles.append(tile);
  });
  screen.append(tiles);
  const [title,action] = { cam:['Gửi dấu','mark'],diec:['Đọc lệnh','say'],mu:['Đổi thẻ','swap'] }[view.role];
  const submit = button(title,'primary');
  const pair = selected.length === 2 ? selected : (view.role === 'diec' ? view.mark : []);
  submit.disabled = pair.length !== 2;
  submit.onclick = () => {
    const [a,b] = pair;
    selected = [];
    render();
    request(action,{a,b});
  };
  screen.append(submit);
  if (view.cue) screen.append(paragraph(view.cue.text));
}
if (sessionStorage.getItem('tbh-token')) request('poll');
render();
setInterval(() => {
  if (queued && !view?.won && !view?.expired) request('poll');
},900);
setInterval(() => {
  const left = Math.ceil(Math.max(0,(view?.end || 0) - Date.now()) / 1000);
  clock.textContent = view?.ready ? `${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}` : '';
},250);
