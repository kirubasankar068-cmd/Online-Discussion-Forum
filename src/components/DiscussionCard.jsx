import { Link } from 'react-router-dom';
import {
  countCommentsAndReplies,
  formatDate,
  getInitials,
} from '../assets/formatUtils';

function DiscussionCard({ discussion, currentUser, onDelete }) {
  const isOwner = currentUser && currentUser.id === discussion.authorId;
  const totalReplies = countCommentsAndReplies(discussion.comments);

  const excerpt =
    discussion.content.length > 165
      ? `${discussion.content.slice(0, 165)}...`
      : discussion.content;

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this discussion?')) {
      onDelete(discussion.id);
    }
  };

  return (
    <article className="card card-hover">
      <div className="discussion-card-top">
        <span className="badge">{discussion.category}</span>
        <span className="discussion-date">
          Posted {formatDate(discussion.createdAt)}
          {discussion.updatedAt ? ' (edited)' : ''}
        </span>
      </div>

      <Link to={`/discussions/${discussion.id}`} className="discussion-title">
        {discussion.title}
      </Link>

      <p className="discussion-excerpt">{excerpt}</p>

      <div className="discussion-card-footer">
        <div className="author-info">
          <div className="avatar">{getInitials(discussion.authorName)}</div>
          <div>
            <span className="author-name">{discussion.authorName}</span>{' '}
            <span>@{discussion.authorUsername}</span>
          </div>
        </div>

        <div className="discussion-actions">
          <span className="comment-count-text">
            {totalReplies} {totalReplies === 1 ? 'reply' : 'replies'}
          </span>

          <Link
            to={`/discussions/${discussion.id}`}
            className="btn btn-secondary btn-sm"
          >
            View
          </Link>

          {isOwner && onDelete && (
            <>
              <Link
                to={`/edit/${discussion.id}`}
                className="btn btn-secondary btn-sm"
              >
                Edit
              </Link>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={handleDelete}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export default DiscussionCard;
