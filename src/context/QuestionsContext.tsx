import { createContext, useContext, useState, ReactNode } from 'react';
import type { Question, QuestionStatus, Comment } from '../types';
import { seedQuestions } from '../data/seed';

interface QuestionsContextType {
  questions: Question[];
  addQuestion: (title: string, description: string, author: string) => void;
  updateQuestion: (id: string, title: string, description: string) => void;
  changeStatus: (id: string, status: QuestionStatus) => void;
  deleteQuestion: (id: string) => void;
  addComment: (questionId: string, text: string, author: string) => void;
  updateComment: (questionId: string, commentId: string, text: string) => void;
  deleteComment: (questionId: string, commentId: string) => void;
}

const QuestionsContext = createContext<QuestionsContextType | null>(null);

let nextId = 100;
let nextCommentId = 100;

export function QuestionsProvider({ children }: { children: ReactNode }) {
  const [questions, setQuestions] = useState<Question[]>(seedQuestions);

  const addQuestion = (title: string, description: string, author: string) => {
    const q: Question = {
      id: String(nextId++),
      title,
      description,
      status: 'open',
      author,
      createdAt: new Date().toISOString(),
      comments: [],
    };
    setQuestions((prev) => [q, ...prev]);
  };

  const updateQuestion = (id: string, title: string, description: string) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, title, description } : q))
    );
  };

  const changeStatus = (id: string, status: QuestionStatus) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status } : q))
    );
  };

  const deleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const addComment = (questionId: string, text: string, author: string) => {
    const comment: Comment = {
      id: String(nextCommentId++),
      text,
      author,
      createdAt: new Date().toISOString(),
    };
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? { ...q, comments: [...q.comments, comment] }
          : q
      )
    );
  };

  const updateComment = (questionId: string, commentId: string, text: string) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? {
              ...q,
              comments: q.comments.map((c) =>
                c.id === commentId ? { ...c, text } : c
              ),
            }
          : q
      )
    );
  };

  const deleteComment = (questionId: string, commentId: string) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? { ...q, comments: q.comments.filter((c) => c.id !== commentId) }
          : q
      )
    );
  };

  return (
    <QuestionsContext.Provider
      value={{ questions, addQuestion, updateQuestion, deleteQuestion, changeStatus, addComment, updateComment, deleteComment }}
    >
      {children}
    </QuestionsContext.Provider>
  );
}

export function useQuestions() {
  const ctx = useContext(QuestionsContext);
  if (!ctx) throw new Error('useQuestions must be used within QuestionsProvider');
  return ctx;
}
