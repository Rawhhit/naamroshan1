type Status = "yes" | "no" | "part";
const label: Record<Status, string> = { yes: "Mentioned", no: "Not mentioned", part: "Partly" };

export default function AnswerCard({
  engine, date, question, status, children,
}: { engine: string; date?: string; question: string; status: Status; children: React.ReactNode }) {
  return (
    <article className="answer" aria-label={`${engine} answer: ${label[status]}`}>
      <header>
        <span><b>{engine}</b>{date ? ` · asked ${date}` : ""}</span>
        <span className={`pill ${status}`}>{label[status]}</span>
      </header>
      <p className="q">“{question}”</p>
      <p className="a">{children}</p>
    </article>
  );
}
