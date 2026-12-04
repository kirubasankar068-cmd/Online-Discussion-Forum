import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDate, getInitials } from '../assets/formatUtils';

function CommentItem({ comment, currentUser, onAddReply }) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleReplySubmit = (e) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (!trimmed) return;
    onAddReply(comment.id, trimmed);
    setReplyText('');
    setShowReplyForm(false);
  };

  return (
    <div className="comment-card">
      <div className="comment-header">
        <div className="author-info">
          <div className="avatar">{getInitials(comment.authorName)}</div>
          <div>
            <span className="author-name">{comment.authorName}</span>{' '}
            <span>@{comment.authorUsername}</span>
          </div>
        </div>
        <span className="discussion-date">{formatDate(comment.createdAt)}</span>
      </div>

      <p className="comment-text">{comment.text}</p>

      {currentUser ? (
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => setShowReplyForm((prev) => !prev)}
        >
          {showReplyForm ? 'Cancel Reply' : 'Reply'}
        </button>
      ) : (
        <Link to="/login" className="text-link" style={{ fontSize: '0.86rem' }}>
          Login to reply
        </Link>
      )}

      {showReplyForm && (
        <form onSubmit={handleReplySubmit} className="reply-form">
          <input
            type="text"
            className="form-control"
            placeholder="Write a reply..."
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary btn-sm">
            Post Reply
          </button>
        </form>
      )}

      {comment.replies && comment.replies.length > 0 && (
        <div className="reply-list">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="reply-item">
              <div className="comment-header">
                <div className="author-info">
                  <span className="author-name">{reply.authorName}</span>
                  <span>@{reply.authorUsername}</span>
                </div>
                <span className="discussion-date">
                  {formatDate(reply.createdAt)}
                </span>
              </div>
              <p className="comment-text" style={{ marginBottom: 0 }}>
                {reply.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CommentItem;
