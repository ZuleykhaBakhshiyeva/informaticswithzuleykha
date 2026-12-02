import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Binary,
  Brain,
  CheckCircle2,
  Cpu,
  Gamepad2,
  Heart,
  Keyboard,
  ListOrdered,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

type GameId =
  | 'memory'
  | 'parts'
  | 'binary'
  | 'algorithm'
  | 'truefalse'
  | 'mcq'
  | 'typing'
  | 'cyber';

const GAMES_META: Array<{
  id: GameId;
  title: string;
  desc: string;
  xp: number;
  color: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'memory', title: 'Yaddaş Oyunu', desc: 'İnformatika terminlərini və mənalarını cütləşdir.', xp: 45, color: 'from-violet-600 to-purple-600', icon: Brain },
  { id: 'parts', title: 'Kompüter Hissələrini Tap', desc: 'Təsvirə əsasən düzgün aparat qurğusunu seç.', xp: 50, color: 'from-blue-600 to-cyan-500', icon: Cpu },
  { id: 'binary', title: 'İkilik Say Sistemi Oyunu', desc: 'Bit açarlarını (0/1) çevirərək hədəf ədədi yarat.', xp: 60, color: 'from-indigo-600 to-violet-600', icon: Binary },
  { id: 'algorithm', title: 'Alqoritmi Sırala', desc: 'Qarışıq addımları düzgün məntiqi sıraya düz.', xp: 55, color: 'from-fuchsia-600 to-pink-600', icon: ListOrdered },
  { id: 'truefalse', title: 'Doğru yoxsa Yanlış', desc: '45 saniyədə ifadələrin doğruluğunu tap.', xp: 45, color: 'from-emerald-600 to-teal-500', icon: CheckCircle2 },
  { id: 'mcq', title: 'Düzgün Cavabı Tap', desc: '3 can ilə sürətli sual marafonunu tamamla.', xp: 55, color: 'from-amber-500 to-orange-500', icon: Sparkles },
  { id: 'typing', title: 'Sürətli Yazı Yarışı', desc: 'İnformatika kodlarını və terminlərini sürətli yaz.', xp: 50, color: 'from-cyan-600 to-blue-600', icon: Keyboard },
  { id: 'cyber', title: 'Kibertəhlükəsizlik Missiyası', desc: 'Fişinq və təhlükəli rəqəmsal halları aşkar et.', xp: 65, color: 'from-rose-600 to-pink-600', icon: ShieldAlert },
];

// 1. Yaddaş Oyunu
const MEMORY_PAIRS = [
  { key: 'cpu', a: 'CPU', b: 'Mərkəzi Prosessor' },
  { key: 'ram', a: 'RAM', b: 'Operativ Yaddaş' },
  { key: 'html', a: 'HTML', b: 'Veb Struktur' },
  { key: 'py', a: 'Python', b: 'Proqramlaşdırma' },
  { key: 'ssd', a: 'SSD', b: 'Sürətli Disk' },
  { key: 'https', a: 'HTTPS', b: 'Şifrəli Bağlantı' },
];

const MemoryGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const buildDeck = () =>
    MEMORY_PAIRS.flatMap((p) => [
      { id: `${p.key}-a`, pair: p.key, text: p.a },
      { id: `${p.key}-b`, pair: p.key, text: p.b },
    ]).sort(() => Math.random() - 0.5);

  const [cards, setCards] = useState(buildDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [rewarded, setRewarded] = useState(false);

  const reset = () => {
    setCards(buildDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setRewarded(false);
  };

  const handleFlip = (idx: number) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(cards[idx].pair)) return;
    const next = [...flipped, idx];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [i1, i2] = next;
      if (cards[i1].pair === cards[i2].pair) {
        const newMatched = [...matched, cards[i1].pair];
        setMatched(newMatched);
        setFlipped([]);
        if (newMatched.length === MEMORY_PAIRS.length && !rewarded) {
          setRewarded(true);
          onWin(45);
        }
      } else {
        window.setTimeout(() => setFlipped([]), 650);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-slate-700 tabular-nums">
          Gedişlər: {moves} · Tapılan: {matched.length}/{MEMORY_PAIRS.length}
        </p>
        <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Yenidən başla
        </button>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {cards.map((c, idx) => {
          const isOpen = flipped.includes(idx) || matched.includes(c.pair);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleFlip(idx)}
              className={`flex h-24 items-center justify-center rounded-2xl p-2 text-center text-sm font-black transition ${
                matched.includes(c.pair)
                  ? 'bg-emerald-600 text-white'
                  : isOpen
                  ? 'bg-violet-600 text-white'
                  : 'bg-gradient-to-br from-violet-100 to-cyan-100 text-violet-800 hover:from-violet-200 hover:to-cyan-200'
              }`}
            >
              {isOpen ? c.text : '?'}
            </button>
          );
        })}
      </div>
      {matched.length === MEMORY_PAIRS.length && (
        <div className="rounded-2xl bg-emerald-50 p-4 text-center text-sm font-black text-emerald-800">
          Təbriklər! Bütün cütləri {moves} gedişdə tapdın! (+45 XP)
        </div>
      )}
    </div>
  );
};

