export function filterProducts(userQuery, products) {
  const q = userQuery.toLowerCase();

  let category = null;
  if (q.includes("phone")) category = "smartphones";
  if (q.includes("tv")) category = "tv";
  if (q.includes("headphone")) category = "headphones";
  if (q.includes("earbud") || q.includes("airpod")) category = "airpods";

  let filtered = products;

  if (category) {
    filtered = filtered.filter(p => p.category === category);
  }

  const priceMatch = q.match(/under\s*(\d+)/);
  if (priceMatch) {
    const limit = Number(priceMatch[1]);
    filtered = filtered.filter(p => p.price <= limit);
  }

  return filtered;
}
