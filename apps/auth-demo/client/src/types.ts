export interface AuthMessage {
  type: 'login' | 'logout' | 'register';
  payload?: any;
}

export interface User {
  id: string;
  username: string;
  email: string;
}
