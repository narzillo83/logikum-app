import { useState, useEffect } from 'react';
import {
  BarChart3, Box, Calculator, Car, Compass, Divide, Grid, Layers,
  Pause, Percent, PieChart, Play, RefreshCw, Scale, Sparkles, Triangle
} from 'lucide-react';
import { fmtNum, randInt, sfx } from './helpers';

// ============================================================================
// 3. ИНТЕРАКТИВНЫЕ ВИЗУАЛЬНЫЕ ЛАБОРАТОРИИ (INTERACTIVE MATH LABS)
// ============================================================================

// --- ЛАБ 1: Разряды и Горка округления ---
function LabDivisionRemainder() {
  const [dividend, setDividend] = useState(17);
  const [divisor, setDivisor] = useState(5);
  const quotient = Math.floor(dividend / divisor);
  const remainder = dividend % divisor;
  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-cyan-200 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-2 rounded-xl bg-cyan-100 text-cyan-700"><Divide className="w-5 h-5" /></span>
        <div>
          <h4 className="font-bold text-slate-800 text-sm sm:text-base">Лаборатория деления с остатком</h4>
          <p className="text-xs text-slate-500">Меняй делимое и делитель. Остаток всегда меньше делителя.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="text-xs font-bold text-slate-700">Делимое: {dividend}
          <input type="range" min="1" max="100" value={dividend} onChange={(e) => setDividend(Number(e.target.value))} className="w-full accent-cyan-600" />
        </label>
        <label className="text-xs font-bold text-slate-700">Делитель: {divisor}
          <input type="range" min="2" max="12" value={divisor} onChange={(e) => setDivisor(Number(e.target.value))} className="w-full accent-cyan-600" />
        </label>
      </div>
      <div className="mt-3 rounded-xl bg-cyan-50 border border-cyan-200 p-4 text-center">
        <div className="text-xl sm:text-2xl font-extrabold text-cyan-950">{dividend} : {divisor} = {quotient} (ост. {remainder})</div>
        <div className="mt-2 text-sm font-bold text-slate-700">Проверка: {divisor} · {quotient} + {remainder} = {dividend}</div>
        <div className="mt-1 text-xs text-cyan-800">{remainder} меньше {divisor} — правило остатка соблюдено: 0 ≤ r &lt; b.</div>
      </div>
      <div className="mt-2 text-xs text-slate-600">Представь, что {dividend} предметов нужно разложить поровну в {divisor} коробок: в каждой будет по {quotient}, останется {remainder}.</div>
    </div>
  );
}

