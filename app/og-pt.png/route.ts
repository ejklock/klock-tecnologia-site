import { ogCardResponse } from "../og-cards";

export function GET(): Response {
  return ogCardResponse("pt");
}
