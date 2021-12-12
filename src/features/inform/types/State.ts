export interface Message {
  type: 'success' | 'error' | 'info' | 'warn';
  text: string;
}

export interface State {
  messages: Message[];
}
