import { Link } from 'react-router-dom';
import type { Question } from '../types';
import StatusBadge from './StatusBadge';

export default function QuestionCard({ question }: { question: Question }) {
  return (
    <Link to={`/questions/${question.id}`} className="question-card">
      <div className="question-card-header">
        <StatusBadge status={question.status} />
        <span className="comment-count">{question.comments.length} comments</span>
      </div>
      <h3 className="question-card-title">{question.title}</h3>
      <p className="question-card-desc">
        {question.description.length > 150
          ? question.description.slice(0, 150) + '...'
          : question.description}
      </p>
      <div className="question-card-meta">
        <span>Asked by <strong>{question.author}</strong></span>
        <span>{new Date(question.createdAt).toLocaleDateString()}</span>
      </div>
    </Link>
  );
}