// 2. Kompüter Hissələrini Tap
const PARTS_QUESTIONS = [
  { clue: 'Kompüterin bütün əmrlərini hesablayan və icra edən əsas çip ("beyin"):', answer: 'Prosessor (CPU)', options: ['Prosessor (CPU)', 'Printer', 'Qida Bloku', 'Klaviatura'] },
  { clue: 'Açıq olan proqramları elektrik olduğu müddətdə sürətli saxlayan yaddaş:', answer: 'RAM', options: ['SSD', 'RAM', 'Monitor', 'Skaner'] },
  { clue: 'Bütün komponentləri (CPU, RAM, GPU) birləşdirən əsas lövhə:', answer: 'Anakart', options: ['Kuler', 'Anakart', 'Siçan', 'Modem'] },
  { clue: 'Ekranda 3D qrafika və oyun görüntülərini yüksək sürətlə emal edən hissə:', answer: 'Video Kart (GPU)', options: ['Video Kart (GPU)', 'Səs Kartı', 'Mikrofon', 'HDD'] },
  { clue: 'Bütün hissələrə lazımi elektrik enerjisini paylayan qurğu:', answer: 'Qida Bloku (PSU)', options: ['Qida Bloku (PSU)', 'RAM', 'CPU', 'Veb-kamera'] },
  { clue: 'Məlumatları və əməliyyat sistemini daimi olaraq yüksək sürətlə saxlayan disk:', answer: 'SSD', options: ['RAM', 'SSD', 'Dinamik', 'Kuler'] },
];

const PartsGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const current = PARTS_QUESTIONS[idx];
  const pick = (opt: string) => {
    if (feedback) return;
    const ok = opt === current.answer;
    const nextScore = ok ? score + 1 : score;
    setScore(nextScore);
    setFeedback(ok ? 'Düzdür!' : `Yanlış! Düzgün cavab: ${current.answer}`);
    window.setTimeout(() => {
      setFeedback(null);
      if (idx + 1 < PARTS_QUESTIONS.length) {
        setIdx((i) => i + 1);
      } else {
        setDone(true);
        onWin(Math.max(15, nextScore * 8));
      }
    }, 850);
  };

  const reset = () => {
    setIdx(0);
    setScore(0);
    setFeedback(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black text-violet-900 tabular-nums">Nəticə: {score} / {PARTS_QUESTIONS.length}</p>
        <button type="button" onClick={reset} className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-black text-white">Yenidən oyna</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-extrabold text-slate-500 tabular-nums">
        <span>Sual {idx + 1} / {PARTS_QUESTIONS.length}</span>
        <span>Xal: {score}</span>
      </div>
      <div className="rounded-2xl bg-blue-50 p-5 font-bold text-slate-900">{current.clue}</div>
      <div className="grid gap-3 sm:grid-cols-2">
        {current.options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => pick(opt)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-left text-sm font-bold hover:border-violet-500 hover:bg-violet-50"
          >
            {opt}
          </button>
        ))}
      </div>
      {feedback && <p className="text-sm font-black text-violet-700">{feedback}</p>}
    </div>
  );
};

// 3. İkilik Say Sistemi Oyunu
const BINARY_TARGETS = [5, 10, 19, 27, 42, 75, 100];

const BinaryGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [round, setRound] = useState(0);
  const [bits, setBits] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0]);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const weights = [128, 64, 32, 16, 8, 4, 2, 1];
  const currentSum = bits.reduce((acc, b, i) => acc + b * weights[i], 0);
  const target = BINARY_TARGETS[round];

  const toggleBit = (i: number) => {
    setBits((prev) => prev.map((b, idx) => (idx === i ? (b === 0 ? 1 : 0) : b)));
  };

  const checkAnswer = () => {
    const ok = currentSum === target;
    const nextScore = ok ? score + 1 : score;
    setScore(nextScore);
    if (round + 1 < BINARY_TARGETS.length) {
      setRound((r) => r + 1);
      setBits([0, 0, 0, 0, 0, 0, 0, 0]);
    } else {
      setDone(true);
      onWin(Math.max(20, nextScore * 9));
    }
  };

  const reset = () => {
    setRound(0);
    setBits([0, 0, 0, 0, 0, 0, 0, 0]);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black text-indigo-900 tabular-nums">Nəticə: {score}/{BINARY_TARGETS.length}</p>
        <button type="button" onClick={reset} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-black text-white">Yenidən oyna</button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-slate-500 tabular-nums">Mərhələ {round + 1}/{BINARY_TARGETS.length} · Xal: {score}</span>
        <span className="rounded-xl bg-indigo-100 px-4 py-1.5 text-base font-black text-indigo-900 tabular-nums">
          Hədəf ədəd: {target}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {bits.map((b, i) => (
          <button
            key={weights[i]}
            type="button"
            onClick={() => toggleBit(i)}
            className={`flex flex-col items-center rounded-2xl border p-3 font-mono font-bold transition tabular-nums ${
              b === 1
                ? 'border-pink-500 bg-gradient-to-b from-violet-600 to-pink-500 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="text-xl">{b}</span>
            <span className="mt-1 text-[11px] opacity-80">{weights[i]}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-100 p-4">
        <p className="font-mono text-sm font-bold text-slate-700 tabular-nums">
          Hazırkı cəm: <span className="text-lg font-black text-violet-700">{currentSum}</span> ({bits.join('')})
        </p>
        <button
          type="button"
          onClick={checkAnswer}
          className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-black text-white hover:bg-emerald-700"
        >
          {currentSum === target ? 'Doğrudur! Təsdiqlə' : 'Cavabı yoxla'}
        </button>
      </div>
    </div>
  );
};

// 4. Alqoritmi Sırala
const ALGO_PUZZLES = [
  {
    title: 'İstifadəçi girişini yoxlama alqoritmi',
    correct: [
      '1. İstifadəçidən ad və şifrəni al',
      '2. Şifrənin verilənlər bazası ilə uyğunluğunu yoxla',
      '3. Əgər uyğundursa, əsas səhifəni aç',
      '4. Uyğun deyilsə, xəta mesajı göstər',
    ],
  },
  {
    title: 'İki ədədin cəmini tapma alqoritmi',
    correct: [
      '1. Başla',
      '2. A və B ədədlərini daxil et',
      '3. Cəm = A + B hesabla',
      '4. Cəmi ekrana çap et və Bitir',
    ],
  },
];

const AlgorithmOrderGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [pIdx, setPIdx] = useState(0);
  const shuffle = (arr: string[]) => [...arr].sort(() => Math.random() - 0.5);
  const [items, setItems] = useState<string[]>(() => shuffle(ALGO_PUZZLES[0].correct));
  const [msg, setMsg] = useState<string | null>(null);

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const copy = [...items];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    setItems(copy);
    setMsg(null);
  };

  const check = () => {
    const isOk = items.every((val, i) => val === ALGO_PUZZLES[pIdx].correct[i]);
    if (isOk) {
      if (pIdx + 1 < ALGO_PUZZLES.length) {
        setMsg('Əla! Növbəti tapşırığa keçid...');
        window.setTimeout(() => {
          const next = pIdx + 1;
          setPIdx(next);
          setItems(shuffle(ALGO_PUZZLES[next].correct));
          setMsg(null);
        }, 850);
      } else {
        setMsg('Təbriklər! Bütün alqoritmləri düzgün sıraladın! (+55 XP)');
        onWin(55);
      }
    } else {
      setMsg('Sıralama hələ tam doğru deyil, addımları yenidən yoxla.');
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="font-black text-slate-900">{ALGO_PUZZLES[pIdx].title}</h3>
      <div className="space-y-2">
        {items.map((step, i) => (
          <div key={step} className="flex items-center justify-between rounded-2xl border border-violet-200 bg-white px-4 py-3">
            <span className="text-sm font-bold text-slate-800">{step}</span>
            <div className="flex gap-1">
              <button type="button" onClick={() => move(i, -1)} className="rounded-lg bg-slate-100 p-2 hover:bg-violet-100" aria-label="Yuxarı qaldır">
                <ArrowUp className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => move(i, 1)} className="rounded-lg bg-slate-100 p-2 hover:bg-violet-100" aria-label="Aşağı endir">
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={check} className="rounded-xl bg-fuchsia-600 px-5 py-2.5 text-sm font-black text-white">
          Sıranı yoxla
        </button>
        <button
          type="button"
          onClick={() => {
            setPIdx(0);
            setItems(shuffle(ALGO_PUZZLES[0].correct));
            setMsg(null);
          }}
          className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-bold text-slate-700"
        >
          Yenidən başla
        </button>
      </div>
      {msg && <p className="text-sm font-black text-violet-700">{msg}</p>}
    </div>
  );
};

// 5. Doğru yoxsa Yanlış
const TF_STATEMENTS = [
  { text: '1 bayt 8 bitə bərabərdir.', ok: true },
  { text: 'HTML proqramlaşdırma dili deyil, işarələmə dilidir.', ok: true },
  { text: 'Printer giriş qurğusudur.', ok: false },
  { text: 'Python-da print() funksiyası ekrana nəticə çıxarır.', ok: true },
  { text: 'Excel-də düsturlar "#" işarəsi ilə başlayır.', ok: false },
  { text: 'HTTPS bağlantısı məlumatları şifrələyir.', ok: true },
  { text: 'Onaltılıq sistemdə "A" hərfi 10-a bərabərdir.', ok: true },
  { text: 'Linux qapalı mənbəli ödənişli sistemdir.', ok: false },
];

const TrueFalseGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const t = window.setInterval(() => {
      setTimeLeft((s) => {
        if (s <= 1) {
          setDone(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [done]);

  const answer = (choice: boolean) => {
    if (done) return;
    const nextScore = choice === TF_STATEMENTS[idx].ok ? score + 1 : score;
    setScore(nextScore);
    if (idx + 1 < TF_STATEMENTS.length) {
      setIdx((i) => i + 1);
    } else {
      setDone(true);
      onWin(Math.max(15, nextScore * 6));
    }
  };

  const reset = () => {
    setIdx(0);
    setScore(0);
    setTimeLeft(45);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black text-emerald-700 tabular-nums">Oyun bitdi! Xal: {score}/{TF_STATEMENTS.length}</p>
        <button type="button" onClick={reset} className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-black text-white">Yenidən oyna</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-extrabold tabular-nums">
        <span className="text-slate-500">İfadə {idx + 1}/{TF_STATEMENTS.length} · Xal: {score}</span>
        <span className="text-rose-700">Qalan vaxt: {timeLeft} san</span>
      </div>
      <div className="rounded-2xl bg-emerald-50 p-6 text-center text-lg font-black text-slate-900">
        {TF_STATEMENTS[idx].text}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <button type="button" onClick={() => answer(true)} className="rounded-2xl bg-emerald-600 py-4 text-base font-black text-white hover:bg-emerald-700">
          Doğru
        </button>
        <button type="button" onClick={() => answer(false)} className="rounded-2xl bg-rose-600 py-4 text-base font-black text-white hover:bg-rose-700">
          Yanlış
        </button>
      </div>
    </div>
  );
};

// 6. Düzgün Cavabı Tap (3 Can)
const McqArcadeGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const { questions } = useApp();
  const pool = useMemo(() => questions.filter((q) => q.type === 'mcq').slice(0, 8), [questions]);
  const [idx, setIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = pool[idx];
  const choose = (oIdx: number) => {
    if (!current || done) return;
    let nextLives = lives;
    let nextScore = score;
    if (oIdx === current.correctIndex) nextScore += 1;
    else nextLives -= 1;

    setLives(nextLives);
    setScore(nextScore);

    if (nextLives <= 0 || idx + 1 >= pool.length) {
      setDone(true);
      onWin(Math.max(15, nextScore * 8));
    } else {
      setIdx((i) => i + 1);
    }
  };

  const reset = () => {
    setIdx(0);
    setLives(3);
    setScore(0);
    setDone(false);
  };

  if (done || !current) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black text-amber-800 tabular-nums">Marafon bitdi! Düzgün cavablar: {score}</p>
        <button type="button" onClick={reset} className="rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-black text-white">Yenidən başla</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold text-slate-500 tabular-nums">Sual {idx + 1}/{pool.length} · Xal: {score}</span>
        <div className="flex gap-1" aria-label={`Qalan can: ${lives}`}>
          {[0, 1, 2].map((h) => (
            <Heart key={h} className={`h-5 w-5 ${h < lives ? 'fill-rose-500 text-rose-500' : 'text-slate-300'}`} />
          ))}
        </div>
      </div>
      <div className="rounded-2xl bg-amber-50 p-5 font-black text-slate-900">{current.question}</div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {current.options.map((opt, oIdx) => (
          <button
            key={oIdx}
            type="button"
            onClick={() => choose(oIdx)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-left text-sm font-bold hover:border-amber-500 hover:bg-amber-50"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

// 7. Sürətli Yazı Yarışı
const TYPING_PROMPTS = [
  'print("Salam, informatika!")',
  'alqoritm blok sxem python kod',
  '<h1>informaticswithzuleykha</h1>',
];

const TypingGame: React.FC<{ onWin: (xp: number) => void }> = ({ onWin }) => {
  const [pIdx, setPIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [result, setResult] = useState<{ wpm: number; acc: number } | null>(null);

  const target = TYPING_PROMPTS[pIdx];

  const handleChange = (val: string) => {
    if (!startTime) setStartTime(Date.now());
    setTyped(val);
    if (val === target) {
      const elapsedMin = Math.max(0.05, (Date.now() - (startTime || Date.now())) / 60000);
      const words = target.split(' ').length;
      const wpm = Math.round(words / elapsedMin);
      setResult({ wpm, acc: 100 });
      onWin(50);
    }
  };

  const nextPrompt = () => {
    setPIdx((i) => (i + 1) % TYPING_PROMPTS.length);
    setTyped('');
    setStartTime(null);
    setResult(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-slate-600">Aşağıdakı kodu və ya mətni səhvsiz yaz:</p>
        <button type="button" onClick={nextPrompt} className="text-xs font-bold text-violet-700 hover:underline">
          Mətni dəyiş
        </button>
      </div>
      <div className="rounded-2xl bg-slate-900 p-4 font-mono text-base tracking-wide sm:text-lg">
        {target.split('').map((ch, i) => {
          let color = 'text-slate-400';
          if (i < typed.length) {
            color = typed[i] === ch ? 'text-emerald-400' : 'bg-rose-500/40 text-rose-300';
          }
          return <span key={i} className={color}>{ch}</span>;
        })}
      </div>
      <input
        type="text"
        value={typed}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Burada yazmağa başla..."
        className="w-full rounded-2xl border border-cyan-300 bg-white px-4 py-3 font-mono text-base outline-none focus:border-cyan-600"
      />
      {result && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-50 p-4">
          <p className="font-black text-emerald-800 tabular-nums">
            Əla! Sürət: {result.wpm} söz/dəq · Dəqiqlik: {result.acc}% (+50 XP)
          </p>
          <button type="button" onClick={nextPrompt} className="rounded-xl bg-cyan-600 px-4 py-2 text-xs font-black text-white">
            Növbəti mətn
          </button>
        </div>
      )}
    </div>
  );
};

// 8. Kibertəhlükəsizlik Missiyası
const CYBER_SCENARIOS = [
  {
    title: 'Şübhəli SMS mesajı:',
    desc: '"Təbrik edirik! 5000 AZN qazandınız. Məbləği almaq üçün http://bank-hediyye-az.xyz saytına kart şifrənizi yazın."',
    isSafe: false,
    reason: 'Saxta domen (.xyz) və bank kartı məlumatı istəyən klassik fişinq hücumudur.',
  },
  {
    title: 'Brauzer ünvanı yoxlanışı:',
    desc: 'Rəsmi təhsil portalına https://portal.edu.az ünvanı ilə kilid işarəsi aktiv halda daxil olursunuz.',
    isSafe: true,
    reason: 'Rəsmi .edu.az domeni və HTTPS şifrələməsi aktivdir.',
  },
  {
    title: 'İctimai Wi-Fi və bank əməliyyatı:',
    desc: 'Kafedə şifrəsiz açıq Wi-Fi şəbəkəsinə qoşularaq bank kartı əməliyyatı edirsiniz.',
    isSafe: false,
    reason: 'Açıq Wi-Fi şəbəkələrində məlumatlar ələ keçirilə bilər.',
  },
  {
    title: 'İki faktorlu müdafiə (2FA):',
    desc: 'Hesabınıza giriş edərkən paroldan sonra telefonunuza gələn 6 rəqəmli təsdiq kodunu aktiv edirsiniz.',
    isSafe: true,
    reason: '2FA hesabınızı parol oğurluğuna qarşı etibarlı qoruyur.',
  },
];

const CyberGame: React.FC<{ onWin: (xp: number, perfect: boolean) => void }> = ({ onWin }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const sc = CYBER_SCENARIOS[idx];

  const decide = (safeChoice: boolean) => {
    if (feedback) return;
    const ok = safeChoice === sc.isSafe;
    const nextScore = ok ? score + 1 : score;
    setScore(nextScore);
    setFeedback(`${ok ? 'Doğru qərar!' : 'Diqqətli ol!'} ${sc.reason}`);
    window.setTimeout(() => {
      setFeedback(null);
      if (idx + 1 < CYBER_SCENARIOS.length) {
        setIdx((i) => i + 1);
      } else {
        setDone(true);
        onWin(Math.max(20, nextScore * 16), nextScore === CYBER_SCENARIOS.length);
      }
    }, 1250);
  };

  const reset = () => {
    setIdx(0);
    setScore(0);
    setFeedback(null);
    setDone(false);
  };

  if (done) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black text-rose-800 tabular-nums">
          Kiber Qalxan Balı: {score} / {CYBER_SCENARIOS.length}
        </p>
        <button type="button" onClick={reset} className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-black text-white">Yenidən oyna</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-xs font-extrabold text-slate-500 tabular-nums">Ssenari {idx + 1}/{CYBER_SCENARIOS.length} · Bal: {score}</div>
      <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5">
        <p className="text-sm font-black text-rose-900">{sc.title}</p>
        <p className="mt-2 font-semibold text-slate-800">{sc.desc}</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <button type="button" onClick={() => decide(true)} className="rounded-2xl bg-emerald-600 py-3.5 text-sm font-black text-white hover:bg-emerald-700">
          Təhlükəsizdir
        </button>
        <button type="button" onClick={() => decide(false)} className="rounded-2xl bg-rose-600 py-3.5 text-sm font-black text-white hover:bg-rose-700">
          Təhlükəlidir
        </button>
      </div>
      {feedback && <p className="rounded-xl bg-white p-3 text-sm font-bold text-slate-800 shadow-sm">{feedback}</p>}
    </div>
  );
};

export const GamesPage: React.FC = () => {
  const { recordGamePlay, profile } = useApp();
  const [activeGame, setActiveGame] = useState<GameId | null>(null);

  const meta = GAMES_META.find((g) => g.id === activeGame);

  if (activeGame && meta) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
        <button
          type="button"
          onClick={() => setActiveGame(null)}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-violet-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Bütün oyunlara qayıt
        </button>

        <div className="surface-card rounded-3xl p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${meta.color} text-white`}>
              <meta.icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">{meta.title}</h1>
              <p className="text-sm text-slate-600">{meta.desc}</p>
            </div>
          </div>

          {activeGame === 'memory' && <MemoryGame onWin={(xp) => recordGamePlay('memory', xp)} />}
          {activeGame === 'parts' && <PartsGame onWin={(xp) => recordGamePlay('parts', xp)} />}
          {activeGame === 'binary' && <BinaryGame onWin={(xp) => recordGamePlay('binary', xp)} />}
          {activeGame === 'algorithm' && <AlgorithmOrderGame onWin={(xp) => recordGamePlay('algorithm', xp)} />}
          {activeGame === 'truefalse' && <TrueFalseGame onWin={(xp) => recordGamePlay('truefalse', xp)} />}
          {activeGame === 'mcq' && <McqArcadeGame onWin={(xp) => recordGamePlay('mcq', xp)} />}
          {activeGame === 'typing' && <TypingGame onWin={(xp) => recordGamePlay('typing', xp)} />}
          {activeGame === 'cyber' && <CyberGame onWin={(xp, perfect) => recordGamePlay('cyber', xp, perfect)} />}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900">İnteraktiv Oyunlar</h1>
        <p className="mt-1 text-slate-600 tabular-nums">
          Oynayaraq öyrən! 3 fərqli oyun oynadıqda "Oyun Ustası" nişanını qazanacaqsan ({profile.playedGames.length}/3).
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GAMES_META.map((g) => {
          const played = profile.playedGames.includes(g.id);
          return (
            <div
              key={g.id}
              className="surface-card flex flex-col justify-between rounded-3xl p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${g.color} text-white`}>
                    <g.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold text-violet-700">+{g.xp} XP</span>
                </div>
                <h2 className="mt-4 text-lg font-black text-slate-900">{g.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{g.desc}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveGame(g.id)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 text-sm font-black text-white transition hover:bg-violet-700"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                {played ? 'Yenidən oyna' : 'Oyuna başla'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
