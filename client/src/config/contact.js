// Shared mail settings for every form on the site.
// Messages are delivered by Web3Forms (https://web3forms.com), so no backend server is needed.
// The access key is designed to live in front-end code.
export const WEB3FORMS_ACCESS_KEY = 'a01b7370-6083-4b53-a73c-3e3654171652';
export const CONTACT_EMAIL = 'umarraza.se@gmail.com'; // used for "email me directly" fallback links
const ENDPOINT = 'https://api.web3forms.com/submit';

// Sends a message and resolves on success; throws an Error with a readable message otherwise.
export async function sendMessage(fields) {
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, ...fields }),
    });
  } catch {
    throw new Error("Couldn't reach the mail service. Please check your connection and try again.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.success) {
    throw new Error(data.message || 'The message could not be sent.');
  }
  return data;
}
