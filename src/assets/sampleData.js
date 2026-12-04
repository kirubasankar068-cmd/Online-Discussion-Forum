export const CATEGORIES = [
  'All',
  'General',
  'Web Development',
  'React & JavaScript',
  'Career & Study',
  'UI/UX Design',
  'Questions & Help',
];

export const SAMPLE_USERS = [
  {
    id: 'user-1',
    name: 'Aarav Sharma',
    username: 'aarav_dev',
    email: 'aarav@example.com',
    password: 'password123',
    bio: 'Frontend developer exploring React, clean CSS, and accessible web interfaces.',
    joinedAt: '2025-09-15',
  },
  {
    id: 'user-2',
    name: 'Maya Patel',
    username: 'maya_ui',
    email: 'maya@example.com',
    password: 'password123',
    bio: 'UI/UX enthusiast who enjoys minimalist layouts and community discussions.',
    joinedAt: '2025-11-02',
  },
  {
    id: 'user-3',
    name: 'Liam Chen',
    username: 'liam_c',
    email: 'liam@example.com',
    password: 'password123',
    bio: 'Computer science student building full-stack hobby projects.',
    joinedAt: '2026-01-20',
  },
];

export const SAMPLE_DISCUSSIONS = [
  {
    id: 'post-1',
    title: 'Welcome to ForumHub — Introduce Yourself!',
    category: 'General',
    content:
      'Hello everyone! Welcome to our online discussion community. Feel free to share what you are currently learning, working on, or hoping to discuss here. Whether you are a beginner or experienced builder, we are glad to have you!',
    authorId: 'user-1',
    authorName: 'Aarav Sharma',
    authorUsername: 'aarav_dev',
    createdAt: '2026-11-28T09:30:00Z',
    updatedAt: null,
    comments: [
      {
        id: 'c-101',
        authorId: 'user-2',
        authorName: 'Maya Patel',
        authorUsername: 'maya_ui',
        text: 'Hi everyone! Excited to connect with other learners and share design tips.',
        createdAt: '2026-11-28T10:15:00Z',
        replies: [
          {
            id: 'r-201',
            authorId: 'user-1',
            authorName: 'Aarav Sharma',
            authorUsername: 'aarav_dev',
            text: 'Welcome Maya! Looking forward to your UI feedback on upcoming posts.',
            createdAt: '2026-11-28T10:42:00Z',
          },
        ],
      },
      {
        id: 'c-102',
        authorId: 'user-3',
        authorName: 'Liam Chen',
        authorUsername: 'liam_c',
        text: 'Hey! I am currently practicing React hooks and building small web apps.',
        createdAt: '2026-11-29T08:20:00Z',
        replies: [],
      },
    ],
  },
  {
    id: 'post-2',
    title: 'Best practices for structuring beginner React projects?',
    category: 'React & JavaScript',
    content:
      'When starting a small to medium React application, how do you prefer organizing folders like components, pages, and assets? I have been keeping reusable UI pieces in components/ and route-level views in pages/. Curious what works best for your team!',
    authorId: 'user-3',
    authorName: 'Liam Chen',
    authorUsername: 'liam_c',
    createdAt: '2026-12-01T14:10:00Z',
    updatedAt: null,
    comments: [
      {
        id: 'c-103',
        authorId: 'user-1',
        authorName: 'Aarav Sharma',
        authorUsername: 'aarav_dev',
        text: 'Separating components, pages, and assets is a great starting point. It stays easy to navigate without over-engineering.',
        createdAt: '2026-12-01T15:05:00Z',
        replies: [],
      },
    ],
  },
  {
    id: 'post-3',
    title: 'Plain CSS vs UI Frameworks for clean responsive layouts',
    category: 'UI/UX Design',
    content:
      'Sometimes plain CSS with Flexbox, CSS Grid, and custom CSS variables gives you full control without heavy dependencies. What are your favorite CSS tips for keeping spacing, colors, and typography consistent across pages?',
    authorId: 'user-2',
    authorName: 'Maya Patel',
    authorUsername: 'maya_ui',
    createdAt: '2026-12-02T11:45:00Z',
    updatedAt: null,
    comments: [
      {
        id: 'c-104',
        authorId: 'user-3',
        authorName: 'Liam Chen',
        authorUsername: 'liam_c',
        text: 'CSS variables in :root make changing theme colors and spacing super painless!',
        createdAt: '2026-12-02T13:00:00Z',
        replies: [
          {
            id: 'r-202',
            authorId: 'user-2',
            authorName: 'Maya Patel',
            authorUsername: 'maya_ui',
            text: 'Agreed! Custom properties plus a clean max-width container go a very long way.',
            createdAt: '2026-12-02T13:25:00Z',
          },
        ],
      },
    ],
  },
  {
    id: 'post-4',
    title: 'How to stay consistent while learning Web Development?',
    category: 'Career & Study',
    content:
      'Building one small feature every day—even just 45 minutes—helped me more than watching long tutorials. What study routines or project ideas kept you motivated when you were starting out?',
    authorId: 'user-1',
    authorName: 'Aarav Sharma',
    authorUsername: 'aarav_dev',
    createdAt: '2026-12-03T16:20:00Z',
    updatedAt: null,
    comments: [],
  },
];
