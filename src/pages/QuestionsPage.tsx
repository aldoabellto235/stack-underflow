import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useQuestions } from '../context/QuestionsContext';
import QuestionCard from '../components/QuestionCard';
import QuestionForm from '../components/QuestionForm';
import type { QuestionStatus } from '../types';

type Filter = 'all' | QuestionStatus;

export default function QuestionsPage() {
  const { user } = useAuth();
  const { questions, addQuestion } = useQuestions();
  const [filter, setFilter] = useState<Filter>('all');
  const [showForm, setShowForm] = useState(false);

  const filtered =
    filter === 'all' ? questions : questions.filter((q) => q.status === filter);

  const tabs: { label: string; value: Filter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Open', value: 'open' },
    { label: 'Answered', value: 'answered' },
    { label: 'Closed', value: 'closed' },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>Questions</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          Ask Question
        </button>
      </div>

      <div className="filter-tabs">
        {tabs.map((t) => (
          <button
            key={t.value}
            className={`tab ${filter === t.value ? 'active' : ''}`}
            onClick={() => setFilter(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="questions-list">
        {filtered.length === 0 ? (
          <p className="empty-state">No questions found.</p>
        ) : (
          filtered.map((q) => <QuestionCard key={q.id} question={q} />)
        )}
      </div>

      {showForm && (
        <QuestionForm
          onSubmit={(title, description) => {
            addQuestion(title, description, user!.username);
            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
