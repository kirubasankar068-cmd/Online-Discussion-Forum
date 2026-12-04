import { useState } from 'react';
import { Link } from 'react-router-dom';
import DiscussionCard from '../components/DiscussionCard';
import { CATEGORIES } from '../assets/sampleData';
import { countCommentsAndReplies } from '../assets/formatUtils';

function DashboardPage({ discussions, currentUser, onDeletePost }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const query = searchQuery.trim().toLowerCase();

  const filteredDiscussions = discussions
    .filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.authorName.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'most-discussed') {
        return (
          countCommentsAndReplies(b.comments) -
          countCommentsAndReplies(a.comments)
        );
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  return (
    <div>
      <div className="section-header">
        <div>
          <h1>Discussion Dashboard</h1>
          <p className="section-subtitle">
            Browse topics, search conversations, or start a new discussion.
          </p>
        </div>
        <Link to="/create" className="btn btn-primary">
          + New Discussion
        </Link>
      </div>

      <div className="dashboard-controls">
        <div className="search-row">
          <input
            type="search"
            className="search-input"
            placeholder="Search discussions by title, keyword, or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort discussions"
          >
            <option value="newest">Newest First</option>
            <option value="most-discussed">Most Discussed</option>
          </select>
        </div>

        <div className="category-pills">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`pill-btn ${
                selectedCategory === category ? 'active' : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredDiscussions.length === 0 ? (
        <div className="card empty-state">
          <p>No discussions match your search or selected category.</p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="discussion-list">
          {filteredDiscussions.map((discussion) => (
            <DiscussionCard
              key={discussion.id}
              discussion={discussion}
              currentUser={currentUser}
              onDelete={onDeletePost}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default DashboardPage;
