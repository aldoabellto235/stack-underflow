import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useQuestions } from '../context/QuestionsContext';
import StatusBadge from '../components/StatusBadge';
import QuestionForm from '../components/QuestionForm';
import CommentSection from '../components/CommentSection';
import type { QuestionStatus } from '../types';

export default function QuestionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { questions, updateQuestion, deleteQuestion, changeStatus } = useQuestions();
  const [editing, setEditing] = useState(false);

  const question = questions.find((q) => q.id === id);

  if (!question) {
    return (
      <div className="not-found">
        <h2>Question not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Back to Questions
        </button>
      </div>
    );
  }

  const isOwner = user?.username === question.author;

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    changeStatus(question.id, e.target.value as QuestionStatus);
  };

  return (
    <div className="question-detail">
      <button className="btn-link back-link" onClick={() => navigate('/')}>
        &larr; Back to Questions
      </button>

      <div className="question-detail-header">
        <div className="question-detail-title-row">
          <h1>{question.title}</h1>
          <StatusBadge status={question.status} />
        </div>
        <div className="question-detail-meta">
          <span>
            Asked by <strong>{question.author}</strong> on{' '}
            {new Date(question.createdAt).toLocaleDateString()}
          </span>
          {isOwner && (
            <div className="owner-actions">
              <button className="btn btn-sm btn-secondary" onClick={() => setEditing(true)}>
                Edit
              </button>
              <button className="btn btn-sm btn-danger" onClick={() => { deleteQuestion(question.id); navigate('/'); }}>
                Delete
              </button>
              <select
                className="status-select"
                value={question.status}
                onChange={handleStatusChange}
              >
                <option value="open">Open</option>
                <option value="answered">Answered</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          )}
        </div>
      </div>

      <div className="question-body">
        <p>{question.description}</p>
      </div>

      <CommentSection questionId={question.id} comments={question.comments} />

      {editing && (
        <QuestionForm
          initialTitle={question.title}
          initialDescription={question.description}
          submitLabel="Save Changes"
          onSubmit={(title, description) => {
            updateQuestion(question.id, title, description);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      )}
    </div>
  );
}
