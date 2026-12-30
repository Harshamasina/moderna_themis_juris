const SEPARATOR = /^(.+?)(?: — |: |\. (?=[A-Z]))(.+)$/;

// Turns a line such as "Term — detail." into a title and its detail.
export const splitItem = (line) => {
  const match = line.match(SEPARATOR);
  if (!match) return { title: line.replace(/\.$/, '') };
  const [, title, detail] = match;
  return { title, text: detail[0].toUpperCase() + detail.slice(1) };
};
