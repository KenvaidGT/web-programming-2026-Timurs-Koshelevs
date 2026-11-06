import type { Deadline, LoadState } from "../types";
import DeadlineSection from "../components/DeadlineSection";

export interface DeadlinesPageProps {
  deadlines: LoadState<Deadline[]>;
  onRetry: () => void;
}

export default function DeadlinesPage({ deadlines, onRetry }: DeadlinesPageProps) {
  return <section className="mx-auto w-[min(100%-2.5rem,1180px)] py-[34px] pb-16"><DeadlineSection deadlines={deadlines} onRetry={onRetry} /></section>;
}
