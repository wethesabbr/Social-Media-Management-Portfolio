/** The name the chat assistant goes by. */
export const assistantName = "Morgan";

/** Limits shared by the chat box and its API route. */
export const maxQuestionLength = 500;
/** How many recent messages are sent along, so follow-up questions make sense. */
export const maxHistory = 9;

export interface ChatMessage {
  role: "user" | "model";
  text: string;
}
