import type { Answers } from '../data/contact';

/**
 * Sends the chat to her inbox through EmailJS (its REST API: no extra package).
 * The three keys live in .env.local at the project root (never committed):
 *   VITE_EMAILJS_SERVICE_ID=…
 *   VITE_EMAILJS_TEMPLATE_ID=…
 *   VITE_EMAILJS_PUBLIC_KEY=…
 * The template receives: from_name, from_email, subject, message (same names as v1).
 */
export async function sendMessage(answers: Answers, subject: string): Promise<void> {
    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;

    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
        throw new Error('EmailJS keys are missing: add them to .env.local, then restart npm run dev.');
    }

    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            service_id: VITE_EMAILJS_SERVICE_ID,
            template_id: VITE_EMAILJS_TEMPLATE_ID,
            user_id: VITE_EMAILJS_PUBLIC_KEY,
            template_params: {
                from_name: answers.name,
                from_email: answers.email,
                subject,
                message: answers.message,
            },
        }),
    });

    if (!response.ok) throw new Error(`EmailJS: ${response.status} ${await response.text()}`);
}
