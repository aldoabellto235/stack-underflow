import type { Question } from '../types';

export const seedQuestions: Question[] = [
  {
    id: '1',
    title: 'How do I center a div in CSS?',
    description:
      'I have been trying to center a div both horizontally and vertically inside its parent container. I tried using margin: auto but it only centers horizontally. What is the modern best practice for centering elements in CSS?',
    status: 'answered',
    author: 'alice',
    createdAt: '2026-02-20T10:30:00Z',
    comments: [
      {
        id: 'c1',
        text: 'Use flexbox on the parent: display: flex; justify-content: center; align-items: center; — works perfectly.',
        author: 'bob',
        createdAt: '2026-02-20T11:00:00Z',
      },
      {
        id: 'c2',
        text: 'You can also use CSS Grid with place-items: center on the parent.',
        author: 'carol',
        createdAt: '2026-02-20T11:15:00Z',
      },
    ],
  },
  {
    id: '2',
    title: 'What is the difference between let and const in JavaScript?',
    description:
      'I know var is function-scoped and let/const are block-scoped. But when should I use let vs const? Is there a performance difference? What are the best practices in modern JavaScript?',
    status: 'answered',
    author: 'bob',
    createdAt: '2026-02-19T14:00:00Z',
    comments: [
      {
        id: 'c3',
        text: 'Use const by default. Only use let when you know the variable needs to be reassigned. There is no meaningful performance difference.',
        author: 'alice',
        createdAt: '2026-02-19T14:30:00Z',
      },
    ],
  },
  {
    id: '3',
    title: 'React useEffect runs twice in development',
    description:
      'I noticed that my useEffect callback runs twice when the component mounts in development mode. This is causing duplicate API calls. Is this a bug or expected behavior? How can I handle this properly?',
    status: 'open',
    author: 'carol',
    createdAt: '2026-02-21T09:00:00Z',
    comments: [
      {
        id: 'c4',
        text: 'This is expected in React 18 Strict Mode. It intentionally double-invokes effects in development to help you find bugs. It does not happen in production.',
        author: 'dave',
        createdAt: '2026-02-21T09:45:00Z',
      },
    ],
  },
  {
    id: '4',
    title: 'Best way to handle forms in React?',
    description:
      'I am building a complex form with validation in React. Should I use controlled components, uncontrolled components with refs, or a form library like React Hook Form? What are the trade-offs?',
    status: 'open',
    author: 'dave',
    createdAt: '2026-02-22T08:00:00Z',
    comments: [],
  },
  {
    id: '5',
    title: 'TypeScript generics explained simply',
    description:
      'I have been using TypeScript for a few months but generics still confuse me. Can someone explain them with simple, practical examples? When should I reach for generics vs just using union types?',
    status: 'open',
    author: 'alice',
    createdAt: '2026-02-22T16:00:00Z',
    comments: [
      {
        id: 'c5',
        text: 'Think of generics as function parameters but for types. Just like a function takes a value and returns a result, a generic takes a type and returns a typed result.',
        author: 'bob',
        createdAt: '2026-02-22T17:00:00Z',
      },
      {
        id: 'c6',
        text: 'A simple example: function identity<T>(arg: T): T { return arg; } — the type flows through automatically.',
        author: 'carol',
        createdAt: '2026-02-22T17:30:00Z',
      },
    ],
  },
  {
    id: '6',
    title: 'Why is my Docker container exiting immediately?',
    description:
      'I built a Docker image for my Node.js app but the container exits right after starting. The logs show no errors. My Dockerfile ends with CMD ["node", "server.js"]. What could be going wrong?',
    status: 'closed',
    author: 'bob',
    createdAt: '2026-02-18T12:00:00Z',
    comments: [
      {
        id: 'c7',
        text: 'Make sure your server.js actually listens on a port and does not exit. If the main process ends, the container stops. Also check that you copied your files correctly with COPY.',
        author: 'dave',
        createdAt: '2026-02-18T13:00:00Z',
      },
    ],
  },
];
