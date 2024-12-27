export const truncateEmailMiddle = (email: string, maxLocalLength: number) => {
  const [localPart, domain] = email.split('@');
  if (!domain || localPart.length <= maxLocalLength) return email;

  const half = Math.floor((maxLocalLength - 3) / 2); // Reserve 3 for `...`

  const start = localPart.slice(0, half);
  const end = localPart.slice(-half);

  return `${start}...${end}@${domain}`;
};
