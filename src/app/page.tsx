type Metric = { label: string; value: string; delta: string };
type Wearable = { name: string; connected: boolean; battery: string };
type TrainingSession = { day: string; session: string; intensity: "Low" | "Moderate" | "High" };
type Macro = { name: string; grams: number; target: number; color: string };

const metrics: Metric[] = [
  { label: "Heart Rate", value: "148 bpm", delta: "+4% vs last week" },
  { label: "Calories", value: "2,860 kcal", delta: "+190 today" },
  { label: "Sleep", value: "7h 24m", delta: "+32m recovered" },
  { label: "Steps", value: "14,320", delta: "91% daily goal" },
];

const wearables: Wearable[] = [
  { name: "Apple Watch", connected: true, battery: "78%" },
  { name: "Garmin", connected: true, battery: "63%" },
  { name: "Fitbit", connected: false, battery: "--" },
];

const weeklyLoad = [52, 68, 71, 59, 76, 82, 64];
const fatigueGrid = [
  ["Shoulders", 42],
  ["Chest", 31],
  ["Back", 74],
  ["Core", 52],
  ["Quads", 79],
  ["Hamstrings", 61],
  ["Calves", 38],
] as const;

const trainingPlan: TrainingSession[] = [
  { day: "Mon", session: "Power Intervals + Core", intensity: "High" },
  { day: "Tue", session: "Zone 2 Run", intensity: "Low" },
  { day: "Wed", session: "Upper Body Strength", intensity: "Moderate" },
  { day: "Thu", session: "Threshold Bike Session", intensity: "High" },
  { day: "Fri", session: "Mobility + Recovery", intensity: "Low" },
];

const macros: Macro[] = [
  { name: "Protein", grams: 152, target: 180, color: "bg-cyan-400" },
  { name: "Carbs", grams: 265, target: 320, color: "bg-indigo-400" },
  { name: "Fat", grams: 73, target: 80, color: "bg-emerald-400" },
];

function intensityColor(intensity: TrainingSession["intensity"]) {
  if (intensity === "High") return "text-rose-300 bg-rose-400/20";
  if (intensity === "Moderate") return "text-amber-300 bg-amber-400/20";
  return "text-emerald-300 bg-emerald-400/20";
}

function fatigueColor(value: number) {
  if (value > 70) return "bg-rose-500/80";
  if (value > 50) return "bg-amber-500/80";
  return "bg-emerald-500/80";
}

export default function Home() {
  const recoveryScore = 81;
  const readiness = "High Readiness";
  const totalCalories = 2860;
  const calorieGoal = 3200;

  return (
    <main className="mx-auto max-w-7xl p-6 md:p-10">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">APEX Athletic Performance</p>
          <h1 className="text-3xl font-semibold text-white md:text-4xl">Performance Command Center</h1>
        </div>
        <button className="rounded-full border border-cyan-300/50 bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:bg-cyan-500/30">
          Export Weekly Report
        </button>
      </header>

      <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <article key={metric.label} className="glass rounded-2xl p-4">
            <p className="text-sm text-slate-300">{metric.label}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
            <p className="mt-1 text-xs text-cyan-300">{metric.delta}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <article className="glass rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-medium text-white">Wearable Integrations (Simulated)</h2>
              <span className="text-xs text-slate-400">Live sync every 15 sec</span>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {wearables.map((device) => (
                <div key={device.name} className="rounded-xl border border-slate-700/80 bg-slate-900/70 p-3">
                  <p className="text-sm font-medium text-white">{device.name}</p>
                  <p className={`mt-2 text-xs ${device.connected ? "text-emerald-300" : "text-slate-400"}`}>
                    {device.connected ? "Connected" : "Disconnected"}
                  </p>
                  <p className="text-xs text-slate-400">Battery: {device.battery}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="glass rounded-2xl p-5">
            <h2 className="mb-4 text-lg font-medium text-white">Weekly Training Load</h2>
            <div className="flex h-40 items-end gap-2 rounded-xl border border-slate-700/80 bg-slate-950/70 p-4">
              {weeklyLoad.map((value, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-cyan-500 to-indigo-500"
                    style={{ height: `${value}%` }}
                  />
                  <span className="text-xs text-slate-400">{["M", "T", "W", "T", "F", "S", "S"][index]}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="glass rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-medium text-white">Training Calendar & Plans</h2>
              <button className="rounded-lg border border-slate-600 px-3 py-1 text-xs text-slate-200">+ Add Session</button>
            </div>
            <div className="space-y-2">
              {trainingPlan.map((item) => (
                <div key={item.day} className="flex items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/70 p-3">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-400">{item.day}</p>
                    <p className="text-sm text-white">{item.session}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs ${intensityColor(item.intensity)}`}>{item.intensity}</span>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="space-y-4">
          <article className="glass rounded-2xl p-5">
            <h2 className="text-lg font-medium text-white">Dynamic Recovery Score</h2>
            <div className="mt-4 rounded-xl border border-slate-700/80 bg-slate-950/70 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-slate-300">Today</span>
                <span className="text-xs text-emerald-300">{readiness}</span>
              </div>
              <div className="h-3 rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400" style={{ width: `${recoveryScore}%` }} />
              </div>
              <p className="mt-3 text-3xl font-semibold text-white">{recoveryScore}/100</p>
            </div>
          </article>

          <article className="glass rounded-2xl p-5">
            <h2 className="text-lg font-medium text-white">Muscle Fatigue Heatmap</h2>
            <div className="mt-3 space-y-2">
              {fatigueGrid.map(([muscle, value]) => (
                <div key={muscle}>
                  <div className="mb-1 flex justify-between text-xs text-slate-300">
                    <span>{muscle}</span>
                    <span>{value}% fatigue</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800">
                    <div className={`h-full rounded-full ${fatigueColor(value)}`} style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="glass rounded-2xl p-5">
            <h2 className="text-lg font-medium text-white">Nutrition & Macros</h2>
            <p className="mt-1 text-xs text-slate-400">
              {totalCalories} / {calorieGoal} kcal
            </p>
            <div className="mt-3 space-y-3">
              {macros.map((macro) => {
                const progress = (macro.grams / macro.target) * 100;
                return (
                  <div key={macro.name}>
                    <div className="mb-1 flex justify-between text-xs text-slate-300">
                      <span>{macro.name}</span>
                      <span>
                        {macro.grams}g / {macro.target}g
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <div className={`h-full rounded-full ${macro.color}`} style={{ width: `${Math.min(progress, 100)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="glass rounded-2xl p-5">
            <h2 className="text-lg font-medium text-white">AI Insights Engine</h2>
            <ul className="mt-3 space-y-3 text-sm text-slate-200">
              <li className="rounded-xl border border-cyan-600/30 bg-cyan-500/10 p-3">
                Increase tomorrow warmup by 12 min; elevated resting HR indicates higher injury risk.
              </li>
              <li className="rounded-xl border border-indigo-600/30 bg-indigo-500/10 p-3">
                Shift Friday run to low impact cycling to optimize readiness for Saturday intervals.
              </li>
              <li className="rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-3">
                Carbohydrate intake is 17% below target after high-load sessions; adjust post-workout meal.
              </li>
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
