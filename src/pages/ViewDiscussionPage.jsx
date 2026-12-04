import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CommentItem from '../components/CommentItem';
import {
  countCommentsAndReplies,
  formatDate,
  getInitials,
} from '../assets/formatUtils';

function ViewDiscussionPage({
  discussions,
  currentUser,
  onDeletePost,
  onAddComment,
  onAddReply,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [commentText, setCommentText] = useState('');

  const discussion = discussions.find((post) => post.id === id);

  if (!discussion) {
    return (
      <div className="card empty-state">
        <h2>Discussion Not Found</h2>
        <p>This discussion may have been deleted or does not exist.</p>
        <Link to="/dashboard" className="btn btn-primary">
          Back to Discussions
        </Link>
      </div>
    );
  }

  const isOwner = currentUser && currentUser.id === discussion.authorId;
  const totalReplies = countCommentsAndReplies(discussion.comments);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this discussion?')) {
      onDeletePost(discussion.id);
      navigate('/dashboard');
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(discussion.id, trimmed);
    setCommentText('');
  };

  const handleReply = (commentId, replyText) => {
    onAddReply(discussion.id, commentId, replyText);
  };

  return (
    <div>
      <Link to="/dashboard" className="back-link">
        &larr; Back to Discussions
      </Link>

      <article className="card">
        <div className="discussion-card-top">
          <span className="badge">{discussion.category}</span>
          <span className="discussion-date">
            Posted {formatDate(discussion.createdAt)}
            {discussion.updatedAt
              ? ` • Edited ${formatDate(discussion.updatedAt)}`
              : ''}
          </span>
        </div>

        <h1 className="discussion-detail-title">{discussion.title}</h1>

        <div className="author-info">
          <div className="avatar">{getInitials(discussion.authorName)}</div>
          <div>
            <span className="author-name">{discussion.authorName}</span>{' '}
            <span>@{discussion.authorUsername}</span>
          </div>
        </div>

        <p className="discussion-detail-body">{discussion.content}</p>

        {isOwner && (
          <div className="discussion-card-footer">
            <span className="discussion-date">You authored this post</span>
            <div className="discussion-actions">
              <Link
                to={`/edit/${discussion.id}`}
                className="btn btn-secondary btn-sm"
              >
                Edit Post
              </Link>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={handleDelete}
              >
                Delete Post
              </button>
            </div>
          </div>
        )}
      </article>

      <section className="comments-section">
        <h3>Comments &amp; Replies ({totalReplies})</h3>

        {currentUser ? (
          <form
            onSubmit={handleCommentSubmit}
            className="card"
            style={{ marginBottom: '18px' }}
          >
            <div className="form-group">
              <label htmlFor="new-comment" className="form-label">
                Add a Comment
              </label>
              <textarea
                id="new-comment"
                className="form-control"
                rows="3"
                placeholder="Share your thoughts or reply to this discussion..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-sm">
              Post Comment
            </button>
          </form>
        ) : (
          <div className="alert alert-info">
            Please{' '}
            <Link to="/login" className="text-link">
              login
            </Link>{' '}
            to add a comment or reply.
          </div>
        )}

        {discussion.comments.length === 0 ? (
          <div className="card empty-state">
            <p style={{ marginBottom: 0 }}>
              No comments yet. Be the first to join the discussion!
            </p>
          </div>
        ) : (
          discussion.comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              currentUser={currentUser}
              onAddReply={handleReply}
            />
          ))
        )}
      </section>
    </div>
  );
}

export default ViewDiscussionPage;
