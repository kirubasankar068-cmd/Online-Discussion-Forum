import { useState } from 'react';
import { Link } from 'react-router-dom';
import DiscussionCard from '../components/DiscussionCard';
import { formatDate, getInitials } from '../assets/formatUtils';

function ProfilePage({
  currentUser,
  discussions,
  onDeletePost,
  onUpdateProfile,
}) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [name, setName] = useState(currentUser ? currentUser.name : '');
  const [bio, setBio] = useState(currentUser ? currentUser.bio || '' : '');
  const [savedMsg, setSavedMsg] = useState('');

  if (!currentUser) {
    return (
      <div className="card form-card empty-state">
        <h2>Your Profile</h2>
        <p>Please sign in to view your profile and personal discussions.</p>
        <Link to="/login" className="btn btn-primary">
          Go to Login
        </Link>
      </div>
    );
  }

  const userPosts = discussions.filter(
    (post) => post.authorId === currentUser.id
  );

  const userCommentsCount = discussions.reduce((total, post) => {
    const commentMatches = post.comments.filter(
      (c) => c.authorId === currentUser.id
    ).length;
    const replyMatches = post.comments.reduce(
      (sum, c) =>
        sum +
        (c.replies
          ? c.replies.filter((r) => r.authorId === currentUser.id).length
          : 0),
      0
    );
    return total + commentMatches + replyMatches;
  }, 0);

  const handleStartEdit = () => {
    setName(currentUser.name);
    setBio(currentUser.bio || '');
    setSavedMsg('');
    setIsEditingProfile(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onUpdateProfile({
      name: name.trim(),
      bio: bio.trim(),
    });
    setIsEditingProfile(false);
    setSavedMsg('Profile updated successfully.');
  };

  return (
    <div>
      {savedMsg && <div className="alert alert-success">{savedMsg}</div>}

      <section className="card profile-header-card">
        <div className="profile-identity">
          <div className="avatar avatar-lg">
            {getInitials(currentUser.name)}
          </div>
          <div className="profile-meta">
            <h1>{currentUser.name}</h1>
            <p className="profile-username">@{currentUser.username}</p>
            <p className="profile-bio">
              {currentUser.bio || 'No bio added yet.'}
            </p>
            <div className="profile-details-row">
              <span>Email: {currentUser.email}</span>
              <span>Joined: {formatDate(currentUser.joinedAt)}</span>
              <span>Posts: {userPosts.length}</span>
              <span>Comments &amp; Replies: {userCommentsCount}</span>
            </div>
          </div>
        </div>

        {!isEditingProfile && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleStartEdit}
          >
            Edit Profile
          </button>
        )}
      </section>

      {isEditingProfile && (
        <section className="card" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: '14px' }}>
            Edit Profile Information
          </h2>
          <form onSubmit={handleSaveProfile}>
            <div className="form-group">
              <label htmlFor="profile-name" className="form-label">
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="profile-bio" className="form-label">
                Bio
              </label>
              <textarea
                id="profile-bio"
                className="form-control"
                rows="3"
                placeholder="Write a short bio about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-sm">
                Save Profile
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setIsEditingProfile(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </section>
      )}

      <section>
        <div className="section-header">
          <div>
            <h2>Your Discussions ({userPosts.length})</h2>
            <p className="section-subtitle">
              Manage, edit, or delete the discussions you have created.
            </p>
          </div>
          <Link to="/create" className="btn btn-primary btn-sm">
            + Create Post
          </Link>
        </div>

        {userPosts.length === 0 ? (
          <div className="card empty-state">
            <p>You haven&apos;t created any discussions yet.</p>
            <Link to="/create" className="btn btn-primary btn-sm">
              Start Your First Discussion
            </Link>
          </div>
        ) : (
          <div className="discussion-list">
            {userPosts.map((post) => (
              <DiscussionCard
                key={post.id}
                discussion={post}
                currentUser={currentUser}
                onDelete={onDeletePost}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;
