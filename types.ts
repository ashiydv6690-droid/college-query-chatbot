
export type Role = 'user' | 'model' | 'systemError';

export interface Message {
  role: Role;
  content: string;
}
