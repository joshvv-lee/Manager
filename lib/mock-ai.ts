export type ParsedSchedule = { title: string; date: string; dateLabel: string; startTime: string; endTime: string; agendas: string[]; tasks: string[] };

export function parseScheduleMock(input: string, now = new Date()): ParsedSchedule {
  const tomorrow = new Date(now); tomorrow.setDate(now.getDate() + (input.includes("내일") ? 1 : 0));
  const date = tomorrow.toISOString().slice(0, 10);
  const match = input.match(/(?:오후\s*)?(\d{1,2})시/); let hour = match ? Number(match[1]) : 14;
  if (input.includes("오후") && hour < 12) hour += 12;
  const duration = Number(input.match(/(\d+)시간/)?.[1] ?? 1);
  const firstLine = input.split(/\n|\./)[0].replace(/내일|오늘|오후\s*\d{1,2}시|오전\s*\d{1,2}시|\d+시간/g, "").trim();
  const topics = input.split(/\n|\./).slice(1).join(" ").split(/하고|와 |과 |,| 및 /).map(v => v.trim()).filter(Boolean);
  const title = firstLine || "새 일정";
  return { title, date, dateLabel: input.includes("내일") ? "내일" : "오늘", startTime: `${String(hour).padStart(2,"0")}:00`, endTime: `${String(hour + duration).padStart(2,"0")}:00`, agendas: topics.length ? topics.map(v => v.replace(/논의$/, "").trim()) : ["주요 안건 확인"], tasks: ["회의 자료 미리 검토하기", "논의 결과 정리 및 공유"] };
}
