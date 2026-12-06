export function cx(...names: Array<string | undefined>) {
  return names.filter(Boolean).join(" ");
}
