import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import CreateDiscussionPage from './pages/CreateDiscussionPage';
import ViewDiscussionPage from './pages/ViewDiscussionPage';
import ProfilePage from './pages/ProfilePage';
import { SAMPLE_DISCUSSIONS, SAMPLE_USERS } from './assets/sampleData';
import './App.css';

const STORAGE_KEYS = {
  users: 'forumhub_users',
  discussions: 'forumhub_discussions',
  currentUser: 'forumhub_current_user',
};

function readFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [users, setUsers] = useState(() =>
    readFromStorage(STORAGE_KEYS.users, SAMPLE_USERS)
  );
  const [discussions, setDiscussions] = useState(() =>
    readFromStorage(STORAGE_KEYS.discussions, SAMPLE_DISCUSSIONS)
  );
  const [currentUser, setCurrentUser] = useState(() =>
    readFromStorage(STORAGE_KEYS.currentUser, null)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.discussions, JSON.stringify(discussions));
  }, [discussions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
  }, [currentUser]);

  const handleLogin = (email, password) => {
    const matchedUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!matchedUser) {
      return { success: false, message: 'Invalid email or password.' };
    }

    setCurrentUser(matchedUser);
    return { success: true };
  };

  const handleRegister = ({ name, username, email, password, bio }) => {
    const emailExists = users.some(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (emailExists) {
      return {
        success: false,
        message: 'An account with this email already exists.',
      };
    }

    const usernameExists = users.some(
      (u) => u.username.toLowerCase() === username.toLowerCase()
    );
    if (usernameExists) {
      return { success: false, message: 'This username is already taken.' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name,
      username,
      email,
      password,
      bio: bio || 'Community member at ForumHub.',
      joinedAt: new Date().toISOString().split('T')[0],
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true };
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleCreatePost = ({ title, category, content }) => {
    const newId = `post-${Date.now()}`;
    const newPost = {
      id: newId,
      title,
      category,
      content,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorUsername: currentUser.username,
      createdAt: new Date().toISOString(),
      updatedAt: null,
      comments: [],
    };

    setDiscussions((prev) => [newPost, ...prev]);
    return newId;
  };

  const handleUpdatePost = (postId, { title, category, content }) => {
    setDiscussions((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              title,
              category,
              content,
              updatedAt: new Date().toISOString(),
            }
          : post
      )
    );
  };

  const handleDeletePost = (postId) => {
    setDiscussions((prev) => prev.filter((post) => post.id !== postId));
  };

  const handleAddComment = (postId, text) => {
    if (!currentUser) return;
    const newComment = {
      id: `c-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorUsername: currentUser.username,
      text,
      createdAt: new Date().toISOString(),
      replies: [],
    };

    setDiscussions((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
  };

  const handleAddReply = (postId, commentId, text) => {
    if (!currentUser) return;
    const newReply = {
      id: `r-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorUsername: currentUser.username,
      text,
      createdAt: new Date().toISOString(),
    };

    setDiscussions((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: post.comments.map((comment) =>
            comment.id === commentId
              ? { ...comment, replies: [...(comment.replies || []), newReply] }
              : comment
          ),
        };
      })
    );
  };

  const handleUpdateProfile = ({ name, bio }) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, name, bio };
    setCurrentUser(updatedUser);
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? updatedUser : u))
    );
    setDiscussions((prev) =>
      prev.map((post) => ({
        ...post,
        authorName: post.authorId === currentUser.id ? name : post.authorName,
        comments: post.comments.map((comment) => ({
          ...comment,
          authorName:
            comment.authorId === currentUser.id ? name : comment.authorName,
          replies: (comment.replies || []).map((reply) => ({
            ...reply,
            authorName:
              reply.authorId === currentUser.id ? name : reply.authorName,
          })),
        })),
      }))
    );
  };

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar currentUser={currentUser} onLogout={handleLogout} />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  discussions={discussions}
                  users={users}
                  currentUser={currentUser}
                />
              }
            />
            <Route
              path="/login"
              element={
                currentUser ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <LoginPage onLogin={handleLogin} />
                )
              }
            />
            <Route
              path="/register"
              element={
                currentUser ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <RegisterPage onRegister={handleRegister} />
                )
              }
            />
            <Route
              path="/dashboard"
              element={
                <DashboardPage
                  discussions={discussions}
                  currentUser={currentUser}
                  onDeletePost={handleDeletePost}
                />
              }
            />
            <Route
              path="/create"
              element={
                <CreateDiscussionPage
                  currentUser={currentUser}
                  discussions={discussions}
                  onCreatePost={handleCreatePost}
                  onUpdatePost={handleUpdatePost}
                />
              }
            />
            <Route
              path="/edit/:id"
              element={
                <CreateDiscussionPage
                  currentUser={currentUser}
                  discussions={discussions}
                  onCreatePost={handleCreatePost}
                  onUpdatePost={handleUpdatePost}
                />
              }
            />
            <Route
              path="/discussions/:id"
              element={
                <ViewDiscussionPage
                  discussions={discussions}
                  currentUser={currentUser}
                  onDeletePost={handleDeletePost}
                  onAddComment={handleAddComment}
                  onAddReply={handleAddReply}
                />
              }
            />
            <Route
              path="/profile"
              element={
                <ProfilePage
                  currentUser={currentUser}
                  discussions={discussions}
                  onDeletePost={handleDeletePost}
                  onUpdateProfile={handleUpdateProfile}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
