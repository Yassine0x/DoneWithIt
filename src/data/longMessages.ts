import { messages, type Message } from './marketplace';
export const longMessages: Message[] = messages.map((message, index) => index < 3 ? {
  ...message,
  title: 'Collection enquiry about the beautiful blue reading chair with a matching lamp and a very long descriptive marketplace title ' + (index + 1),
  subtitle: 'This is a mock buyer asking about collection times, dimensions, condition, transport and whether the chair can be picked up on Saturday. Please keep this complete message available even when the row preview is truncated.',
} : message);
