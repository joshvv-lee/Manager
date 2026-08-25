"use client";

import { useMemo, useState } from "react";
import {
  BarChart3,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  Circle,
  Clock3,
  ListTodo,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Sparkles,
  Tag,
} from "lucide-react";

type Status = "done" | "doing" | "waiting" | "todo";

type Activity = {
  id: number;
  type: "user" | "ai" | "system";
  text: string;
  time: string;
  status?: Status;
};

type Thread = {
  id: string;
  icon: string;
  prefix: string;
  name: string;
  preview: string;
  updatedAt: string;
  done: number;
  doing: number;
  waiting: number;
  activities: Activity[];
};

const seedThreads: Thread[] = [
  {
    id: "de",
    icon: "🤖",
    prefix: "DE",
    name: "Digital Employee",
    preview: "컨설팅 킥오프 준비",
    updatedAt: "10:32",
    done: 3,
    doing: 1,
    waiting: 1,
    activities: [
      { id: 1, type: "user", text: "컨설턴트 인원 확정했어", time: "09:08" },
      { id: 2, type: "ai", text: "[DE] 컨설턴트 인원 확정", time: "09:08", status: "done" },
      { id: 3, type: "user", text: "목요일 오전 10시에 킥오프하기로 했어", time: "10:31" },
      { id: 4, type: "ai", text: "[DE] 킥오프 일정 확정 · 목요일 10:00", time: "10:32", status: "done" },
      { id: 5, type: "system", text: "NEXT · 킥오프 아젠다 및 참석자 역할 정리", time: "" },
    ],
  },
  {
    id: "tde",
    icon: "🔐",
    prefix: "TDE",
    name: "Oracle TDE / OKV",
    preview: "개발환경 구성 요청 · 담당자 A",
    updatedAt: "어제",
    done: 2,
    doing: 0,
    waiting: 1,
    activities: [
      { id: 1, type: "user", text: "TDE·OKV 자산등록 완료", time: "09:11" },
      { id: 2, type: "ai", text: "[TDE] TDE·OKV 자산등록", time: "09:11", status: "done" },
      { id: 3, type: "user", text: "개발환경 구성 요청했어", time: "16:42" },
      { id: 4, type: "ai", text: "[TDE] 개발환경 구성 요청 완료", time: "16:42", status: "done" },
      { id: 5, type: "system", text: "WAITING · 개발환경 구성 완료 회신", time: "" },
    ],
  },
  {
    id: "idix",
    icon: "🗄️",
    prefix: "IDIX",
    name: "Data Platform",
    preview: "Data Catalog 이슈 해결",
    updatedAt: "어제",
    done: 1,
    doing: 0,
    waiting: 0,
    activities: [
      { id: 1, type: "user", text: "Data Catalog 이슈 해결했어", time: "17:23" },
      { id: 2, type: "ai", text: "[IDIX] Data Catalog 이슈 원인 확인 및 해결", time: "17:23", status: "done" },
    ],
  },
  {
    id: "tableau",
    icon: "📊",
    prefix: "TABLEAU",
    name: "Tableau / BI",
    preview: "재계약 투자심의 작성",
    updatedAt: "어제",
    done: 0,
    doing: 1,
    waiting: 0,
    activities: [
      { id: 1, type: "system", text: "DOING · 재계약 투자심의 작성", time: "" },
    ],
  },
  {
    id: "infra",
    icon: "🏢",
    prefix: "INFRA",
    name: "Infra / Data Center",
    preview: "케이블 포설 요청",
    updatedAt: "어제",
    done: 0,
    doing: 0,
    waiting: 1,
    activities: [
      { id: 1, type: "system", text: "TODO · 데이터센터 케이블 포설 요청", time: "" },
    ],
  },
];

const statusMeta: Record<Status, { label: string; icon: JSX.Element; className: string }> = {
  done: { label: "완료", icon: <CheckCircle2 size={14} />, className: "text-emerald-700 bg-emerald-50" },
  doing: { label: "진행", icon: <Clock3 size={14} />, className: "text-amber-700 bg-amber-50" },
  waiting: { label: "대기", icon: <Clock3 size={14} />, className: "text-sky-700 bg-sky-50" },
  todo: { label: "예정", icon: <Circle size={14} />, className: "text-slate-600 bg-slate-100" },
};

