// 隠し実績。条件を満たすとトースト表示＋「秘密の部屋」(/secret/)に記録される（seasonal=季節限定。コンプリート判定には含めない）
type Txt = { title: string; desc: string; hint: string };
export const ACH: readonly { id: string; seasonal?: boolean; ja: Txt; en: Txt }[] = [
  { id: 'diamond', ja: { title: 'ダイヤモンド！', desc: '3Dワールドの山肌に埋まっていたダイヤ鉱石を見つけた。', hint: 'ワールドをぐるっと回して、山肌でキラリと光るものを探そう。' }, en: { title: 'Diamonds!', desc: 'Found the diamond ore buried in a hillside of the 3D world.', hint: 'Spin the world around and look for something glittering on a hillside.' } },
  { id: 'night', ja: { title: '夜桜の時間', desc: '太陽をつついて、夜にした。', hint: '空の高いところにある四角いものを、つついてみよう。' }, en: { title: 'Yozakura Time', desc: 'Poked the sun to bring on the night.', hint: 'Poke the square thing high in the sky.' } },
  { id: 'konami', ja: { title: 'コマンド入力', desc: 'あの有名なコマンドを入力した。', hint: 'ゲーム好きなら知っている、残機が30になるあのコマンド…（スマホは、指を 上上下下左右左右 とスワイプして、最後に2回タップ）' }, en: { title: 'Command Entered', desc: 'Entered a certain famous command.', hint: 'Every gamer knows the one that gives you 30 lives… (On a phone: swipe up, up, down, down, left, right, left, right, then tap twice.)' } },
  { id: 'lost', ja: { title: '迷子の冒険者', desc: '存在しないページに迷い込んだ。', hint: '地図にない場所へ行ってみよう。' }, en: { title: 'Lost Adventurer', desc: 'Wandered into a page that does not exist.', hint: 'Go somewhere that is not on the map.' } },
  { id: 'runner', ja: { title: 'クリーパーを越えて', desc: '404ページのミニゲームで300点を取った。', hint: '迷子のときに遊べるゲームで、遠くまで走ろう。' }, en: { title: 'Over the Creeper', desc: 'Scored 300 in the 404 page mini-game.', hint: 'Run far in the game you can play when you are lost.' } },
  { id: 'bell', ja: { title: 'ちりん', desc: 'ロゴの鈴を鳴らした。', hint: 'ヘッダーのロゴを、続けて5回つついてみよう。' }, en: { title: 'Ting-a-ling', desc: 'Rang the bell on the logo.', hint: 'Tap the logo in the header five times in a row.' } },
  { id: 'chicken', ja: { title: 'コケッ！', desc: 'ワールドを歩き回るニワトリをつついた。', hint: '3Dワールドを歩き回っている、白い生き物をつついてみよう。' }, en: { title: 'Cluck!', desc: 'Poked a chicken wandering the world.', hint: 'Poke the white creatures wandering the 3D world.' } },
  { id: 'turtle', ja: { title: 'かめぱわぁ～！', desc: 'ワールドをゆっくり歩くかめをつついた。', hint: '甲羅を背負った、ゆっくり歩く友だちをつついてみよう。' }, en: { title: 'Kame Power!', desc: 'Poked the slowly walking turtle.', hint: 'Poke the friend with a shell on its back.' } },
  { id: 'chest', ja: { title: 'お宝発見！', desc: '3Dワールドのチェストを開けた。', hint: '3Dワールドのチェストをクリックしてみよう。' }, en: { title: 'Treasure!', desc: 'Opened the chest in the 3D world.', hint: 'Click the chest in the 3D world.' } },
  { id: 'owl', ja: { title: '夜更かしさん', desc: '深夜0時〜4時にサイトを訪れた。', hint: 'みんなが寝静まった頃に、そっと遊びに来てみよう。' }, en: { title: 'Night Owl', desc: 'Visited the site late at night (midnight to 4 a.m.).', hint: 'Drop by while everyone else is asleep.' } },
  { id: 'hello', ja: { title: 'ハロー、ワールド', desc: 'サイトを英語に切り替えた。', hint: 'ほかの言語でも見てみよう。' }, en: { title: 'Hello, World', desc: 'Switched the site to English.', hint: 'Try another language.' } },
  { id: 'stamps', ja: { title: 'スタンプコレクター', desc: 'LINEスタンプを全部のぞいた。', hint: 'スタンプのページを、最後までじっくり見てみよう。' }, en: { title: 'Sticker Collector', desc: 'Looked through every LINE sticker set.', hint: 'Browse the sticker page all the way to the end.' } },
  { id: 'ice', seasonal: true, ja: { title: '凍てつく湖', desc: '雪の夜に、水面が凍るのを見た。', hint: '冬（12〜2月）の夜、雪が降る世界の水辺を見てみよう。' }, en: { title: 'Frozen Lake', desc: 'Saw the water freeze on a snowy night.', hint: 'In winter (Dec–Feb), look at the water in the snowy world at night.' } },
  { id: 'sakura', seasonal: true, ja: { title: '夜桜', desc: '春の夜に、桜の花びらが舞うのを見た。', hint: '春（3〜5月）の夜の世界を見てみよう。' }, en: { title: 'Yozakura', desc: 'Saw cherry blossom petals drift on a spring night.', hint: 'In spring (Mar–May), look at the world at night.' } },
  { id: 'gacha', ja: { title: 'ガチャデビュー', desc: 'スタンプガチャを初めて引いた。', hint: 'スタンプのキャラを、ガチャで引いてみよう。' }, en: { title: 'Gacha Debut', desc: 'Pulled the sticker gacha for the first time.', hint: 'Try pulling a sticker character from the gacha.' } },
    { id: 'collect', ja: { title: 'コレクター', desc: 'スタンプガチャで6種類を集めた。', hint: '毎日ガチャを引いて、6種類を集めよう。' }, en: { title: 'Collector', desc: 'Collected six different stickers from the gacha.', hint: 'Pull every day and collect six different ones.' } },
  { id: 'quiz', ja: { title: '診断してみた', desc: 'スタンプ診断で結果を出した。', hint: 'スタンプ診断で、自分に似たキャラを見つけよう。' }, en: { title: 'Self-Discovery', desc: 'Got a result in the sticker quiz.', hint: 'Find the character that resembles you in the sticker quiz.' } },
  { id: 'omikuji', ja: { title: '今日の運勢', desc: '日替わりおみくじを引いた。', hint: '日替わりおみくじを引いてみよう。' }, en: { title: 'Today’s Fortune', desc: 'Drew the daily omikuji.', hint: 'Draw the daily omikuji.' } },
  { id: 'memory', ja: { title: '記憶力バッチリ', desc: 'スタンプ神経衰弱をクリアした。', hint: 'スタンプ神経衰弱を、最後までクリアしよう。' }, en: { title: 'Sharp Memory', desc: 'Cleared the sticker memory game.', hint: 'Clear the sticker memory game.' } },
  { id: 'card', ja: { title: '自己紹介カード', desc: '自己紹介カードを作って保存した。', hint: '自己紹介カードメーカーで、自分のカードを作ってみよう。' }, en: { title: 'Profile Card', desc: 'Made and saved a profile card.', hint: 'Make your own card with the Profile Card Maker.' } },
  { id: 'room', ja: { title: '秘密の部屋', desc: '隠された部屋にたどり着いた。', hint: 'このページを見つける。' }, en: { title: 'The Secret Room', desc: 'Reached the hidden room.', hint: 'Find this page.' } },
];
export const required = () => ACH.filter(a => !a.seasonal); // コンプリート判定は季節限定を除く
const KEY = 'koipi.ach';
const read = (): string[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const write = (a: string[]) => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch {} };
export const unlocked = () => read();
export const resetAch = () => write([]);
export const isComplete = () => { const u = read(); return required().every(a => u.includes(a.id)); };
export function chime() { // 鈴の音（BGMがONのときだけ・合成音なので素材不要）
  try {
    if (localStorage.getItem('koipi.sound') !== 'on') return;
    const vol = Number(localStorage.getItem('koipi.volume') ?? 40) / 100; if (vol <= 0) return;
    const ctx = new AudioContext(), t = ctx.currentTime;
    [[1568, 0], [2093, 0.12]].forEach(([f, d]) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.25 * vol + 0.001, t + d + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 1.2); o.start(t + d); o.stop(t + d + 1.3); });
    setTimeout(() => ctx.close(), 1800);
  } catch {}
}
export function unlock(id: string) {
  const a = read(); if (a.includes(id)) return false;
  a.push(id); write(a);
  const lang = document.documentElement.lang === 'en' ? 'en' : 'ja', def = ACH.find(x => x.id === id), box = document.getElementById('toasts');
  if (def && box) {
    const el = document.createElement('div'); el.className = 'toast';
    const ic = document.createElement('span'); ic.className = 'toast-ic'; ic.setAttribute('aria-hidden', 'true');
    const tx = document.createElement('span'), b = document.createElement('b'); b.textContent = lang === 'en' ? 'Achievement unlocked!' : '実績を解除！'; tx.append(b, document.createElement('br'), def[lang].title);
    el.append(ic, tx); box.append(el); setTimeout(() => el.classList.add('out'), 4200); setTimeout(() => el.remove(), 4800);
  }
  chime(); return true;
}
