// Client-facing Film Tracker stage from Notion fields.
// -1 = waiting (before the wedding, or after it until footage is actually ingested).
// 0..6 = Footage secured through Delivered.

export const POST_STAGE = {
  'Ingest': 0, 'Culling': 1, 'Ready to Edit': 1, 'In Post': 2,
  'Matt Review': 3, 'Approved': 3, 'Color': 4, 'Mix & Master': 5, 'Delivered': 6,
};

// Stage 0 (Footage secured) is reached only when Editing Backlog Post Stage is set
// (Ingest or higher), or when Weddings Stage is already Delivered / Complete.
// The wedding date arriving is not enough: cards may not have been transferred yet.
export function clientStage({ weddingDate, today, weddingStage, postStage }) {
  if (weddingDate && weddingDate > today) return -1;
  if (weddingStage === 'Delivered' || weddingStage === 'Complete') return 6;
  if (postStage in POST_STAGE) return POST_STAGE[postStage];
  return -1;
}
