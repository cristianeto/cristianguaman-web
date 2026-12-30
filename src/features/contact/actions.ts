"use server";

import { deliver } from "./mail";
import { type ContactState, handleContact } from "./schema";

export async function sendContact(_: ContactState, data: FormData): Promise<ContactState> {
  return handleContact(data, deliver);
}
