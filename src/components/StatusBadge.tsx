import type { QuestionStatus } from '../types';

export default function StatusBadge({ status }: { status: QuestionStatus }) {
  return <span className={`badge badge-${status}`}>{status}</span>;
}
