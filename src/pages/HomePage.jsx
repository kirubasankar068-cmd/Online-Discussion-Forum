import { Link } from 'react-router-dom';
import DiscussionCard from '../components/DiscussionCard';
import { countCommentsAndReplies } from '../assets/formatUtils';

function HomePage({ discussions, users, currentUser }) {
  const recentDiscussions = [...discussions]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3);

  const totalReplies = discussions.reduce(
    (sum, post) => sum + countCommentsAndReplies(post.comments),
    0
  );

  return (
    <div>
      <section className="hero">
        <h1>Welcome to ForumHub</h1>
        <p>
          A friendly online discussion forum where developers, students, and
          curious minds ask questions, share ideas, and learn together.
        </p>
        <div className="hero-actions">
          <Link to="/dashboard" className="btn btn-primary">
            Explore Discussions
          </Link>
          {currentUser ? (
            <Link to="/create" className="btn btn-secondary">
              Start a Discussion
            </Link>
          ) : (
            <Link to="/register" className="btn btn-secondary">
              Join the Community
            </Link>
          )}
        </div>
      </section>

      <section className="stats-grid">
        <div className="card stat-card">
          <div className="stat-number">{discussions.length}</div>
          <div className="stat-label">Discussion Topics</div>
        </div>
        <div className="card stat-card">
          <div className="stat-number">{totalReplies}</div>
          <div className="stat-label">Comments &amp; Replies</div>
        </div>
        <div className="card stat-card">
          <div className="stat-number">{users.length}</div>
          <div className="stat-label">Community Members</div>
        </div>
      </section>

      <section>
        <div className="section-header">
          <div>
            <h2>Recent Discussions</h2>
            <p className="section-subtitle">
              Catch up on the latest conversations in the community.
            </p>
          </div>
          <Link to="/dashboard" className="btn btn-secondary btn-sm">
            View All Topics
          </Link>
        </div>

        <div className="discussion-list">
          {recentDiscussions.map((discussion) => (
            <DiscussionCard
              key={discussion.id}
              discussion={discussion}
              currentUser={currentUser}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
