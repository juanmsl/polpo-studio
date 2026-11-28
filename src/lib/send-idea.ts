export type IdeaRequest = {
  name: string;
  company: string;
  project: string;
  budget: string;
  launch: string;
  email: string;
  language: string;
  sentence: string;
};

type SendOptions = { mailto: string; subject: string };

/*
 * Sends the contact form. The destination is not decided yet:
 * - VITE_CONTACT_ENDPOINT set → POST JSON to it.
 * - Development without an endpoint → simulated (1.2 s) so the states can be tested.
 * - Production without an endpoint → opens the visitor's email app with the sentence prefilled.
 */
export const sendIdea = async (request: IdeaRequest, { mailto, subject }: SendOptions) => {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`Contact endpoint answered ${response.status}`);
    }

    return;
  }

  if (import.meta.env.DEV) {
    await new Promise(resolve => {
      setTimeout(resolve, 1200);
    });

    return;
  }

  window.location.href = `mailto:${mailto}?${new URLSearchParams({ subject, body: request.sentence })
    .toString()
    .replaceAll('+', '%20')}`;
};
