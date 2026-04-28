export const REMOVE_PLACE = "REMOVE_PLACE";

export const removePlace = (id) => {
  return {
    type: REMOVE_PLACE,
    storeId: id,
  };
};
