export const CAT_IMAGE_URL = "https://placecats.com/millie/300/150";

export async function fetchCatFact() {
 
  const res = await fetch("https://catfact.ninja/fact", { cache: "no-store" });
  if (!res.ok) throw new Error(`Cat fact failed: ${res.status}`);
  return res.json();
}