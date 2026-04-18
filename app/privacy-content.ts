export const examplePrivacyTypes = ["octaprize", "cosy-green", "luma-card"] as const;

const privacySections = [
  {
    title: "Information We Collect",
    items: [
      "Account and contact details you submit directly, such as your name, email address, and support requests.",
      "Usage and device information, including browser type, IP address, pages visited, and session timing used for security and analytics.",
      "Transaction or service records required to deliver the product, comply with legal obligations, and investigate abuse.",
    ],
  },
  {
    title: "How We Use Information",
    items: [
      "Provide, secure, and improve the service experience for customers using this privacy page variant.",
      "Respond to support inquiries, maintain service reliability, and communicate operational updates.",
      "Meet contractual, regulatory, fraud-prevention, and record-keeping requirements.",
    ],
  },
  {
    title: "Data Sharing",
    items: [
      "Service providers may process data on our behalf for hosting, analytics, communications, and customer operations.",
      "Information may be disclosed when required by law, to enforce terms, or to protect users, the service, or the public.",
      "We do not sell personal information as part of the normal operation of this service.",
    ],
  },
  {
    title: "Your Rights",
    items: [
      "Depending on your location, you may have rights to access, correct, delete, restrict, or export personal information.",
      "You may object to certain processing activities or withdraw consent where processing is based on consent.",
      "Requests can be submitted through the contact method listed below and will be handled in line with applicable law.",
    ],
  },
] as const;

export function formatPrivacyType(type: string) {
  return type
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getPrivacyPageContent(type: string) {
  const normalizedType = type.trim().toLowerCase();
  const brandName = formatPrivacyType(normalizedType);

  return {
    type: normalizedType,
    brandName,
    updatedAt: "18 April 2026",
    intro: `${brandName} is committed to handling personal information responsibly. This privacy notice explains what data may be collected when people interact with ${brandName}, why it is processed, and the choices available to users.`,
    contactEmail: `privacy@${normalizedType}.example.com`,
    sections: privacySections,
  };
}
