export const MessageListener = Symbol("MessageListener");
export interface MessageListener {
  listen(): void;
}
