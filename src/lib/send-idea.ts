export type IdeaRequest = {
  name: string;
  company: string;
  project: string;
  budget: string;
  launch: string;
  email: string;
  website: string;
  language: string;
  sentence: string;
  /** When the visitor accepted the data policy (ISO date, browser clock). */
  privacyAcceptedAt: string;
};

const DEFAULT_ENDPOINT = '/api/contact';

/*
 * Sends the contact form to the Vercel function (api/contact.ts), which emails it with Resend.
 * In local development (Vite doesn't run Vercel functions) the request is simulated, unless
 * VITE_CONTACT_ENDPOINT points to a deployed endpoint.
 */
export const sendIdea = async (request: IdeaRequest) => {
  const configured = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  if (import.meta.env.DEV && !configured) {
    await new Promise(resolve => {
      setTimeout(resolve, 1200);
    });

    return;
  }

  const response = await fetch(configured ?? DEFAULT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`Contact endpoint answered ${response.status}`);
  }
};
