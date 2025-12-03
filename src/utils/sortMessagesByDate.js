export function sortMessagesByDate(messages) {
  return [...messages].sort(
    (a, b) => Number(a.__createdTime__) - Number(b.__createdTime__)
  );
}
