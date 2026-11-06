import type { Deadline, LoadState } from "../types";
import { Link } from "react-router";
import DeadlineItem from "./DeadlineItem";
import { EmptyBox, ErrorBox, LoadingBox } from "./StateBox";
import SectionHeading from "./SectionHeading";

export interface DeadlineSectionProps {
  deadlines: LoadState<Deadline[]>;
  onRetry: () => void;
  limit?: number;
}

export default function DeadlineSection({ deadlines, onRetry, limit }: DeadlineSectionProps) {
  let content;
  if (deadlines.status === "loading") content = <LoadingBox text="Loading deadlines…" />;
  else if (deadlines.status === "error") content = <ErrorBox message={deadlines.message} onRetry={onRetry} />;
  else if (deadlines.data.length === 0) content = <EmptyBox title="No upcoming deadlines." text="Check back later for new dates." />;
  else {
    const sorted = [...deadlines.data].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    const visible = limit === undefined ? sorted : sorted.slice(0, limit);
    content = visible.map((deadline) => <DeadlineItem key={`${deadline.dueDate}-${deadline.title}`} deadline={deadline} />);
  }
  return <section className="rounded-[18px] border border-slate-200 bg-white p-6" id="deadlines"><SectionHeading eyebrow="DEADLINES" title={limit === undefined ? "All deadlines" : "Coming up"}>{limit === undefined ? null : <Link className="mt-0 inline-block text-xs font-extrabold text-violet-600 hover:text-violet-800" to="/deadlines">See all</Link>}</SectionHeading><div className="grid gap-1">{content}</div></section>;
}
