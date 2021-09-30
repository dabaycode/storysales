export interface Message {
  type: 'success' | 'error';
  text: string;
}

export interface State {
  messages: Message[];
}
