export function money(amount) {
  return "KSh " + Number(amount || 0).toLocaleString();
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}
