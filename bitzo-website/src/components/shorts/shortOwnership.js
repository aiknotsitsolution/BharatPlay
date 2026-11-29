export const isShortOwnedByUser = (short, userId) => {
  if (!userId) return false;
  const raw = short?.raw || short || {};
  const owner = raw.uploadedBy || raw.creator;
  const ownerId =
    typeof owner === "string" ? owner : owner?._id || owner?.id || null;
  return Boolean(ownerId && String(ownerId) === String(userId));
};
