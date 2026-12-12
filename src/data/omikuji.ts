// 日替わりおみくじの中身（ここを編集すると内容が変わります）
type L = { ja: string; en: string };
export const omikuji = {
  levels: [
    { key: 'daikichi', w: 8, name: { ja: '大吉', en: 'Great Blessing' }, msgs: [
      { ja: '何をやってもうまくいく日！ 気になっていたことに、思い切って挑戦してみよう。', en: 'A day when everything works out! Dare to try that thing you have been eyeing.' },
      { ja: '嬉しいニュースが飛び込んできそう。笑顔で過ごせばもっと運気アップ。', en: 'Good news may be on its way. Keep smiling and your luck will grow.' } ] },
    { key: 'chukichi', w: 22, name: { ja: '中吉', en: 'Middle Blessing' }, msgs: [
      { ja: '周りの人との会話から、いいヒントがもらえるかも。', en: 'A chat with someone around you might give you a great hint.' },
      { ja: 'コツコツ続けてきたことが、少しずつ形になる日。', en: 'Something you have kept at starts to take shape, little by little.' } ] },
    { key: 'shokichi', w: 25, name: { ja: '小吉', en: 'Small Blessing' }, msgs: [
      { ja: '小さな幸せが見つかる日。おいしいものを食べるといいことがあるかも。', en: 'A day for small joys. Eating something tasty might bring good luck.' },
      { ja: '今日は焦らずマイペースで。ゆっくりが吉です。', en: 'Do not rush today — your own pace is the lucky pace.' } ] },
    { key: 'kichi', w: 25, name: { ja: '吉', en: 'Blessing' }, msgs: [
      { ja: '穏やかな一日。いつもの場所に、うれしい発見がありそう。', en: 'A calm day. There may be a pleasant discovery in your usual places.' },
      { ja: '早めの準備が吉。持ち物をひとつ確認しておこう。', en: 'Preparing early pays off. Double-check one of your belongings.' } ] },
    { key: 'suekichi', w: 15, name: { ja: '末吉', en: 'Future Blessing' }, msgs: [
      { ja: '今は準備の時期。あとからじわじわ運が上向きます。', en: 'This is a time to prepare. Your luck will slowly rise later on.' },
      { ja: '一休みするといい日。夜は早めに寝ると吉。', en: 'A good day to take a break. An early night brings luck.' } ] },
    { key: 'kyo', w: 5, name: { ja: '凶', en: 'Bad Luck' }, msgs: [
      { ja: '落とし穴に注意！ でも気をつければ大丈夫。ゆっくり足元を見て進もう。', en: 'Watch out for pitfalls! You will be fine if you are careful. Watch your step.' },
      { ja: 'うっかりに気をつけて。TNTの近くでは特に慎重に…！', en: 'Beware of careless mistakes — especially near TNT…!' } ] },
  ],
  items: [
    { ja: 'ダイヤモンド', en: 'Diamond' }, { ja: 'パン', en: 'Bread' }, { ja: '木のツルハシ', en: 'Wooden pickaxe' }, { ja: '地図', en: 'Map' }, { ja: 'エンダーパール', en: 'Ender pearl' },
    { ja: 'はちみつ', en: 'Honey' }, { ja: 'ベッド', en: 'Bed' }, { ja: 'ニワトリ', en: 'Chicken' }, { ja: 'かめの卵', en: 'Turtle egg' }, { ja: 'エメラルド', en: 'Emerald' },
  ] as L[],
};
