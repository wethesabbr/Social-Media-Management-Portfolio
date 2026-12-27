/** The name the chat assistant goes by. */
export const assistantName = "Morgan";

/** Limits shared by the chat box and its API route. */
export const maxQuestionLength = 500;
/** How many recent messages are sent along, so the assistant remembers the conversation. */
export const maxHistory = 21;

export interface ChatMessage {
  role: "user" | "model";
  text: string;
}
