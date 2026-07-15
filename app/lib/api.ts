const API_ROOT = "https://jsonplaceholder.typicode.com";

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type Comment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_ROOT}${path}`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`API request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

async function fetchOptional<T>(path: string): Promise<T | null> {
  const response = await fetch(`${API_ROOT}${path}`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`API request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const getPosts = () => fetchJson<Post[]>("/posts");
export const getPost = (id: string) => fetchOptional<Post>(`/posts/${id}`);
export const getComments = (id: string) =>
  fetchJson<Comment[]>(`/posts/${id}/comments`);
export const getUsers = () => fetchJson<User[]>("/users");
export const getUser = (id: string) => fetchOptional<User>(`/users/${id}`);
export const getUserPosts = (id: string) =>
  fetchJson<Post[]>(`/users/${id}/posts`);
