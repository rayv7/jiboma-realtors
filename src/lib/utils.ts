export function formatPrice(price: number): string {
  return `KES ${price.toLocaleString("en-KE")}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function generateGradient(id: number): string {
  const gradients = [
    "linear-gradient(135deg, #0F1B2B 0%, #1A2A3E 50%, #243852 100%)",
    "linear-gradient(135deg, #1A2A3E 0%, #243852 50%, #3B5A7A 100%)",
    "linear-gradient(135deg, #243852 0%, #3B5A7A 50%, #C9A84C 100%)",
    "linear-gradient(135deg, #0F1B2B 0%, #243852 50%, #C9A84C 100%)",
  ];
  return gradients[id % gradients.length];
}

export function generatePlaceholderImage(
  label: string,
  width = 800,
  height = 600
): string {
  const gradient = generateGradient(label.length);
  const encoded = encodeURIComponent(label);
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <defs><rect id="bg" width="${width}" height="${height}" fill="${encodeURIComponent(gradient)}"/></defs>
      <use href="#bg"/>
      <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" fill="#C9A84C" font-family="serif" font-size="24">${encoded}</text>
    </svg>`
  )}`;
}