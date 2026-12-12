// スタンプ診断の質問と結果（ここを編集すると内容が変わります）。結果のキーはスタンプのセットID
type L = { ja: string; en: string };
export const quiz = {
  questions: [
    { q: { ja: '休日の過ごし方は？', en: 'How do you spend a day off?' }, opts: [
      { t: { ja: '友達とワイワイ遊ぶ', en: 'Hanging out noisily with friends' }, w: { friends5: 2 } },
      { t: { ja: 'ひとりでのんびり寝て過ごす', en: 'Sleeping in and taking it slow' }, w: { friends1: 2 } },
      { t: { ja: '行ったことのない場所を探検する', en: 'Exploring somewhere new' }, w: { friends2: 2 } },
      { t: { ja: '好きなゲームや作業に没頭する', en: 'Getting lost in a game or project' }, w: { friends3: 2 } } ] },
    { q: { ja: 'ゲームでの立ち回りは？', en: 'What is your style in games?' }, opts: [
      { t: { ja: 'まず突っ込む！', en: 'Charge in first!' }, w: { friends4: 2 } },
      { t: { ja: 'みんなと協力して進める', en: 'Teaming up with everyone' }, w: { friends5: 2 } },
      { t: { ja: 'じっくり作戦を立てる', en: 'Planning carefully' }, w: { friends3: 2 } },
      { t: { ja: '場を盛り上げる係', en: 'Keeping the mood up' }, w: { vol1: 2 } } ] },
    { q: { ja: '友達によく言われるのは？', en: 'What do friends often say about you?' }, opts: [
      { t: { ja: '「明るいよね」', en: '“You’re so cheerful.”' }, w: { vol1: 2 } },
      { t: { ja: '「マイペースだね」', en: '“You really go at your own pace.”' }, w: { friends1: 2 } },
      { t: { ja: '「好奇心すごいね」', en: '“You’re so curious.”' }, w: { friends2: 2 } },
      { t: { ja: '「頼もしいね」', en: '“You’re dependable.”' }, w: { friends4: 2 } } ] },
    { q: { ja: '一番好きな時間帯は？', en: 'Your favorite time of day?' }, opts: [
      { t: { ja: '朝〜昼のぽかぽか', en: 'Warm mornings and afternoons' }, w: { vol1: 2 } },
      { t: { ja: '夕方、みんなが集まる頃', en: 'Evening, when everyone gathers' }, w: { friends5: 2 } },
      { t: { ja: '夜の静かな時間', en: 'Quiet nights' }, w: { friends1: 2 } },
      { t: { ja: '深夜、集中できるとき', en: 'Late night, when I can focus' }, w: { friends3: 2 } } ] },
    { q: { ja: '困ったときは？', en: 'When you are in trouble?' }, opts: [
      { t: { ja: '調べて、とにかく試してみる', en: 'Look it up and just try it' }, w: { friends2: 2 } },
      { t: { ja: '気合いで突破する！', en: 'Power through it!' }, w: { friends4: 2 } },
      { t: { ja: '誰かに話して笑い飛ばす', en: 'Talk to someone and laugh it off' }, w: { vol1: 2 } },
      { t: { ja: '一回寝て、明日考える', en: 'Sleep on it and think tomorrow' }, w: { friends1: 2 } } ] },
  ] as { q: L; opts: { t: L; w: Record<string, number> }[] }[],
  results: {
    vol1: { title: { ja: '場を明るくするムードメーカー', en: 'The Mood-maker' }, desc: { ja: '元気いっぱいに手を振るあなたは、いるだけで空気がぱっと明るくなるタイプ。いつも誰かの笑顔のそばにいます。', en: 'Waving with all your energy, you brighten a room just by being there. You are always close to someone’s smile.' } },
    friends1: { title: { ja: 'マイペースな夜型さん', en: 'The Laid-back Night Owl' }, desc: { ja: '自分のペースを大切にするタイプ。眠そうに見えても、芯はしっかり者。夜になるほど本領を発揮します。', en: 'You value your own pace. You may look sleepy, but you have a strong core, and you shine more as the night goes on.' } },
    friends2: { title: { ja: 'ひらめきの探検家', en: 'The Spark of Curiosity' }, desc: { ja: '「わかった！」の瞬間が大好き。好奇心いっぱいで、新しいことをすぐに試すタイプです。', en: 'You love the moment of “I got it!” Full of curiosity, you jump right into trying new things.' } },
    friends3: { title: { ja: 'しずかな集中ゲーマー', en: 'The Focused Gamer' }, desc: { ja: 'ひとつのことに没頭すると強いタイプ。ゲームも作業も、コツコツ確実に上達します。', en: 'You are strongest when absorbed in one thing. In games and in work, you improve steadily and surely.' } },
    friends4: { title: { ja: 'がおーっと強気な冒険者', en: 'The Fearless Adventurer' }, desc: { ja: '元気いっぱいで勝ち気。まず飛び込んでから考える、頼れる切り込み隊長です。', en: 'Energetic and bold. You leap first and think later — a dependable vanguard.' } },
    friends5: { title: { ja: 'わいわい仲間タイプ', en: 'The Party Player' }, desc: { ja: 'みんなで遊ぶと実力が出るタイプ。イベントも協力プレイも大好きな、仲間思いのあなたです。', en: 'You play your best with others. You love events and co-op, and you really care about your friends.' } },
  } as Record<string, { title: L; desc: L }>,
};
