// eng.js - 英文（翰林版）重點講義與精選題庫
window.NOTES_DB = window.NOTES_DB || {};
window.QUESTIONS_DB = window.QUESTIONS_DB || {};

window.NOTES_DB.eng = [
  {
    unit: 'e1',
    title: '重點 1｜月份拼字、序數規則與時間介系詞 in / on / at',
    points: [
      '月份首字母永遠大寫：January, February, March, April, May, June, July, August, September, October, November, December。',
      '序數特例：first (1st), second (2nd), third (3rd), fifth (5th), eighth (8th), ninth (9th 去 e), twelfth (12th 改 fth), twentieth (20th), twenty-first (21st)。',
      '介系詞：in + 年/月/季節；on + 星期/具體日期/特定某天早午晚（on Sunday morning）；at + 精確時刻/noon/night；this/next/last/every 前不加介系詞！'
    ],
    trap: "⚠️ 段考最大地雷：問日期用 What's the date（有 the），問星期用 What day（無 the）；日期必須用序數！"
  },
  {
    unit: 'e2',
    title: '重點 2｜There is / There are 存在句型、就近原則與 some / any',
    points: [
      'There is + 單數／不可數名詞；There are + 複數名詞。絕對不可寫成 There have / There has！',
      '就近原則：and 連接多項名詞時，be 動詞由「最靠近的第一個名詞」決定（There is a lion and three zebras）。',
      'some 用於肯定句與禮貌邀請疑問句（Would you like some tea?）；any 用於否定句與一般疑問句。'
    ],
    trap: "⚠️ 段考最大地雷：Is there...? 的肯定簡答必須寫 Yes, there is.（不可縮寫成 Yes, there's.）！"
  }
];

window.QUESTIONS_DB.eng = [
  { id: 1, unit: 'e1', type: 'mc', q: "A: ______ is the date today?  B: It's October tenth.", opts: ["What", "When", "What day", "Which"], ans: 0, exp: "詢問日期用 What's the date...?；詢問星期才用 What day...?" },
  { id: 2, unit: 'e1', type: 'mc', q: "Teacher's Day in Taiwan is ______ September 28th.", opts: ["in", "on", "at", "for"], ans: 1, exp: "具體的日期（月＋日）前面要使用介系詞 on。" },
  { id: 3, unit: 'e1', type: 'mc', q: "My birthday party is ______ Sunday morning.", opts: ["in", "on", "at", "of"], ans: 1, exp: "特定某一天的早、午、晚，前面要使用介系詞 on。" },
  { id: 4, unit: 'e1', type: 'mc', q: "December is the ______ month of the year.", opts: ["twelve", "twelveth", "twelfth", "twenty"], ans: 2, exp: "12 的序數拼法為去掉 ve 改 f 再加 th，即 twelfth。" },
  { id: 5, unit: 'e1', type: 'mc', q: "We have a big math test ______ next Friday.", opts: ["in", "on", "at", "× (不填)"], ans: 3, exp: "時間詞前面有 this、next、last、every 時，不加任何介系詞。" },
  { id: 6, unit: 'e2', type: 'mc', q: "There ______ a lion and three zebras over there.", opts: ["is", "are", "have", "has"], ans: 0, exp: "There be 句型遵循「就近原則」，最靠近的名詞 a lion 為單數，故選 is。" },
  { id: 7, unit: 'e2', type: 'mc', q: "A: Are there ______ elephants in the zoo?  B: Yes, there are ______.", opts: ["some; any", "any; some", "any; any", "some; some"], ans: 1, exp: "一般疑問句用 any，肯定句用 some。" },
  { id: 8, unit: 'e2', type: 'mc', q: "A: Is there a pencil on the desk?  B: Yes, ______.", opts: ["there's", "it is", "there is", "they are"], ans: 2, exp: "Is there...? 的肯定簡答為 Yes, there is.，不可縮寫成 Yes, there's.。" },
  { id: 9, unit: 'e2', type: 'mc', q: "How many ______ are there in the kitchen?", opts: ["water", "milk", "apples", "rice"], ans: 2, exp: "How many 後面必須接「複數可數名詞」，只有 apples 是複數可數。" },
  { id: 10, unit: 'e2', type: 'match', q: "【觀念配對】請將左側英文問句／句型與右側正確用法配對：", pairs: [["What's the date?", "詢問幾月幾號"], ["What day is it?", "詢問星期幾"], ["Would you like some tea?", "禮貌邀請疑問句用 some"], ["There aren't any chairs.", "否定句用 any"]], exp: "問日期有 the date，問星期用 What day；禮貌邀請用 some，否定句用 any。" }
];