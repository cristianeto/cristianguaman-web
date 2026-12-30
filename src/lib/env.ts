import { z } from "zod";

const schema = z.object({ RESEND_API_KEY: z.string().optional() });

/** Read at call time: on Cloudflare the secrets arrive with the request, not at build time. */
export const serverEnv = () => schema.parse(process.env);
