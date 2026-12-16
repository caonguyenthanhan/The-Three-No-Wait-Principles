import { randomInt, randomUUID } from 'node:crypto';

const colors = ['Đỏ','Cam','Vàng','Tím','Lam','Lục'];
const shuffle = items => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
};
const canonical = [0,1,2,3,4,5];
const sorted = board => board.every((color,index) => color === index);
const makeRoom = () => {
  let board;
  do { board = shuffle(canonical); } while (sorted(board));
  return {
    players: shuffle(['cam','diec','mu']).map(role => ({ role, token: null })),
    board, won: false, swaps: 0, version: 0, cueId: 0, mark: [], cue: null
  };
};
const isIndex = value => Number.isInteger(value) && value >= 0 && value < 6;

function update(room, role, action, { a, b }) {
  if (!isIndex(a) || !isIndex(b) || a === b) return false;
  if (action === 'mark' && role === 'cam') {
    room.mark = [a,b];
  } else if (action === 'say' && role === 'diec') {
    if (room.cue && Date.now() - room.cue.time < 900) return false;
    room.cue = { text: `Đổi ô ${a+1} và ô ${b+1}`, id: ++room.cueId, time: Date.now() };
  } else if (action === 'swap' && role === 'mu') {
    [room.board[a],room.board[b]] = [room.board[b],room.board[a]];
    room.swaps++;
    room.won = sorted(room.board);
    room.mark = [];
    room.cue = null;
  } else return false;
  return true;
}

export function transact(saved, data) {
  const now = Date.now();
  const rooms = (saved || []).filter(room => room.expires > now);
  const token = data.token;
  let room = rooms.find(item => item.players.some(player => player.token === token));
  if (data.action === 'join' && !room) {
    room = rooms.find(item => !item.end && item.players.some(player => !player.token));
    if (!room) {
      if (rooms.length >= 100) return { status: 503 };
      room = { ...makeRoom(), id: randomUUID(), expires: now + 120_000 };
      rooms.push(room);
    }
    room.players.find(player => !player.token).token = token;
    if (room.players.every(player => player.token)) {
      room.end = now + 180_000;
      room.expires = room.end + 120_000;
    }
  }
  if (!room) return { status: 404 };
  const player = room.players.find(player => player.token === token);
  const expired = room.end && now >= room.end && !room.won;
  if (data.action === 'leave' && !room.end) {
    player.token = null;
    return { rooms, view: { ready: false, count: 0 } };
  }
  if (!['join','poll'].includes(data.action)) {
    if (!room.end || expired || room.won || data.version !== room.version) return { status: 409 };
    if (!update(room, player.role, data.action, data)) return { status: 422 };
    room.version++;
  }
  const view = {
    role: player.role, count: room.players.filter(member => member.token).length,
    ready: !!room.end, end: room.end, won: room.won, expired: !!expired,
    version: room.version, swaps: room.swaps
  };
  if (room.end) {
    view.board = player.role === 'mu' ? Array(6).fill(null) : room.board;
    if (player.role === 'cam') view.target = colors;
    if (player.role === 'diec') view.mark = room.mark;
    if (player.role !== 'diec') view.cue = room.cue;
  }
  return { rooms, view };
}
