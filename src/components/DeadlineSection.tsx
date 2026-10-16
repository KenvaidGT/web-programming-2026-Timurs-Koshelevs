import type { Deadline, LoadState } from "../types";
import DeadlineItem from "./DeadlineItem";
import { EmptyBox, ErrorBox, LoadingBox } from "./StateBox";
import SectionHeading from "./SectionHeading";

export interface DeadlineSectionProps {
  deadlines: LoadState<Deadline[]>;
  onRetry: () => void;
}

export default function DeadlineSection({ deadlines, onRetry }: DeadlineSectionProps) {
  let content;
  if (deadlines.status === "loading") content = <LoadingBox text="Loading deadlines…" />;
  else if (deadlines.status === "error") content = <ErrorBox message={deadlines.message} onRetry={onRetry} />;
  else if (deadlines.data.length === 0) content = <EmptyBox title="No upcoming deadlines." text="Check back later for new dates." />;
  else {
    const sorted = [...deadlines.data].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    content = sorted.map((deadline) => <DeadlineItem key={`${deadline.dueDate}-${deadline.title}`} deadline={deadline} />);
  }
  return <section className="rounded-[18px] border border-slate-200 bg-white p-6" id="deadlines"><SectionHeading eyebrow="DEADLINES" title="Coming up"><a className="mt-0 inline-block text-xs font-extrabold text-violet-600 hover:text-violet-800" href="#deadlines">See all</a></SectionHeading><div className="grid gap-1">{content}</div></section>;
}
