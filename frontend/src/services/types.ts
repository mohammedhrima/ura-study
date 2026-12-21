export type Me = {
  id: number;
  email: string;
  displayName?: string;
  bio?: string;
  desk?: string;
  createdAt?: number;
};

export type Token = {
  access_token: string;
  token_type: string;
};

export type Chat = {
  id: number;
  userId: number;
  title: string;
  pinned?: number;
  archived?: number;
  preview?: string;
  courseId?: number;
  updatedAt?: number;
};

export type Message = {
  id: number;
  chatId: number;
  role: string;
  content: string;
  tokens?: number;
  createdAt?: number;
};

export type History = {
  messages: Message[];
};

export type ChatReply = {
  response: string;
  chatId: number;
};

export type Health = {
  status: string;
  model: string;
  brain: string;
  courses?: number;
  decks?: number;
};

export type Course = {
  id: number;
  userId: number;
  slug: string;
  title: string;
  subject: string;
  level: string;
  weeks: number;
  lessons: number;
  status: string;
  blurb: string;
  about: string;
  rating: number;
};

export type Deck = {
  id: number;
  userId: number;
  courseId: number;
  name: string;
  cards: number;
  due: number;
  tone: string;
};

export type Source = {
  id: number;
  title: string;
  kind: string;
  author: string;
  year: number;
  pages: number;
  note: string;
};

export type Topic = {
  id: number;
  name: string;
  hue: number;
  weight: number;
};

export type Stats = {
  users: number;
  sessions: number;
  chats: number;
  messages: number;
  courses: number;
  decks: number;
  cards: number;
  sources: number;
  topics: number;
};