function LabPlaceAndRound({ defaultMode = 'place', initialNum = 3468 }) {
  const [mode, setMode] = useState(defaultMode);
  const [num, setNum] = useState(initialNum);
  const [roundTarget, setRoundTarget] = useState(100); // 10, 100, 1000

  const clamped = Math.max(0, Math.min(999999, num));
  const digits = String(clamped).padStart(6, '0').split('').map(Number);
  const placeNames = ['Сот. тыс.', 'Дес. тыс.', 'Ед. тыс.', 'Сотни', 'Десятки', 'Единицы'];
  const placeVals = [100000, 10000, 1000, 100, 10, 1];

  const adjustDigit = (idx, delta) => {
    sfx.click();
    const next = clamped + delta * placeVals[idx];
    if (next >= 0 && next <= 999999) setNum(next);
  };

  // Расчёт округления
  const roundedVal = Math.round(clamped / roundTarget) * roundTarget;
  const checkDigit = Math.floor((clamped % roundTarget) / (roundTarget / 10));
  const goesUp = checkDigit >= 5;

  const expandedParts = digits
    .map((d, i) => (d > 0 ? fmtNum(d * placeVals[i]) : null))
    .filter(Boolean);

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-purple-200/80 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-purple-100 text-purple-700">
            <Layers className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">
              Лаборатория разрядов и округления
            </h4>
            <p className="text-xs text-slate-500">Меняй цифры в разрядах или исследуй правило округления</p>
          </div>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
          <button
            onClick={() => { sfx.click(); setMode('place'); }}
            className={`px-3 py-1.5 rounded-lg transition ${mode === 'place' ? 'bg-white text-purple-700 shadow-sm' : 'text-slate-600'}`}
          >
            Разряды
          </button>
          <button
            onClick={() => { sfx.click(); setMode('round'); }}
            className={`px-3 py-1.5 rounded-lg transition ${mode === 'round' ? 'bg-white text-purple-700 shadow-sm' : 'text-slate-600'}`}
          >
            Горка округления
          </button>
        </div>
      </div>

      {/* Табло разрядов */}
      <div className="grid grid-cols-6 gap-1.5 sm:gap-2.5 mb-4">
        {digits.map((d, idx) => {
          const isThousands = idx < 3;
          return (
            <div
              key={idx}
              className={`flex flex-col items-center p-2 rounded-xl border ${
                isThousands ? 'bg-indigo-50/70 border-indigo-200' : 'bg-emerald-50/70 border-emerald-200'
              }`}
            >
              <span className="text-[10px] sm:text-xs font-medium text-slate-500 text-center leading-tight mb-1">
                {placeNames[idx]}
              </span>
              <button
                onClick={() => adjustDigit(idx, 1)}
                className="w-7 h-6 flex items-center justify-center rounded-md bg-white hover:bg-purple-100 text-slate-700 font-bold text-sm border border-slate-200 transition"
                aria-label="Увеличить разряд"
              >
                +
              </button>
              <div className="my-1.5 text-xl sm:text-2xl font-extrabold text-slate-800 font-mono">
                {d}
              </div>
              <button
                onClick={() => adjustDigit(idx, -1)}
                className="w-7 h-6 flex items-center justify-center rounded-md bg-white hover:bg-purple-100 text-slate-700 font-bold text-sm border border-slate-200 transition"
                aria-label="Уменьшить разряд"
              >
                −
              </button>
            </div>
          );
        })}
      </div>

      {mode === 'place' ? (
        <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3 text-sm">
          <div className="text-xs font-semibold text-amber-800 uppercase tracking-wide mb-1">
            Сумма разрядных слагаемых:
          </div>
          <div className="font-mono font-bold text-slate-800 text-base sm:text-lg break-words">
            {fmtNum(clamped)} = {expandedParts.length ? expandedParts.join(' + ') : '0'}
          </div>
        </div>
      ) : (
        <div className="bg-purple-50/70 border border-purple-200 rounded-xl p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-purple-900">Округлить до:</span>
            <div className="flex gap-1.5">
              {[10, 100, 1000].map((t) => (
                <button
                  key={t}
                  onClick={() => { sfx.click(); setRoundTarget(t); }}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    roundTarget === t ? 'bg-purple-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  {t === 10 ? 'Десятков (10)' : t === 100 ? 'Сотен (100)' : 'Тысяч (1000)'}
                </button>
              ))}
            </div>
          </div>

          {/* Визуальная горка округления */}
          <div className="relative bg-white rounded-xl p-3 border border-purple-100">
            <svg viewBox="0 0 360 95" className="w-full h-24 overflow-visible">
              {/* Дуга горки */}
              <path
                d="M 20 80 Q 180 5 340 80"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Пунктир вершины */}
              <line x1="180" y1="12" x2="180" y2="85" stroke="#94A3B8" strokeDasharray="4 4" strokeWidth="1.5" />
              <text x="115" y="22" fontSize="10" fill="#64748B" textAnchor="middle">0–4 назад</text>
              <text x="245" y="22" fontSize="10" fill="#7C3AED" fontWeight="bold" textAnchor="middle">5–9 вперёд</text>

              {/* Точки цифр 0..9 */}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => {
                const t = digit / 9;
                const x = 25 + t * 310;
                const y = 80 - 4 * 52 * t * (1 - t);
                const active = digit === checkDigit;
                return (
                  <g key={digit}>
                    <circle
                      cx={x}
                      cy={y}
                      r={active ? 13 : 8}
                      fill={active ? (goesUp ? '#8B5CF6' : '#F59E0B') : '#E2E8F0'}
                    />
                    <text
                      x={x}
                      y={y + 4}
                      fontSize={active ? '12' : '9'}
                      fontWeight="bold"
                      fill={active ? '#FFFFFF' : '#475569'}
                      textAnchor="middle"
                    >
                      {digit}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="text-center text-sm font-medium text-slate-700 mt-1">
              Смотрим на цифру <span className="font-bold text-purple-700">{checkDigit}</span>:{' '}
              {goesUp ? 'она ≥ 5, перекатываемся вперёд!' : 'она ≤ 4, скатываемся назад!'}{' '}
              Результат: <span className="font-extrabold text-emerald-700 text-base">{fmtNum(roundedVal)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- ЛАБ 2: Чаши весов (Уравнения) ---
function LabBalanceScale() {
  // Уравнение вида: x + a = b  или  2x + a = b
  const [a, setA] = useState(15);
  const [xVal, setXVal] = useState(25);
  const [removedLeft, setRemovedLeft] = useState(0);
  const [removedRight, setRemovedRight] = useState(0);

  const totalRight = xVal + a;
  const currentLeft = xVal + (a - removedLeft);
  const currentRight = totalRight - removedRight;
  const tilt = Math.max(-14, Math.min(14, (currentRight - currentLeft) * 0.45));
  const solved = removedLeft === a && removedRight === a;

  const reset = (newX = randInt(12, 45), newA = randInt(8, 30)) => {
    sfx.click();
    setXVal(newX);
    setA(newA);
    setRemovedLeft(0);
    setRemovedRight(0);
  };

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-emerald-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
            <Scale className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">
              Лаборатория весов: Принцип уравнения
            </h4>
            <p className="text-xs text-slate-500">
              Сними гирьку {a} с ОБОИХ чаш, чтобы сохранить равновесие и узнать массу X!
            </p>
          </div>
        </div>
        <button
          onClick={() => reset()}
          className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Новый пример
        </button>
      </div>

      {/* SVG Весы */}
      <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80 mb-3">
        <svg viewBox="0 0 360 155" className="w-full h-36">
          {/* Основание и стойка */}
          <polygon points="150,145 210,145 190,130 170,130" fill="#64748B" />
          <rect x="176" y="45" width="8" height="88" rx="3" fill="#475569" />
          <circle cx="180" cy="45" r="7" fill="#10B981" />

          {/* Коромысло весов (поворачивается в зависимости от разницы масс) */}
          <g transform={`rotate(${tilt} 180 45)`} style={{ transition: 'transform 0.4s ease' }}>
            <rect x="65" y="42" width="230" height="6" rx="3" fill="#334155" />

            {/* Левая чаша */}
            <line x1="80" y1="45" x2="80" y2="85" stroke="#94A3B8" strokeWidth="2" />
            <path d="M 35 85 Q 80 100 125 85" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            {/* Гиря X */}
            <rect x="46" y="57" width="32" height="28" rx="6" fill="#8B5CF6" />
            <text x="62" y="76" fill="#FFF" fontSize="13" fontWeight="bold" textAnchor="middle">X</text>
            {/* Гиря a (если не снята) */}
            {removedLeft === 0 && (
              <g>
                <rect x="83" y="61" width="32" height="24" rx="5" fill="#F59E0B" />
                <text x="99" y="77" fill="#FFF" fontSize="12" fontWeight="bold" textAnchor="middle">{a}</text>
              </g>
            )}

            {/* Правая чаша */}
            <line x1="280" y1="45" x2="280" y2="85" stroke="#94A3B8" strokeWidth="2" />
            <path d="M 235 85 Q 280 100 325 85" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            {/* Гиря результата */}
            <rect x="245" y="57" width="34" height="28" rx="6" fill="#10B981" />
            <text x="262" y="76" fill="#FFF" fontSize="12" fontWeight="bold" textAnchor="middle">
              {removedRight > 0 ? totalRight - a : totalRight}
            </text>
          </g>
        </svg>
      </div>

      {/* Кнопки управления чашами */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
        <button
          onClick={() => { sfx.click(); setRemovedLeft(removedLeft ? 0 : a); }}
          className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
            removedLeft
              ? 'bg-amber-100 border-amber-300 text-amber-900'
              : 'bg-white hover:bg-amber-50 border-slate-200 text-slate-700'
          }`}
        >
          {removedLeft ? `Вернуть гирю ${a} на левую чашу` : `Убрать гирю ${a} с левой чаши`}
        </button>
        <button
          onClick={() => { sfx.click(); setRemovedRight(removedRight ? 0 : a); }}
          className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
            removedRight
              ? 'bg-amber-100 border-amber-300 text-amber-900'
              : 'bg-white hover:bg-amber-50 border-slate-200 text-slate-700'
          }`}
        >
          {removedRight ? `Вернуть ${a} с правой чаши` : `Убрать ${a} с правой чаши`}
        </button>
      </div>

      <div className={`p-3 rounded-xl text-center text-sm font-bold ${
        solved ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-700'
      }`}>
        {solved
          ? `Ура! Равновесие сохранено: x = ${totalRight} − ${a} = ${xVal}`
          : currentLeft === currentRight
          ? `Уравнение: x + ${a} = ${totalRight} (весы в равновесии)`
          : 'Внимание! Весы перекосились — убери одинаковую массу с обеих чаш!'}
      </div>
    </div>
  );
}

// --- ЛАБ 3: Прямоугольник (Периметр и Площадь) ---
function LabAreaRect() {
  const [a, setA] = useState(6);
  const [b, setB] = useState(4);

  const P = 2 * (a + b);
  const S = a * b;

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-sky-200 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-2 rounded-xl bg-sky-100 text-sky-700">
          <Grid className="w-5 h-5" />
        </span>
        <div>
          <h4 className="font-bold text-slate-800 text-sm sm:text-base">
            Конструктор прямоугольника: Периметр и Площадь
          </h4>
          <p className="text-xs text-slate-500">Двигай ползунки и посчитай единичные квадратики внутри</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 flex items-center justify-center min-h-[160px]">
          <svg viewBox="0 0 260 170" className="w-full max-w-[260px] h-40">
            {/* Сетка квадратиков a x b */}
            <g transform="translate(30, 20)">
              {Array.from({ length: b }).map((_, r) =>
                Array.from({ length: a }).map((__, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 18}
                    y={r * 18}
                    width="18"
                    height="18"
                    fill="#BAE6FD"
                    stroke="#0284C7"
                    strokeWidth="1"
                  />
                ))
              )}
              {/* Рамка периметра */}
              <rect
                x="0"
                y="0"
                width={a * 18}
                height={b * 18}
                fill="none"
                stroke="#F97316"
                strokeWidth="3"
              />
              <text x={(a * 18) / 2} y="-6" fontSize="11" fontWeight="bold" fill="#0369A1" textAnchor="middle">
                a = {a} см
              </text>
              <text x="-8" y={(b * 18) / 2 + 4} fontSize="11" fontWeight="bold" fill="#0369A1" textAnchor="end">
                b = {b}
              </text>
            </g>
          </svg>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Длина (a): {a} см</span>
            </div>
            <input
              type="range"
              min="2"
              max="11"
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Ширина (b): {b} см</span>
            </div>
            <input
              type="range"
              min="2"
              max="7"
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200">
              <div className="text-[11px] font-semibold text-orange-800">Периметр (рамка)</div>
              <div className="text-base font-extrabold text-orange-900">P = {P} см</div>
              <div className="text-[10px] text-orange-700">2 · ({a} + {b})</div>
            </div>
            <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200">
              <div className="text-[11px] font-semibold text-sky-800">Площадь (клетки)</div>
              <div className="text-base font-extrabold text-sky-900">S = {S} см²</div>
              <div className="text-[10px] text-sky-700">{a} · {b}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- ЛАБ 4: Площадь треугольника (достраивание до прямоугольника) ---
function LabTriangleArea() {
  const [base, setBase] = useState(8);
  const [height, setHeight] = useState(5);
  const [showGhostRect, setShowGhostRect] = useState(true);

  const area = (base * height) / 2;
  const pxW = base * 20;
  const pxH = height * 20;

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-indigo-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
            <Triangle className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">
              Лаборатория площади треугольника
            </h4>
            <p className="text-xs text-slate-500">Смотри, почему треугольник равен половине прямоугольника!</p>
          </div>
        </div>
        <button
          onClick={() => { sfx.click(); setShowGhostRect(!showGhostRect); }}
          className="text-xs px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 font-bold border border-indigo-200"
        >
          {showGhostRect ? 'Скрыть прямоугольник' : 'Достроить до прямоугольника'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 flex items-center justify-center min-h-[175px]">
          <svg viewBox="0 0 260 175" className="w-full max-w-[260px] h-44">
            <g transform="translate(25, 25)">
              {showGhostRect && (
                <rect
                  x="0"
                  y="0"
                  width={pxW}
                  height={pxH}
                  fill="#E0E7FF"
                  fillOpacity="0.45"
                  stroke="#6366F1"
                  strokeDasharray="5 4"
                  strokeWidth="1.5"
                />
              )}
              {/* Сам треугольник */}
              <polygon
                points={`0,${pxH} ${pxW},${pxH} ${pxW * 0.4},0`}
                fill="#8B5CF6"
                fillOpacity="0.75"
                stroke="#5B21B6"
                strokeWidth="2.5"
              />
              {/* Высота h */}
              <line
                x1={pxW * 0.4}
                y1="0"
                x2={pxW * 0.4}
                y2={pxH}
                stroke="#F59E0B"
                strokeWidth="2.5"
                strokeDasharray="4 3"
              />
              <text x={pxW * 0.4 + 5} y={pxH / 2} fontSize="11" fontWeight="bold" fill="#B45309">
                h={height}
              </text>
              <text x={pxW / 2} y={pxH + 15} fontSize="11" fontWeight="bold" fill="#4338CA" textAnchor="middle">
                основание a = {base} см
              </text>
            </g>
          </svg>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Основание (a): {base} см</span>
            </div>
            <input
              type="range"
              min="4"
              max="10"
              value={base}
              onChange={(e) => setBase(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Высота (h): {height} см</span>
            </div>
            <input
              type="range"
              min="3"
              max="6"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
          <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-sm">
            <div className="text-xs text-indigo-700 font-semibold">
              Площадь прямоугольника: {base} · {height} = {base * height} см²
            </div>
            <div className="text-base font-extrabold text-indigo-950 mt-0.5">
              Площадь треугольника: ({base} · {height}) : 2 = {area} см²
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- ЛАБ 5: Объём (3D Изометрический кубоид) ---
function LabVolume3D() {
  const [a, setA] = useState(4);
  const [b, setB] = useState(3);
  const [c, setC] = useState(2);

  // Расчёт объёма и площади поверхности параллелепипеда
  const vol = a * b * c;
  const surfArea = 2 * (a * b + b * c + a * c);
  // Изометрическая проекция кубиков
  const u = 18;
  const iso = (x, y, z) => {
    const sx = 145 + (x - y) * u * 0.86;
    const sy = 125 + (x + y) * u * 0.48 - z * u * 0.85;
    return `${sx},${sy}`;
  };

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-teal-200 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-2 rounded-xl bg-teal-100 text-teal-700">
          <Box className="w-5 h-5" />
        </span>
        <div>
          <h4 className="font-bold text-slate-800 text-sm sm:text-base">
            3D-Лаборатория объёма (Параллелепипед)
          </h4>
          <p className="text-xs text-slate-500">Изменяй длину, ширину и высоту и считай кубики по 1 см³</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="bg-slate-50 rounded-xl p-2 border border-slate-200 flex items-center justify-center">
          <svg viewBox="0 0 290 235" className="w-full max-w-[290px] h-52">
            {/* Верхняя грань */}
            <polygon
              points={`${iso(0, 0, c)} ${iso(a, 0, c)} ${iso(a, b, c)} ${iso(0, b, c)}`}
              fill="#5EEAD4"
              stroke="#0F766E"
              strokeWidth="1.5"
            />
            {/* Левая грань */}
            <polygon
              points={`${iso(0, 0, 0)} ${iso(0, b, 0)} ${iso(0, b, c)} ${iso(0, 0, c)}`}
              fill="#2DD4BF"
              stroke="#0F766E"
              strokeWidth="1.5"
            />
            {/* Правая грань */}
            <polygon
              points={`${iso(0, b, 0)} ${iso(a, b, 0)} ${iso(a, b, c)} ${iso(0, b, c)}`}
              fill="#14B8A6"
              stroke="#0F766E"
              strokeWidth="1.5"
            />
            {/* Сетка деления на кубики по граням */}
            {Array.from({ length: a + 1 }).map((_, i) => (
              <g key={`x-${i}`}>
                <line x1={iso(i, 0, c).split(',')[0]} y1={iso(i, 0, c).split(',')[1]} x2={iso(i, b, c).split(',')[0]} y2={iso(i, b, c).split(',')[1]} stroke="#0F766E" strokeOpacity="0.45" />
                <line x1={iso(i, b, 0).split(',')[0]} y1={iso(i, b, 0).split(',')[1]} x2={iso(i, b, c).split(',')[0]} y2={iso(i, b, c).split(',')[1]} stroke="#0F766E" strokeOpacity="0.45" />
              </g>
            ))}
            {Array.from({ length: b + 1 }).map((_, j) => (
              <g key={`y-${j}`}>
                <line x1={iso(0, j, c).split(',')[0]} y1={iso(0, j, c).split(',')[1]} x2={iso(a, j, c).split(',')[0]} y2={iso(a, j, c).split(',')[1]} stroke="#0F766E" strokeOpacity="0.45" />
                <line x1={iso(0, j, 0).split(',')[0]} y1={iso(0, j, 0).split(',')[1]} x2={iso(0, j, c).split(',')[0]} y2={iso(0, j, c).split(',')[1]} stroke="#0F766E" strokeOpacity="0.45" />
              </g>
            ))}
            {Array.from({ length: c + 1 }).map((_, k) => (
              <g key={`z-${k}`}>
                <line x1={iso(0, 0, k).split(',')[0]} y1={iso(0, 0, k).split(',')[1]} x2={iso(0, b, k).split(',')[0]} y2={iso(0, b, k).split(',')[1]} stroke="#0F766E" strokeOpacity="0.45" />
                <line x1={iso(0, b, k).split(',')[0]} y1={iso(0, b, k).split(',')[1]} x2={iso(a, b, k).split(',')[0]} y2={iso(a, b, k).split(',')[1]} stroke="#0F766E" strokeOpacity="0.45" />
              </g>
            ))}
          </svg>
        </div>

        <div className="space-y-2.5">
          <div>
            <div className="text-xs font-bold text-slate-700">Длина (a): {a} см</div>
            <input type="range" min="1" max="6" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-700">Ширина (b): {b} см</div>
            <input type="range" min="1" max="5" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-700">Высота (c): {c} см</div>
            <input type="range" min="1" max="5" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 space-y-1">
            <div className="text-base font-extrabold text-teal-950">
              V = {a} · {b} · {c} = {vol} см³
            </div>
            <div className="text-xs font-bold text-teal-800">
              Площадь поверхности: S_пов = 2·({a}·{b} + {b}·{c} + {a}·{c}) = {surfArea} см²
            </div>
            <div className="text-[11px] text-teal-700">
              {a === b && b === c ? 'Это куб! V = a³' : `В 1 слое ${a * b} кубиков, всего ${c} сл.`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- ЛАБ 6: Задачи на движение (Анимированная трасса) ---
function LabMotionTrack() {
  const [mode, setMode] = useState('meet'); // meet | opposite | chase | lag
  const [v1, setV1] = useState(60);
  const [v2, setV2] = useState(40);
  const [startDist, setStartDist] = useState(300);
  const [time, setTime] = useState(0); // часы 0..3
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setTime((prev) => {
        if (prev >= 3) {
          setRunning(false);
          return 3;
        }
        return +(prev + 0.05).toFixed(2);
      });
    }, 60);
    return () => clearInterval(id);
  }, [running]);

  const changeMode = (m) => {
    sfx.click();
    setMode(m);
    setTime(0);
    setRunning(false);
  };

  // Единая модель: отображаемые координаты и числовое расстояние
  // рассчитываются из тех же скоростей, времени и начального интервала.
  let pos1 = 15, pos2 = 85, dist = startDist, formulaText = '';
  let effV1 = v1;
  let effV2 = v2;

  if (mode === 'meet') {
    const relativeSpeed = effV1 + effV2;
    const meetingTime = startDist / relativeSpeed;
    const effectiveTime = Math.min(time, meetingTime);
    const travelled1 = effV1 * effectiveTime;
    const travelled2 = effV2 * effectiveTime;
    dist = Math.max(0, startDist - travelled1 - travelled2);
    pos1 = 10 + Math.min(1, travelled1 / startDist) * 80;
    pos2 = 90 - Math.min(1, travelled2 / startDist) * 80;
    formulaText = `v сбл. = ${effV1} + ${effV2} = ${relativeSpeed} км/ч`;
  } else if (mode === 'opposite') {
    const relativeSpeed = effV1 + effV2;
    const totalTravel = relativeSpeed * time;
    const progress = Math.min(1, time / 3);
    pos1 = 50 - (effV1 / relativeSpeed) * 80 * progress;
    pos2 = 50 + (effV2 / relativeSpeed) * 80 * progress;
    dist = Math.round(totalTravel);
    formulaText = `v удаления = ${effV1} + ${effV2} = ${relativeSpeed} км/ч`;
  } else if (mode === 'chase') {
    // Вдогонку: первый объект догоняет второй; скорость первого всегда выше.
    effV1 = Math.max(v1, v2 + 5);
    effV2 = Math.min(v2, effV1 - 5);
    const relativeSpeed = effV1 - effV2;
    dist = Math.max(0, startDist - relativeSpeed * time);
    pos1 = 12 + (time / 3) * 20;
    pos2 = pos1 + (dist / startDist) * 60;
    formulaText = `v сближения = ${effV1} − ${effV2} = ${relativeSpeed} км/ч`;
  } else {
    // С отставанием: объекты едут в одну сторону, передний движется быстрее.
    const fast = Math.max(v1, v2);
    const slow = Math.min(v1, v2);
    // Первая машина слева едет медленнее, вторая справа — быстрее.
    effV1 = slow;
    effV2 = fast;
    const relativeSpeed = fast - slow;
    dist = startDist + relativeSpeed * time;
    pos1 = 15 + (time / 3) * 15;
    pos2 = pos1 + 25 + Math.min(37, (relativeSpeed * time / Math.max(1, startDist)) * 37);
    formulaText = `v удаления = ${fast} − ${slow} = ${relativeSpeed} км/ч`;
  }
  pos1 = Math.max(4, Math.min(92, pos1));
  pos2 = Math.max(4, Math.min(92, pos2));

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-amber-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-amber-100 text-amber-700">
            <Car className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">
              Интерактивная трасса движения
            </h4>
            <p className="text-xs text-slate-500">Выбери тип движения и нажми «Пуск»</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          <button
            onClick={() => { sfx.click(); if (time >= 3) setTime(0); setRunning(!running); }}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 shadow-sm"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {running ? 'Пауза' : 'Пуск'}
          </button>
          <button
            onClick={() => { sfx.click(); setRunning(false); setTime(0); }}
            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
          >
            Сброс
          </button>
        </div>
      </div>

      {/* Переключатель 4 типов движения */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mb-3 text-xs font-bold">
        {[
          { id: 'meet', label: 'Навстречу (→ ←)' },
          { id: 'opposite', label: 'В разные стороны (← →)' },
          { id: 'chase', label: 'Вдогонку (→ →)' },
          { id: 'lag', label: 'С отставанием (→  →)' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => changeMode(item.id)}
            className={`py-2 px-2 rounded-xl border transition ${
              mode === item.id
                ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Дорога */}
      <div className="relative h-24 bg-slate-800 rounded-xl overflow-hidden mb-3 px-4 flex items-center border-2 border-slate-700">
        {/* Разметка */}
        <div className="w-full border-t-2 border-dashed border-amber-300/70" />
        {/* Машина 1 */}
        <div
          style={{ left: `${Math.min(92, Math.max(4, pos1))}%` }}
          className="absolute top-2.5 -translate-x-1/2 flex flex-col items-center transition-all duration-75"
        >
          <span className="px-1.5 py-0.5 rounded bg-rose-500 text-white text-[10px] font-bold mb-0.5">
            {effV1} км/ч {mode === 'opposite' ? '←' : '→'}
          </span>
          <div className="w-7 h-4 rounded bg-rose-500 border border-white shadow" />
        </div>
        {/* Машина 2 */}
        <div
          style={{ left: `${Math.min(92, Math.max(4, pos2))}%` }}
          className="absolute bottom-2.5 -translate-x-1/2 flex flex-col items-center transition-all duration-75"
        >
          <div className="w-7 h-4 rounded bg-sky-400 border border-white shadow" />
          <span className="px-1.5 py-0.5 rounded bg-sky-500 text-white text-[10px] font-bold mt-0.5">
            {mode === 'meet' ? '←' : '→'} {effV2} км/ч
          </span>
        </div>
      </div>

      {/* Ползунки скоростей и начального расстояния */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
        <div>
          <div className="text-[11px] font-bold text-rose-700">Скорость v₁: {effV1} км/ч</div>
          <input type="range" min="30" max="110" step="5" value={v1} onChange={(e) => { setRunning(false); setTime(0); setV1(Number(e.target.value)); }} className="w-full accent-rose-500" />
        </div>
        <div>
          <div className="text-[11px] font-bold text-sky-700">Скорость v₂: {effV2} км/ч</div>
          <input type="range" min="20" max="90" step="5" value={v2} onChange={(e) => { setRunning(false); setTime(0); setV2(Number(e.target.value)); }} className="w-full accent-sky-500" />
        </div>
        <div>
          <div className="text-[11px] font-bold text-slate-700">Нач. путь S: {startDist} км</div>
          <input type="range" min="150" max="450" step="30" value={startDist} onChange={(e) => { setRunning(false); setTime(0); setStartDist(Number(e.target.value)); }} className="w-full accent-amber-500" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs bg-amber-50/80 p-3 rounded-xl border border-amber-200">
        <div>
          <span className="text-slate-500">Время в пути:</span>
          <div className="font-extrabold text-slate-800 text-sm">{time.toFixed(1)} ч</div>
        </div>
        <div>
          <span className="text-slate-500">Скорость сбл./уд.:</span>
          <div className="font-extrabold text-amber-900 text-sm">{formulaText}</div>
        </div>
        <div>
          <span className="text-slate-500">Расстояние между ними:</span>
          <div className="font-extrabold text-emerald-700 text-sm">{dist} км</div>
        </div>
      </div>
    </div>
  );
}

// --- ЛАБ 7: Сетка 10x10 (Проценты, скидки и НДС 12%) ---
function LabPercentGrid() {
  const [pct, setPct] = useState(12);
  const [baseSum, setBaseSum] = useState(100000);

  const partVal = Math.round((baseSum * pct) / 100);

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-pink-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-pink-100 text-pink-700">
            <Percent className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">
              Матрица процентов 10×10 и калькулятор НДС
            </h4>
            <p className="text-xs text-slate-500">1 клетка = 1% (одна сотая часть числа)</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {[
            { label: 'НДС 12%', v: 12 },
            { label: 'Скидка 25%', v: 25 },
            { label: 'Половина 50%', v: 50 }
          ].map((p) => (
            <button
              key={p.v}
              onClick={() => { sfx.click(); setPct(p.v); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                pct === p.v ? 'bg-pink-600 text-white' : 'bg-pink-50 text-pink-800 border border-pink-200'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* Сетка 10x10 */}
        <div className="grid grid-cols-10 gap-1 p-2.5 bg-slate-50 rounded-xl border border-slate-200 max-w-[240px] mx-auto w-full">
          {Array.from({ length: 100 }).map((_, idx) => {
            const filled = idx < pct;
            return (
              <button
                key={idx}
                onClick={() => { sfx.click(); setPct(idx + 1); }}
                className={`aspect-square rounded-[3px] transition-colors ${
                  filled ? 'bg-pink-500' : 'bg-slate-200 hover:bg-pink-200'
                }`}
                title={`${idx + 1}%`}
              />
            );
          })}
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Выбрано процентов: {pct}% ({pct}/100)</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              value={pct}
              onChange={(e) => setPct(Number(e.target.value))}
              className="w-full accent-pink-600"
            />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-700 mb-1">
              Сумма покупки: {fmtNum(baseSum)} сум
            </div>
            <div className="flex gap-1.5">
              {[50000, 100000, 250000].map((s) => (
                <button
                  key={s}
                  onClick={() => { sfx.click(); setBaseSum(s); }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                    baseSum === s ? 'bg-slate-800 text-white' : 'bg-white text-slate-700'
                  }`}
                >
                  {fmtNum(s)}
                </button>
              ))}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-pink-50 border border-pink-200 text-xs sm:text-sm">
            <div>1% от {fmtNum(baseSum)} = <b>{fmtNum(baseSum / 100)} сум</b></div>
            <div className="font-extrabold text-pink-900 text-base mt-0.5">
              {pct}% = {fmtNum(partVal)} сум
            </div>
            {pct === 12 && (
              <div className="text-xs text-pink-700 mt-1">
                Итого с НДС 12%: <b>{fmtNum(baseSum + partVal)} сум</b>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- ЛАБ 8: Обыкновенные дроби (Визуальные полоски сложения) ---
function LabFractions() {
  const [n1, setN1] = useState(1);
  const [d1, setD1] = useState(2);
  const [n2, setN2] = useState(1);
  const [d2, setD2] = useState(4);

  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const lcm = (d1 * d2) / gcd(d1, d2);
  const m1 = lcm / d1;
  const m2 = lcm / d2;
  const sumNum = n1 * m1 + n2 * m2;
  const commonDiv = gcd(sumNum, lcm);
  const simpNum = sumNum / commonDiv;
  const simpDen = lcm / commonDiv;

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-violet-200 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-2 rounded-xl bg-violet-100 text-violet-700">
          <PieChart className="w-5 h-5" />
        </span>
        <div>
          <h4 className="font-bold text-slate-800 text-sm sm:text-base">
            Лаборатория дробей: Общий знаменатель
          </h4>
          <p className="text-xs text-slate-500">Складывай доли и смотри, как они приводятся к одинаковым кусочкам</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
        <div className="p-3 rounded-xl bg-violet-50/70 border border-violet-200">
          <div className="text-xs font-bold text-violet-900 mb-1.5">Первая дробь: {n1}/{d1}</div>
          <div className="flex gap-2 mb-2">
            <select value={n1} onChange={(e) => setN1(Number(e.target.value))} className="px-2 py-1 rounded bg-white border text-xs font-bold">
              {[1, 2, 3, 4, 5].filter((v) => v < d1).map((v) => <option key={v} value={v}>Числ: {v}</option>)}
            </select>
            <select value={d1} onChange={(e) => { const nd = Number(e.target.value); setD1(nd); if (n1 >= nd) setN1(1); }} className="px-2 py-1 rounded bg-white border text-xs font-bold">
              {[2, 3, 4, 5, 6].map((v) => <option key={v} value={v}>Знам: {v}</option>)}
            </select>
          </div>
          <div className="flex h-6 rounded-lg overflow-hidden border border-violet-400 bg-white">
            {Array.from({ length: d1 }).map((_, i) => (
              <div key={i} className={`flex-1 border-r last:border-r-0 border-violet-300 ${i < n1 ? 'bg-violet-500' : ''}`} />
            ))}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-200">
          <div className="text-xs font-bold text-sky-900 mb-1.5">Вторая дробь: {n2}/{d2}</div>
          <div className="flex gap-2 mb-2">
            <select value={n2} onChange={(e) => setN2(Number(e.target.value))} className="px-2 py-1 rounded bg-white border text-xs font-bold">
              {[1, 2, 3, 4, 5].filter((v) => v < d2).map((v) => <option key={v} value={v}>Числ: {v}</option>)}
            </select>
            <select value={d2} onChange={(e) => { const nd = Number(e.target.value); setD2(nd); if (n2 >= nd) setN2(1); }} className="px-2 py-1 rounded bg-white border text-xs font-bold">
              {[2, 3, 4, 5, 6].map((v) => <option key={v} value={v}>Знам: {v}</option>)}
            </select>
          </div>
          <div className="flex h-6 rounded-lg overflow-hidden border border-sky-400 bg-white">
            {Array.from({ length: d2 }).map((_, i) => (
              <div key={i} className={`flex-1 border-r last:border-r-0 border-sky-300 ${i < n2 ? 'bg-sky-500' : ''}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm">
        <div className="text-xs text-emerald-800 font-semibold mb-1">
          Общий знаменатель: {lcm} → {n1 * m1}/{lcm} + {n2 * m2}/{lcm}
        </div>
        <div className="font-extrabold text-emerald-950">
          Сумма: {sumNum}/{lcm} {commonDiv > 1 ? `= ${simpNum}/${simpDen}` : ''}
        </div>
      </div>
    </div>
  );
}

// --- ЛАБ 9: Среднее значение (Выравнивание столбиков) ---
function LabAverageBars() {
  const [bars, setBars] = useState([3, 8, 4, 9]);
  const [leveled, setLeveled] = useState(false);

  const avg = bars.reduce((a, b) => a + b, 0) / bars.length;

  const updateBar = (idx, delta) => {
    sfx.click();
    setLeveled(false);
    setBars((prev) => prev.map((v, i) => (i === idx ? Math.max(1, Math.min(10, v + delta)) : v)));
  };

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-cyan-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-cyan-100 text-cyan-700">
            <BarChart3 className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">
              Лаборатория среднего значения
            </h4>
            <p className="text-xs text-slate-500">Нажми «Выровнять», чтобы перелить высокие столбики в низкие!</p>
          </div>
        </div>
        <button
          onClick={() => { sfx.click(); setLeveled(!leveled); }}
          className="px-3 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold shadow-sm"
        >
          {leveled ? 'Показать исходные' : 'Выровнять (Найти среднее)'}
        </button>
      </div>

      <div className="relative bg-slate-50 rounded-xl p-4 border border-slate-200 mb-3">
        <div className="h-36 flex items-end justify-around gap-3 relative border-b-2 border-slate-300 pb-1">
          {/* Горизонтальная линия среднего */}
          <div
            style={{ bottom: `${(avg / 10) * 100}%` }}
            className="absolute left-0 right-0 border-t-2 border-dashed border-rose-500 pointer-events-none transition-all duration-300 z-10"
          >
            <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded -mt-5 inline-block">
              Среднее = {Number.isInteger(avg) ? avg : avg.toFixed(2)}
            </span>
          </div>

          {bars.map((val, idx) => {
            const hVal = leveled ? avg : val;
            return (
              <div key={idx} className="flex flex-col items-center flex-1 h-full justify-end">
                <span className="text-xs font-extrabold text-slate-700 mb-1">
                  {Number.isInteger(hVal) ? hVal : hVal.toFixed(1)}
                </span>
                <div
                  style={{ height: `${(hVal / 10) * 100}%` }}
                  className={`w-full max-w-[44px] rounded-t-lg transition-all duration-500 ${
                    leveled ? 'bg-emerald-500' : 'bg-cyan-500'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Кнопки +/- под столбиками */}
        <div className="flex justify-around gap-3 mt-2">
          {bars.map((_, idx) => (
            <div key={idx} className="flex gap-1">
              <button onClick={() => updateBar(idx, -1)} className="w-6 h-6 rounded bg-white border text-xs font-bold hover:bg-slate-100">−</button>
              <button onClick={() => updateBar(idx, 1)} className="w-6 h-6 rounded bg-white border text-xs font-bold hover:bg-slate-100">+</button>
            </div>
          ))}
        </div>
      </div>

      <div className="text-xs sm:text-sm text-center font-semibold text-slate-700">
        Сумма: ({bars.join(' + ')}) = <b>{bars.reduce((a, b) => a + b, 0)}</b> → Делим на <b>{bars.length}</b> ={' '}
        <span className="text-cyan-700 font-extrabold">{Number.isInteger(avg) ? avg : avg.toFixed(2)}</span>
      </div>
    </div>
  );
}

// --- ЛАБ 10: Углы, треугольник и четырёхугольники (Транспортир) ---
function LabAnglesProtractor({ mode = 'angles' }) {
  const [alpha, setAlpha] = useState(65);
  const [beta, setBeta] = useState(55);

  const supp = 180 - alpha;
  const gamma = 180 - alpha - beta;
  const rad = (alpha * Math.PI) / 180;
  const rayX = 150 + 95 * Math.cos(rad);
  const rayY = 120 - 95 * Math.sin(rad);

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-orange-200 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-2 rounded-xl bg-orange-100 text-orange-700">
          <Compass className="w-5 h-5" />
        </span>
        <div>
          <h4 className="font-bold text-slate-800 text-sm sm:text-base">
            {mode === 'tri'
              ? 'Лаборатория углов треугольника (Сумма = 180°)'
              : mode === 'quad'
              ? 'Лаборатория параллелограмма (Соседние = 180°)'
              : 'Интерактивный транспортир: Смежные углы (180°)'}
          </h4>
          <p className="text-xs text-slate-500">Двигай ползунок угла и наблюдай, как меняются остальные углы</p>
        </div>
      </div>

      {mode === 'angles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="bg-slate-50 rounded-xl p-2 border border-slate-200 flex justify-center">
            <svg viewBox="0 0 300 140" className="w-full max-w-[300px] h-36">
              {/* Полукруг транспортира */}
              <path d="M 55 120 A 95 95 0 0 1 245 120" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
              {/* Прямая линия (180°) */}
              <line x1="30" y1="120" x2="270" y2="120" stroke="#334155" strokeWidth="3" />
              {/* Подвижный луч */}
              <line x1="150" y1="120" x2={rayX} y2={rayY} stroke="#EA580C" strokeWidth="3" />
              <circle cx="150" cy="120" r="4" fill="#EA580C" />
              <text x="150" y="135" fontSize="11" fontWeight="bold" fill="#64748B" textAnchor="middle">
                180° (развёрнутый угол)
              </text>
            </svg>
          </div>
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-700">
              Угол α: {alpha}° —{' '}
              <span className="text-orange-700">
                {alpha < 90 ? 'острый (< 90°)' : alpha === 90 ? 'прямой (= 90°)' : alpha < 180 ? 'тупой (> 90°)' : 'развёрнутый (180°)'}
              </span>
            </div>
            <input type="range" min="15" max="180" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full accent-orange-600" />
            <div className="p-3 rounded-xl bg-orange-50 border border-orange-200 text-sm">
              <div>Смежный угол β = 180° − {alpha}° = <b className="text-sky-700">{supp}°</b></div>
              <div className="text-xs text-slate-600 mt-1">Проверка: {alpha}° + {supp}° = 180°</div>
            </div>
          </div>
        </div>
      )}

      {mode === 'tri' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div className="text-xs font-bold text-slate-700">Угол A: {alpha}°</div>
              <input type="range" min="25" max="110" value={alpha} onChange={(e) => { const next = Number(e.target.value); setAlpha(next); setBeta((current) => Math.min(current, 155 - next)); }} className="w-full accent-orange-600" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-700">Угол B: {beta}°</div>
              <input type="range" min="25" max={155 - alpha} value={Math.min(beta, 155 - alpha)} onChange={(e) => setBeta(Number(e.target.value))} className="w-full accent-orange-600" />
            </div>
          </div>
          <div className="p-3 rounded-xl bg-orange-50 border border-orange-200 text-sm flex flex-wrap justify-between items-center gap-2">
            <span>∠A = <b>{alpha}°</b>, ∠B = <b>{beta}°</b></span>
            <span className="font-extrabold text-orange-900">
              ∠C = 180° − ({alpha}° + {beta}°) = {gamma}°
            </span>
          </div>
        </div>
      )}

      {mode === 'quad' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="bg-slate-50 rounded-xl p-2 border border-slate-200 flex justify-center">
            <svg viewBox="0 0 260 130" className="w-full max-w-[260px] h-32">
              <polygon points="40,105 180,105 220,25 80,25" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2.5" />
              <text x="58" y="96" fontSize="11" fontWeight="bold" fill="#EA580C">{alpha}°</text>
              <text x="162" y="96" fontSize="11" fontWeight="bold" fill="#0284C7">{supp}°</text>
              <text x="192" y="42" fontSize="11" fontWeight="bold" fill="#EA580C">{alpha}°</text>
              <text x="86" y="42" fontSize="11" fontWeight="bold" fill="#0284C7">{supp}°</text>
            </svg>
          </div>
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-700">Острый угол параллелограмма: {alpha}°</div>
            <input type="range" min="35" max="85" value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full accent-orange-600" />
            <div className="p-3 rounded-xl bg-orange-50 border border-orange-200 text-sm">
              <div>Противоположный угол тоже <b>{alpha}°</b></div>
              <div>Соседние тупые углы: 180° − {alpha}° = <b className="text-sky-700">{supp}°</b></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- ЛАБ 11: Магический треугольник формул (Работа, Стоимость, Норма) ---
function LabMagicTriangle({ mode = 'cost' }) {
  const [hidden, setHidden] = useState('top'); // top | left | right

  const configs = {
    cost: {
      title: 'Треугольник стоимости (C = p · n)',
      top: { label: 'Стоимость (C)', short: 'C' },
      left: { label: 'Цена (p)', short: 'p' },
      right: { label: 'Кол-во (n)', short: 'n' }
    },
    work: {
      title: 'Треугольник формул работы (A = p · t)',
      top: { label: 'Работа (A)', short: 'A' },
      left: { label: 'Производительность (p)', short: 'p' },
      right: { label: 'Время (t)', short: 't' }
    },
    rate: {
      title: 'Треугольник нормы (Общее = Норма · Кол-во)',
      top: { label: 'Общее', short: 'Всего' },
      left: { label: 'Норма', short: 'Норма' },
      right: { label: 'Кол-во', short: 'Кол-во' }
    }
  };
  const cfg = configs[mode] || configs.cost;

  const getRule = () => {
    if (hidden === 'top') return `Чтобы найти ${cfg.top.label}, умножаем: ${cfg.left.short} × ${cfg.right.short}`;
    if (hidden === 'left') return `Чтобы найти ${cfg.left.label}, делим: ${cfg.top.short} ÷ ${cfg.right.short}`;
    return `Чтобы найти ${cfg.right.label}, делим: ${cfg.top.short} ÷ ${cfg.left.short}`;
  };

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-purple-200 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="p-2 rounded-xl bg-purple-100 text-purple-700">
          <Sparkles className="w-5 h-5" />
        </span>
        <div>
          <h4 className="font-bold text-slate-800 text-sm sm:text-base">{cfg.title}</h4>
          <p className="text-xs text-slate-500">Нажми на величину, которую нужно найти, чтобы закрыть её!</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-around gap-4">
        <div className="relative w-56 h-44">
          <svg viewBox="0 0 220 175" className="w-full h-full">
            <polygon points="110,12 15,162 205,162" fill="#F3E8FF" stroke="#7E22CE" strokeWidth="3" />
            <line x1="62" y1="88" x2="158" y2="88" stroke="#7E22CE" strokeWidth="2.5" />
            <line x1="110" y1="88" x2="110" y2="162" stroke="#7E22CE" strokeWidth="2.5" />
            <text x="110" y="132" fontSize="16" fontWeight="bold" fill="#7E22CE" textAnchor="middle">×</text>
            <text x="65" y="82" fontSize="14" fontWeight="bold" fill="#7E22CE">÷</text>
            <text x="148" y="82" fontSize="14" fontWeight="bold" fill="#7E22CE">÷</text>
          </svg>

          <button
            onClick={() => { sfx.click(); setHidden('top'); }}
            className={`absolute top-7 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg text-xs font-extrabold transition ${
              hidden === 'top' ? 'bg-amber-400 text-slate-900 shadow scale-105' : 'bg-white text-purple-900 border border-purple-300'
            }`}
          >
            {hidden === 'top' ? '❓ Найти' : cfg.top.short}
          </button>

          <button
            onClick={() => { sfx.click(); setHidden('left'); }}
            className={`absolute bottom-5 left-6 px-2.5 py-1 rounded-lg text-xs font-extrabold transition ${
              hidden === 'left' ? 'bg-amber-400 text-slate-900 shadow scale-105' : 'bg-white text-purple-900 border border-purple-300'
            }`}
          >
            {hidden === 'left' ? '❓' : cfg.left.short}
          </button>

          <button
            onClick={() => { sfx.click(); setHidden('right'); }}
            className={`absolute bottom-5 right-6 px-2.5 py-1 rounded-lg text-xs font-extrabold transition ${
              hidden === 'right' ? 'bg-amber-400 text-slate-900 shadow scale-105' : 'bg-white text-purple-900 border border-purple-300'
            }`}
          >
            {hidden === 'right' ? '❓' : cfg.right.short}
          </button>
        </div>

        <div className="flex-1 bg-purple-50 border border-purple-200 rounded-xl p-3.5 text-sm font-bold text-purple-950">
          {getRule()}
        </div>
      </div>
    </div>
  );
}

// --- ЛАБ 12: Порядок действий (Интерактивный разбор шагов) ---
function LabOrderOfOps() {
  const [step, setStep] = useState(0);
  // Пример: 120 - 15 * (12 - 8)
  const steps = [
    { desc: 'Исходное выражение: 120 − 15 · (12 − 8)', highlight: 'Сначала ищем скобки!' },
    { desc: 'Шаг ① (в скобках): 12 − 8 = 4 → получаем 120 − 15 · 4', highlight: 'Теперь умножение сильнее вычитания!' },
    { desc: 'Шаг ② (умножение): 15 · 4 = 60 → получаем 120 − 60', highlight: 'Осталось последнее действие!' },
    { desc: 'Шаг ③ (вычитание): 120 − 60 = 60. Ответ: 60!', highlight: 'Готово!' }
  ];

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-indigo-200 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
            <Calculator className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">Пошаговый навигатор действий</h4>
            <p className="text-xs text-slate-500">Нажимай «Следующий шаг», чтобы увидеть порядок вычислений</p>
          </div>
        </div>
        <button
          onClick={() => { sfx.click(); setStep((s) => (s + 1) % steps.length); }}
          className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold"
        >
          {step === steps.length - 1 ? 'Сначала' : 'Следующий шаг →'}
        </button>
      </div>
      <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200">
        <div className="font-mono font-extrabold text-indigo-950 text-base mb-1">{steps[step].desc}</div>
        <div className="text-xs font-semibold text-indigo-700">{steps[step].highlight}</div>
      </div>
    </div>
  );
}

// --- ЛАБ 13: Интерактивный тестер делимости ---
function LabDivisibility() {
  const [n, setN] = useState(360);
  const digitsSum = String(n).split('').reduce((acc, d) => acc + Number(d), 0);
  const rules = [
    { d: 2, ok: n % 2 === 0, reason: `оканчивается на ${n % 10} (чётное)` },
    { d: 3, ok: n % 3 === 0, reason: `сумма цифр ${digitsSum} ${n % 3 === 0 ? 'делится' : 'не делится'} на 3` },
    { d: 4, ok: n % 4 === 0, reason: `две посл. цифры (${String(n).slice(-2)})` },
    { d: 5, ok: n % 5 === 0, reason: `оканчивается на ${n % 10}` },
    { d: 9, ok: n % 9 === 0, reason: `сумма цифр ${digitsSum} ${n % 9 === 0 ? 'делится' : 'не делится'} на 9` },
    { d: 10, ok: n % 10 === 0, reason: `оканчивается на ${n % 10}` }
  ];

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-emerald-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="font-bold text-slate-800 text-sm sm:text-base">Рентген делимости числа</h4>
          <p className="text-xs text-slate-500">Введи любое число и мгновенно проверь признаки делимости</p>
        </div>
        <input
          type="number"
          min="1"
          max="999999"
          value={n}
          onChange={(e) => { const value = Number(e.target.value); if (Number.isFinite(value)) setN(Math.min(999999, Math.max(1, Math.floor(value)))); }}
          className="w-32 px-3 py-1.5 rounded-xl border-2 border-emerald-300 font-mono font-extrabold text-slate-800 text-right"
        />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {rules.map((r) => (
          <div
            key={r.d}
            className={`p-2.5 rounded-xl border text-xs ${
              r.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}
          >
            <div className="font-extrabold text-sm">
              На {r.d}: {r.ok ? 'ДА ✓' : 'НЕТ ✗'}
            </div>
            <div className="text-[11px] mt-0.5">{r.reason}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- ЛАБ 14: Сдвиг запятой в десятичных дробях ---
function LabDecimalShift() {
  const [base, setBase] = useState(3.45);
  const [mult, setMult] = useState(10); // 10, 100, 1000, 0.1, 0.01

  const result = Number((base * mult).toFixed(5));

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-blue-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="font-bold text-slate-800 text-sm sm:text-base">Тренажёр сдвига запятой</h4>
          <p className="text-xs text-slate-500">Смотри, в какую сторону прыгает запятая</p>
        </div>
        <div className="flex gap-1">
          {[3.45, 0.72, 12.8].map((v) => (
            <button
              key={v}
              onClick={() => { sfx.click(); setBase(v); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${base === v ? 'bg-blue-600 text-white' : 'bg-white'}`}
            >
              {String(v).replace('.', ',')}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {[
          { label: ': 100', m: 0.01 },
          { label: ': 10', m: 0.1 },
          { label: '· 10', m: 10 },
          { label: '· 100', m: 100 },
          { label: '· 1000', m: 1000 }
        ].map((op) => (
          <button
            key={op.label}
            onClick={() => { sfx.click(); setMult(op.m); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
              mult === op.m ? 'bg-amber-500 text-white border-amber-600' : 'bg-slate-50 text-slate-700'
            }`}
          >
            {op.label}
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-center">
        <div className="text-lg font-mono font-extrabold text-blue-950">
          {String(base).replace('.', ',')} {mult >= 1 ? `· ${mult}` : `: ${Math.round(1 / mult)}`} ={' '}
          <span className="text-emerald-700">{String(result).replace('.', ',')}</span>
        </div>
        <div className="text-xs text-blue-700 mt-1">
          {mult >= 1 ? 'Умножаем → запятая двигается ВПРАВО' : 'Делим → запятая двигается ВЛЕВО'}
        </div>
      </div>
    </div>
  );
}

// --- ЛАБ 15: Единицы измерения и Отношения ---
function LabUnitsAndRatio({ mode = 'units' }) {
  const [val, setVal] = useState(3);
  const [unitType, setUnitType] = useState('km'); // km | ton | hour
  const [rA, setRA] = useState(2);
  const [rB, setRB] = useState(3);
  const [totalPartsVal, setTotalPartsVal] = useState(50);

  if (mode === 'ratio') {
    const sumParts = rA + rB;
    const onePart = totalPartsVal / sumParts;
    return (
      <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-lime-200 shadow-sm">
        <h4 className="font-bold text-slate-800 text-sm sm:text-base mb-1">Лаборатория отношений ({rA} : {rB})</h4>
        <p className="text-xs text-slate-500 mb-3">Делим число {totalPartsVal} на части в отношении {rA} : {rB}</p>
        <div className="flex h-8 rounded-xl overflow-hidden border border-slate-300 mb-3 font-bold text-xs text-white">
          <div style={{ flex: rA }} className="bg-emerald-500 flex items-center justify-center">
            {rA} ч. = {Math.round(onePart * rA)}
          </div>
          <div style={{ flex: rB }} className="bg-amber-500 flex items-center justify-center">
            {rB} ч. = {Math.round(onePart * rB)}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 items-center justify-between text-xs">
          <div className="flex gap-1.5">
            {[
              { a: 2, b: 3, t: 50 },
              { a: 1, b: 4, t: 100 },
              { a: 3, b: 5, t: 80 }
            ].map((p, i) => (
              <button
                key={i}
                onClick={() => { sfx.click(); setRA(p.a); setRB(p.b); setTotalPartsVal(p.t); }}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-100 font-bold"
              >
                {p.t} в отн. {p.a}:{p.b}
              </button>
            ))}
          </div>
          <span className="font-bold text-slate-700">1 часть = {totalPartsVal} : {sumParts} = {onePart}</span>
        </div>
      </div>
    );
  }

  const conv = {
    km: { label: 'Километры в метры', mult: 1000, from: 'км', to: 'м' },
    ton: { label: 'Центнеры в килограммы', mult: 100, from: 'ц', to: 'кг' },
    hour: { label: 'Часы в минуты', mult: 60, from: 'ч', to: 'мин' }
  }[unitType];

  return (
    <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-emerald-200 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h4 className="font-bold text-slate-800 text-sm sm:text-base">Конвертер величин</h4>
        <div className="flex gap-1">
          {['km', 'ton', 'hour'].map((k) => (
            <button
              key={k}
              onClick={() => { sfx.click(); setUnitType(k); }}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold ${unitType === k ? 'bg-emerald-600 text-white' : 'bg-slate-100'}`}
            >
              {k === 'km' ? 'км → м' : k === 'ton' ? 'ц → кг' : 'ч → мин'}
            </button>
          ))}
        </div>
      </div>
      <input type="range" min="1" max="15" value={val} onChange={(e) => setVal(Number(e.target.value))} className="w-full accent-emerald-600 mb-2" />
      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-center font-extrabold text-emerald-950">
        {val} {conv.from} = {val} · {conv.mult} = {fmtNum(val * conv.mult)} {conv.to}
      </div>
    </div>
  );
}

// Диспетчер лабораторий для любой главы

// --- НОВАЯ ЛАБ (6 кл): Круг и окружность (C = 2πr, S = πr²) ---
function LabCircle() {
  const [r, setR] = useState(5);
  const [mode, setMode] = useState('full'); // 'full' | 'semi' | 'quarter'
  const pi = 3.14;
  const C = +(2 * pi * r).toFixed(2);
  const S = +(pi * r * r).toFixed(2);
  const area = mode === 'full' ? S : mode === 'semi' ? +(S / 2).toFixed(2) : +(S / 4).toFixed(2);
  const perim = mode === 'full' ? C : mode === 'semi' ? +(C / 2 + 2 * r).toFixed(2) : +(C / 4 + 2 * r).toFixed(2);
  const px = 22 + r * 6;

  return (
    <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-sky-200 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center">
            <PieChart className="w-4 h-4" />
          </div>
          <h4 className="font-extrabold text-slate-900 text-sm">Лаборатория: Круг и окружность (π ≈ 3,14)</h4>
        </div>
        <div className="inline-flex bg-slate-100 p-0.5 rounded-lg text-xs font-bold">
          {[['full', 'Круг'], ['semi', '½ круга'], ['quarter', '¼ круга']].map(([id, label]) => (
            <button
              key={id}
              onClick={() => { sfx.click(); setMode(id); }}
              className={`px-2.5 py-1 rounded-md transition ${mode === id ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-600'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="flex justify-center bg-sky-50/70 rounded-xl p-3 border border-sky-100">
          <svg viewBox="0 0 220 200" className="w-48 h-44">
            {mode === 'full' && (
              <circle cx="110" cy="100" r={px} fill="#bae6fd" stroke="#0284c7" strokeWidth="3" />
            )}
            {mode === 'semi' && (
              <path
                d={`M ${110 - px} 115 A ${px} ${px} 0 0 1 ${110 + px} 115 Z`}
                fill="#bae6fd" stroke="#0284c7" strokeWidth="3"
              />
            )}
            {mode === 'quarter' && (
              <path
                d={`M 60 155 L ${60 + px} 155 A ${px} ${px} 0 0 0 60 ${155 - px} Z`}
                fill="#bae6fd" stroke="#0284c7" strokeWidth="3"
              />
            )}
            {mode !== 'quarter' ? (
              <>
                <line x1="110" y1={mode === 'full' ? 100 : 115} x2={110 + px} y2={mode === 'full' ? 100 : 115} stroke="#e11d48" strokeWidth="2.5" strokeDasharray="5 3" />
                <circle cx="110" cy={mode === 'full' ? 100 : 115} r="3.5" fill="#e11d48" />
                <text x={110 + px / 2} y={(mode === 'full' ? 100 : 115) - 6} textAnchor="middle" className="text-[11px] font-bold fill-rose-600">r = {r}</text>
              </>
            ) : (
              <>
                <text x={60 + px / 2} y={170} textAnchor="middle" className="text-[11px] font-bold fill-rose-600">r = {r}</text>
              </>
            )}
          </svg>
        </div>

        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Радиус r</span>
              <span className="text-sky-700">{r} см (диаметр d = {2 * r} см)</span>
            </label>
            <input type="range" min="1" max="10" value={r} onChange={(e) => setR(Number(e.target.value))} className="w-full accent-sky-600" />
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-2.5">
              <div className="text-[10px] font-bold text-sky-700 uppercase">{mode === 'full' ? 'Длина C' : 'Периметр P'}</div>
              <div className="text-lg font-black text-slate-900">{String(perim).replace('.', ',')} см</div>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
              <div className="text-[10px] font-bold text-emerald-700 uppercase">Площадь S</div>
              <div className="text-lg font-black text-slate-900">{String(area).replace('.', ',')} см²</div>
            </div>
          </div>
          <p className="text-[11px] text-slate-600 font-semibold leading-snug">
            {mode === 'full' && `C = 2 · 3,14 · ${r} = ${String(C).replace('.', ',')} см; S = 3,14 · ${r}² = ${String(S).replace('.', ',')} см².`}
            {mode === 'semi' && `Половина окружности + диаметр: ${String(+(C/2).toFixed(2)).replace('.', ',')} + ${2*r} = ${String(perim).replace('.', ',')} см.`}
            {mode === 'quarter' && `Четверть окружности + 2 радиуса: ${String(+(C/4).toFixed(2)).replace('.', ',')} + ${2*r} = ${String(perim).replace('.', ',')} см.`}
          </p>
        </div>
      </div>
    </div>
  );
}

// --- НОВАЯ ЛАБ (7 кл. Алгебра): Числовая ось и целые числа ---
function LabNumberLine() {
  const [a, setA] = useState(-3);
  const [b, setB] = useState(5);
  const res = a + b;
  const toX = (v) => 110 + Math.max(-10, Math.min(10, v)) * 10;

  return (
    <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-violet-200 shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-violet-100 text-violet-600 flex items-center justify-center">
          <Scale className="w-4 h-4" />
        </div>
        <h4 className="font-extrabold text-slate-900 text-sm">Лаборатория: Числовая ось (сложение целых чисел)</h4>
      </div>

      <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
        <svg viewBox="0 0 220 68" className="w-full h-24">
          <line x1="6" y1="42" x2="214" y2="42" stroke="#334155" strokeWidth="2" />
          {Array.from({ length: 21 }, (_, idx) => idx - 10).map((n) => (
            <g key={n}>
              <line x1={toX(n)} y1="38" x2={toX(n)} y2="46" stroke={n === 0 ? '#0f172a' : '#94a3b8'} strokeWidth={n === 0 ? 2 : 1} />
              {n % 2 === 0 && (
                <text x={toX(n)} y="57" textAnchor="middle" className="text-[7px] font-bold fill-slate-600">{n}</text>
              )}
            </g>
          ))}
          <path
            d={`M ${toX(a)} 42 Q ${(toX(a) + toX(res)) / 2} ${b >= 0 ? 10 : 18} ${toX(res)} 42`}
            fill="none" stroke={b >= 0 ? '#16a34a' : '#e11d48'} strokeWidth="2.5" strokeDasharray="4 2"
          />
          <circle cx={toX(a)} cy="42" r="4" fill="#2563eb" />
          <circle cx={toX(res)} cy="42" r="4.5" fill={b >= 0 ? '#16a34a' : '#e11d48'} />
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
            <span>Старт (a)</span><span className="text-blue-600">{a}</span>
          </label>
          <input type="range" min="-8" max="8" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-blue-600" />
        </div>
        <div>
          <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
            <span>Сдвиг (b)</span><span className={b >= 0 ? 'text-emerald-600' : 'text-rose-600'}>{b >= 0 ? `+${b}` : b}</span>
          </label>
          <input type="range" min="-6" max="6" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-violet-600" />
        </div>
      </div>

      <div className="text-center bg-violet-50 border border-violet-200 rounded-xl p-2.5 font-black text-slate-900 text-base">
        ({a}) {b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`} = <span className="text-violet-700">{res}</span>
        <span className="block text-[11px] font-semibold text-slate-600 mt-0.5">|a| = {Math.abs(a)}, |b| = {Math.abs(b)}</span>
      </div>
    </div>
  );
}

// --- НОВАЯ ЛАБ (7 кл. Алгебра): График линейной функции y = kx + b ---
function LabLinearFunc() {
  const [k, setK] = useState(1);
  const [b, setB] = useState(2);
  const toX = (x) => 100 + x * 16;
  const toY = (y) => 100 - y * 16;
  const x1 = -6, x2 = 6;
  const y1 = k * x1 + b;
  const y2 = k * x2 + b;
  const xInt = k !== 0 ? +(-b / k).toFixed(2) : null;

  return (
    <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-indigo-200 shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
          <BarChart3 className="w-4 h-4" />
        </div>
        <h4 className="font-extrabold text-slate-900 text-sm">Лаборатория: Линейная функция y = kx + b</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="flex justify-center bg-slate-50 rounded-xl p-2 border border-slate-200">
          <svg viewBox="0 0 200 200" className="w-48 h-48">
            {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map((n) => (
              <g key={n}>
                <line x1={toX(n)} y1="10" x2={toX(n)} y2="190" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="10" y1={toY(n)} x2="190" y2={toY(n)} stroke="#e2e8f0" strokeWidth="1" />
              </g>
            ))}
            <line x1="10" y1="100" x2="190" y2="100" stroke="#475569" strokeWidth="1.5" />
            <line x1="100" y1="10" x2="100" y2="190" stroke="#475569" strokeWidth="1.5" />
            <line x1={toX(x1)} y1={toY(y1)} x2={toX(x2)} y2={toY(y2)} stroke="#4f46e5" strokeWidth="3" />
            <circle cx={toX(0)} cy={toY(b)} r="4" fill="#e11d48" />
            {xInt !== null && Math.abs(xInt) <= 5.5 && (
              <circle cx={toX(xInt)} cy={toY(0)} r="4" fill="#059669" />
            )}
            <text x="186" y="96" className="text-[8px] font-bold fill-slate-600">x</text>
            <text x="104" y="16" className="text-[8px] font-bold fill-slate-600">y</text>
          </svg>
        </div>

        <div className="space-y-3">
          <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-2.5 text-center font-black text-indigo-800 text-lg">
            y = {k === 1 ? 'x' : k === -1 ? '−x' : k === 0 ? '' : `${k}x`} {k === 0 ? b : b > 0 ? `+ ${b}` : b < 0 ? `− ${Math.abs(b)}` : ''}
          </div>
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Наклон (k)</span><span className="text-indigo-600">{k}</span>
            </label>
            <input type="range" min="-3" max="3" step="0.5" value={k} onChange={(e) => setK(Number(e.target.value))} className="w-full accent-indigo-600" />
          </div>
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Сдвиг по Oy (b)</span><span className="text-rose-600">{b}</span>
            </label>
            <input type="range" min="-4" max="4" step="1" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-rose-600" />
          </div>
          <div className="text-[11px] font-bold text-slate-600 space-y-0.5">
            <div>Пересечение с Oy: <span className="text-rose-600">(0; {b})</span></div>
            <div>Пересечение с Ox: <span className="text-emerald-600">{xInt !== null ? `(${String(xInt).replace('.', ',')}; 0)` : 'нет (параллельна Ox)'}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- НОВАЯ ЛАБ (7 кл. Геометрия): Параллельные прямые и секущая ---
function LabParallelAngles() {
  const [angle, setAngle] = useState(60);
  const supp = 180 - angle;
  const rad = (angle * Math.PI) / 180;
  const dx = Math.cos(rad) * 85;
  const dy = Math.sin(rad) * 85;

  return (
    <div className="bg-white/95 rounded-2xl p-4 sm:p-5 border border-teal-200 shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center">
          <Compass className="w-4 h-4" />
        </div>
        <h4 className="font-extrabold text-slate-900 text-sm">Лаборатория: Параллельные прямые и секущая</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
        <div className="flex justify-center bg-teal-50/50 rounded-xl p-2 border border-teal-100">
          <svg viewBox="0 0 220 140" className="w-full max-w-[240px] h-32">
            <line x1="15" y1="45" x2="205" y2="45" stroke="#0f766e" strokeWidth="3" />
            <line x1="15" y1="95" x2="205" y2="95" stroke="#0f766e" strokeWidth="3" />
            <line x1={110 - dx} y1={70 + dy} x2={110 + dx} y2={70 - dy} stroke="#e11d48" strokeWidth="2.5" />
            <text x="19" y="38" className="text-[9px] font-bold fill-teal-800">a</text>
            <text x="19" y="88" className="text-[9px] font-bold fill-teal-800">b (a ∥ b)</text>
            <text x="122" y="38" className="text-[9px] font-black fill-rose-600">{angle}°</text>
            <text x="95" y="38" className="text-[9px] font-black fill-amber-600">{supp}°</text>
            <text x="108" y="88" className="text-[9px] font-black fill-rose-600">{angle}°</text>
            <text x="81" y="88" className="text-[9px] font-black fill-amber-600">{supp}°</text>
          </svg>
        </div>

        <div className="space-y-3">
          <div>
            <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Угол наклона секущей</span><span className="text-rose-600">{angle}°</span>
            </label>
            <input type="range" min="30" max="150" value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-teal-600" />
          </div>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-2">
              <div className="text-[10px] font-bold text-rose-700 uppercase">Острый / соответств.</div>
              <div className="text-lg font-black text-rose-700">{angle}°</div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-2">
              <div className="text-[10px] font-bold text-amber-700 uppercase">Смежный / односторон.</div>
              <div className="text-lg font-black text-amber-700">{supp}°</div>
            </div>
          </div>
          <p className="text-[11px] font-semibold text-slate-600">
            Сумма односторонних углов всегда: {angle}° + {supp}° = 180°.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TopicLabRenderer({ topic }) {
  if (!topic) return null;
  switch (topic.labType) {
    case 'place_round':
      return <LabPlaceAndRound defaultMode={topic.labDefaultMode || 'place'} />;
    case 'order_lab':
      return <LabOrderOfOps />;
    case 'div_rem_lab':
      return <LabDivisionRemainder />;
    case 'divis_lab':
      return <LabDivisibility />;
    case 'balance_scale':
      return <LabBalanceScale />;
    case 'units_lab':
      return <LabUnitsAndRatio mode="units" />;
    case 'area_rect':
      return <LabAreaRect />;
    case 'motion_lab':
      return <LabMotionTrack />;
    case 'magic_triangle':
      return <LabMagicTriangle mode={topic.triangleMode || 'cost'} />;
    case 'fractions_lab':
      return <LabFractions />;
    case 'triangle_area_lab':
      return <LabTriangleArea />;
    case 'volume_lab':
      return <LabVolume3D />;
    case 'ratio_lab':
      return <LabUnitsAndRatio mode="ratio" />;
    case 'decimal_lab':
      return <LabDecimalShift />;
    case 'percent_lab':
      return <LabPercentGrid />;
    case 'average_lab':
      return <LabAverageBars />;
    case 'angles_lab':
      return <LabAnglesProtractor mode="angles" />;
    case 'tri_angles_lab':
      return <LabAnglesProtractor mode="tri" />;
    case 'quad_lab':
      return <LabAnglesProtractor mode="quad" />;
    case 'circle_lab':
      return <LabCircle />;
    case 'number_line_lab':
      return <LabNumberLine />;
    case 'linear_func_lab':
      return <LabLinearFunc />;
    case 'parallel_angles_lab':
      return <LabParallelAngles />;
    default:
      return <LabPlaceAndRound />;
  }
}
