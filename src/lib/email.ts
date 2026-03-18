import emailjs from "@emailjs/browser";

type InquiryPayload = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

function getEnv(name: string) {
  return import.meta.env[name] as string | undefined;
}

export function isEmailConfigured() {
  return Boolean(
    getEnv("VITE_EMAILJS_PUBLIC_KEY") &&
      getEnv("VITE_EMAILJS_SERVICE_ID") &&
      getEnv("VITE_EMAILJS_TEMPLATE_ID"),
  );
}

export async function sendInquiryEmail(payload: InquiryPayload) {
  const publicKey = getEnv("VITE_EMAILJS_PUBLIC_KEY");
  const serviceId = getEnv("VITE_EMAILJS_SERVICE_ID");
  const templateId = getEnv("VITE_EMAILJS_TEMPLATE_ID");
  const toEmail = getEnv("VITE_INQUIRY_TO_EMAIL") ?? "";

  if (!publicKey || !serviceId || !templateId) {
    throw new Error("Email service is not configured.");
  }

  await emailjs.send(
    serviceId,
    templateId,
    {
      to_email: toEmail,
      from_name: payload.name,
      reply_to: payload.email,
      phone: payload.phone,
      message: payload.message,
    },
    { publicKey },
  );
}

export function buildMailtoLink(payload: InquiryPayload, toEmail?: string) {
  const to = toEmail ?? "quotes@crestbuild.example";
  const subject = `New inquiry from ${payload.name}`;
  const body = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || "-"}`,
    "",
    payload.message,
  ].join("\n");

  const params = new URLSearchParams({
    subject,
    body,
  });

  return `mailto:${encodeURIComponent(to)}?${params.toString()}`;
}

