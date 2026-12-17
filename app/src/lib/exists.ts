export function exists(value: unknown) {
  return !!value && value !== '<None>';
}
