/**
 * Region badges are rendered next to recipe titles. If the region word is
 * already part of the title, showing both reads as a duplicated prefix
 * (for example "Hyderabadi Hyderabadi Chicken Dum Biryani"). Keep the badge
 * as a separate label and drop words that the title already carries.
 */
export function getRegionBadge(recipe) {
  const region = String(recipe?.cuisine_region || 'Indian').trim();
  const title = String(recipe?.title || '');
  const words = region.split(/\s+/).filter(Boolean);
  const kept = words.filter(word => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return !new RegExp(`\\b${escaped}\\b`, 'i').test(title);
  });
  return kept.length ? kept.join(' ') : 'Indian';
}
