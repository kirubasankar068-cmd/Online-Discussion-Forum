import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CATEGORIES } from '../assets/sampleData';

const POST_CATEGORIES = CATEGORIES.filter((cat) => cat !== 'All');

function CreateDiscussionPage({
  currentUser,
  discussions,
  onCreatePost,
  onUpdatePost,
}) {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const existingPost = isEditing
    ? discussions.find((post) => post.id === id)
    : null;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(POST_CATEGORIES[0]);
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (isEditing && existingPost) {
      setTitle(existingPost.title);
      setCategory(existingPost.category);
      setContent(existingPost.content);
    }
  }, [isEditing, existingPost]);

  if (!currentUser) {
    return (
      <div className="card form-card empty-state">
        <h2>Login Required</h2>
        <p>You need to be logged in to create or edit a discussion.</p>
        <Link to="/login" className="btn btn-primary">
          Go to Login
        </Link>
      </div>
    );
  }

  if (isEditing && !existingPost) {
    return (
      <div className="card form-card empty-state">
        <h2>Discussion Not Found</h2>
        <p>The discussion you are trying to edit could not be found.</p>
        <Link to="/dashboard" className="btn btn-primary">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  if (isEditing && existingPost.authorId !== currentUser.id) {
    return (
      <div className="card form-card empty-state">
        <h2>Permission Denied</h2>
        <p>You can only edit discussions that you created.</p>
        <Link to={`/discussions/${existingPost.id}`} className="btn btn-primary">
          Back to Discussion
        </Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (trimmedTitle.length < 5) {
      setError('Title should be at least 5 characters long.');
      return;
    }

    if (trimmedContent.length < 10) {
      setError('Discussion details should be at least 10 characters long.');
      return;
    }

    if (isEditing) {
      onUpdatePost(existingPost.id, {
        title: trimmedTitle,
        category,
        content: trimmedContent,
      });
      navigate(`/discussions/${existingPost.id}`);
    } else {
      const newPostId = onCreatePost({
        title: trimmedTitle,
        category,
        content: trimmedContent,
      });
      navigate(`/discussions/${newPostId}`);
    }
  };

  return (
    <div className="card form-card-wide">
      <h1 className="form-title">
        {isEditing ? 'Edit Discussion' : 'Create New Discussion'}
      </h1>
      <p className="form-subtitle">
        {isEditing
          ? 'Update your discussion title, category, or content below.'
          : 'Share a topic, ask a question, or start a conversation with the community.'}
      </p>

      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="post-title" className="form-label">
            Discussion Title
          </label>
          <input
            id="post-title"
            type="text"
            className="form-control"
            placeholder="e.g. Tips for learning React Hooks effectively"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="post-category" className="form-label">
            Category
          </label>
          <select
            id="post-category"
            className="form-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {POST_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="post-content" className="form-label">
            Description
          </label>
          <textarea
            id="post-content"
            className="form-control"
            rows="6"
            placeholder="Write your thoughts, context, or question here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Save Changes' : 'Publish Discussion'}
          </button>
          <Link
            to={isEditing ? `/discussions/${existingPost.id}` : '/dashboard'}
            className="btn btn-secondary"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}

export default CreateDiscussionPage;
