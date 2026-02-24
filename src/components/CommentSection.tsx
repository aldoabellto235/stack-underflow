import { useState } from 'react';
import type { Comment } from '../types';
import { useAuth } from '../context/AuthContext';
import { useQuestions } from '../context/QuestionsContext';

interface Props {
  questionId: string;
  comments: Comment[];
}

export default function CommentSection({ questionId, comments }: Props) {
  const { user } = useAuth();
  const { addComment, updateComment, deleteComment } = useQuestions();
  const [newComment, setNewComment] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;
    addComment(questionId, newComment.trim(), user.username);
    setNewComment('');
  };

  const startEdit = (comment: Comment) => {
    setEditingId(comment.id);
    setEditText(comment.text);
  };

  const handleUpdate = (commentId: string) => {
    if (!editText.trim()) return;
    updateComment(questionId, commentId, editText.trim());
    setEditingId(null);
  };

  return (
    <div className="comments-section">
      <h3>{comments.length} Comment{comments.length !== 1 ? 's' : ''}</h3>

      {comments.map((c) => (
        <div key={c.id} className="comment">
          {editingId === c.id ? (
            <div className="comment-edit">
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                rows={3}
              />
              <div className="comment-edit-actions">
                <button className="btn btn-sm btn-primary" onClick={() => handleUpdate(c.id)}>
                  Save
                </button>
                <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="comment-text">{c.text}</p>
              <div className="comment-meta">
                <span>
                  <strong>{c.author}</strong> &middot;{' '}
                  {new Date(c.createdAt).toLocaleDateString()}
                </span>
                {user?.username === c.author && (
                  <div className="comment-actions">
                    <button className="btn-link" onClick={() => startEdit(c)}>
                      Edit
                    </button>
                    <button className="btn-link btn-link-danger" onClick={() => deleteComment(questionId, c.id)}>
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      ))}

      <form className="add-comment" onSubmit={handleAdd}>
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          rows={3}
        />
        <button type="submit" className="btn btn-primary btn-sm" disabled={!newComment.trim()}>
          Add Comment
        </button>
      </form>
    </div>
  );
}