export default function Home() {
  const [threads, setThreads] = useState(seedThreads);
  const [selectedId, setSelectedId] = useState("de");
  const [mobileDetail, setMobileDetail] = useState(false);
  const [tab, setTab] = useState<"threads" | "today" | "timeline" | "review">("threads");
  const [input, setInput] = useState("");

  const selected = useMemo(
    () => threads.find((thread) => thread.id === selectedId) ?? threads[0],
    [threads, selectedId]
  );

  const totals = useMemo(() => {
    const done = threads.reduce((sum, t) => sum + t.done, 0);
    const doing = threads.reduce((sum, t) => sum + t.doing, 0);
    const waiting = threads.reduce((sum, t) => sum + t.waiting, 0);
    return { done, doing, waiting, total: done + doing + waiting };
  }, [threads]);

  function selectThread(id: string) {
    setSelectedId(id);
    setMobileDetail(true);
  }

  function addActivity() {
    const text = input.trim();
    if (!text) return;
    const now = new Intl.DateTimeFormat("ko-KR", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
    setThreads((prev) =>
      prev.map((thread) => {
        if (thread.id !== selected.id) return thread;
        return {
          ...thread,
          preview: text,
          updatedAt: "방금",
          activities: [
            ...thread.activities,
            { id: Date.now(), type: "user", text, time: now },
            {
              id: Date.now() + 1,
              type: "ai",
              text: `[${thread.prefix}] ${text}`,
              time: now,
              status: "doing",
            },
          ],
        };
      })
    );
    setInput("");
  }

  return (
    <main className="min-h-[100dvh] bg-[#eef1f5] text-[#202124] md:p-4">
      <div className="mx-auto flex h-[100dvh] max-w-[1440px] overflow-hidden bg-white md:h-[calc(100dvh-32px)] md:rounded-[28px] md:border md:border-black/5 md:shadow-2xl">
        <aside className={`${mobileDetail ? "hidden" : "flex"} w-full shrink-0 flex-col bg-white md:flex md:w-[360px] md:border-r md:border-black/5`}>
          <div className="flex h-20 items-center px-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-slate-400">Personal Work OS</p>
              <h1 className="mt-1 text-[22px] font-black tracking-tight">Work Threads</h1>
            </div>
            <button className="ml-auto grid h-10 w-10 place-items-center rounded-full bg-[#f3f5f7]" aria-label="새 스레드"><Plus size={19} /></button>
          </div>

          <div className="px-5">
            <div className="flex items-center gap-2 rounded-2xl bg-[#f5f6f8] px-3.5 py-3 text-sm text-slate-400">
              <Search size={17} />
              <input className="w-full bg-transparent outline-none placeholder:text-slate-400" placeholder="업무 스레드 검색" />
            </div>
          </div>

          <div className="mt-5 px-5">
            <div className="rounded-3xl bg-[#202124] p-4 text-white">
              <div className="flex items-center justify-between text-xs text-white/60">
                <span>오늘 진행상황</span>
                <span>{totals.total} | ✓{totals.done} | →{totals.waiting}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <Metric label="완료" value={totals.done} />
                <Metric label="진행" value={totals.doing} />
                <Metric label="대기" value={totals.waiting} />
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center px-5 text-[11px] font-bold uppercase tracking-[.13em] text-slate-400">
            <span>Threads</span>
            <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px]">{threads.length}</span>
            <MoreHorizontal className="ml-auto" size={17} />
          </div>

          <div className="mt-2 flex-1 overflow-y-auto px-3 pb-24 md:pb-4">
            {threads.map((thread) => (
              <button
                key={thread.id}
                onClick={() => selectThread(thread.id)}
                className={`mb-1 flex w-full gap-3 rounded-2xl p-3.5 text-left transition ${selected.id === thread.id ? "bg-[#f4f6f8]" : "hover:bg-[#f8f9fa]"}`}
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-xl shadow-sm ring-1 ring-black/5">{thread.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-[14px] font-extrabold">{thread.prefix} · {thread.name}</span>
                    <span className="ml-auto shrink-0 text-[10px] text-slate-400">{thread.updatedAt}</span>
                  </span>
                  <span className="mt-1 block truncate text-xs text-slate-500">{thread.preview}</span>
                  <span className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold">
                    <span className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">✓ {thread.done}</span>
                    {thread.doing > 0 && <span className="rounded-full bg-amber-50 px-2 py-1 text-amber-700">◐ {thread.doing}</span>}
                    {thread.waiting > 0 && <span className="rounded-full bg-sky-50 px-2 py-1 text-sky-700">→ {thread.waiting}</span>}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className={`${mobileDetail ? "flex" : "hidden"} min-w-0 flex-1 flex-col bg-[#f5f7f9] md:flex`}>
          <header className="flex h-20 shrink-0 items-center border-b border-black/5 bg-white px-4 md:px-6">
            <button onClick={() => setMobileDetail(false)} className="mr-2 rounded-full p-2 md:hidden" aria-label="목록으로"><ChevronLeft size={22} /></button>
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#f3f4f6] text-xl">{selected.icon}</div>
            <div className="ml-3 min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-[#202124] px-2 py-0.5 text-[10px] font-extrabold text-white">[{selected.prefix}]</span>
                <h2 className="truncate text-[15px] font-black">{selected.name}</h2>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">✓ {selected.done} 완료 · ◐ {selected.doing} 진행 · → {selected.waiting} 대기</p>
            </div>
            <button className="ml-auto rounded-full p-2.5 hover:bg-slate-100"><Search size={18} /></button>
            <button className="rounded-full p-2.5 hover:bg-slate-100"><MoreHorizontal size={19} /></button>
          </header>

          <div className="flex-1 overflow-y-auto px-3 py-6 sm:px-6 lg:px-12">
            <div className="mx-auto max-w-[760px]">
              <div className="mb-7 text-center"><span className="rounded-full bg-slate-200/80 px-3 py-1 text-[10px] font-medium text-slate-500">8월 25일</span></div>

              <div className="mb-5 flex max-w-[90%] items-start gap-2.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#202124] text-white"><Sparkles size={15} /></div>
                <div>
                  <p className="mb-1 text-[11px] font-bold text-slate-500">Work AI</p>
                  <div className="rounded-[5px_18px_18px_18px] bg-white px-4 py-3 text-[13px] leading-6 shadow-sm ring-1 ring-black/5">
                    이 방은 <b>[{selected.prefix}] {selected.name}</b> 업무 흐름을 기록해요. 편하게 한 일을 말하면 상태와 다음 액션을 정리합니다.
                  </div>
                </div>
              </div>

              {selected.activities.map((activity) => {
                if (activity.type === "system") {
                  return (
                    <div key={activity.id} className="my-4 flex justify-center">
                      <div className="flex items-center gap-2 rounded-full bg-slate-200/80 px-3 py-1.5 text-[10px] font-bold text-slate-600">
                        <Tag size={12} />{activity.text}
                      </div>
                    </div>
                  );
                }
                if (activity.type === "user") {
                  return (
                    <div key={activity.id} className="mb-4 ml-auto flex max-w-[86%] justify-end">
                      <div>
                        <div className="rounded-[18px_5px_18px_18px] bg-[#ffe46b] px-4 py-3 text-[13px] leading-6 shadow-sm">{activity.text}</div>
                        <p className="mt-1 text-right text-[9px] text-slate-400">{activity.time}</p>
                      </div>
                    </div>
                  );
                }
                return (
                  <div key={activity.id} className="mb-5 flex max-w-[90%] items-start gap-2.5">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#202124] text-white"><Sparkles size={15} /></div>
                    <div className="min-w-0">
                      <p className="mb-1 text-[11px] font-bold text-slate-500">Work AI</p>
                      <div className="rounded-[5px_18px_18px_18px] bg-white p-4 shadow-sm ring-1 ring-black/5">
                        <p className="text-[13px] font-bold leading-6">{activity.text}</p>
                        {activity.status && (
                          <div className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${statusMeta[activity.status].className}`}>
                            {statusMeta[activity.status].icon}{statusMeta[activity.status].label}
                          </div>
                        )}
                      </div>
                      <p className="mt-1 text-[9px] text-slate-400">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-black/5 bg-white px-3 py-3 sm:px-6">
            <div className="mx-auto max-w-[760px]">
              <div className="flex items-end gap-2 rounded-2xl bg-[#f4f6f8] p-2 ring-1 ring-black/5 focus-within:ring-[#e6cc4b]">
                <button className="mb-0.5 grid h-9 w-9 place-items-center rounded-xl text-slate-500 hover:bg-white" aria-label="추가"><Plus size={18} /></button>
                <textarea
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      addActivity();
                    }
                  }}
                  className="max-h-24 min-h-10 flex-1 resize-none bg-transparent py-2 text-[13px] leading-6 outline-none"
                  placeholder="오늘 한 일을 편하게 입력하세요..."
                />
                <button onClick={addActivity} disabled={!input.trim()} className="mb-0.5 grid h-9 w-9 place-items-center rounded-xl bg-[#202124] text-white disabled:bg-slate-300" aria-label="보내기"><Send size={16} /></button>
              </div>
              <p className="pt-2 text-center text-[9px] text-slate-400">Demo mode · 실제 업무 데이터와 비밀키는 저장하지 않습니다.</p>
            </div>
          </div>
        </section>

        <nav className="fixed inset-x-0 bottom-0 z-50 flex h-[68px] border-t border-black/5 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
          <NavButton icon={<MessageCircle size={19} />} label="Threads" active={tab === "threads"} onClick={() => { setTab("threads"); setMobileDetail(false); }} />
          <NavButton icon={<ListTodo size={19} />} label="Today" active={tab === "today"} onClick={() => setTab("today")} />
          <NavButton icon={<CalendarDays size={19} />} label="Timeline" active={tab === "timeline"} onClick={() => setTab("timeline")} />
          <NavButton icon={<BarChart3 size={19} />} label="Review" active={tab === "review"} onClick={() => setTab("review")} />
        </nav>
      </div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-white/10 p-3">
      <p className="text-[10px] text-white/55">{label}</p>
      <p className="mt-1 text-xl font-black">{value}</p>
    </div>
  );
}

function NavButton({ icon, label, active, onClick }: { icon: JSX.Element; label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`flex flex-1 flex-col items-center justify-center gap-1 text-[10px] font-bold ${active ? "text-[#202124]" : "text-slate-400"}`}>
      <span className={`grid h-8 w-12 place-items-center rounded-full ${active ? "bg-[#fff0a6]" : ""}`}>{icon}</span>
      {label}
    </button>
  );
}
