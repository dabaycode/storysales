export interface Message {
  id?: string;
  type: 'success' | 'error' | 'info' | 'warn' | 'progress';
  text: string;
  progress?: any;
}

export interface State {
  messages: Message[];
}
