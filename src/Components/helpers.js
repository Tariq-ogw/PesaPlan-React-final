export function money(amount) {
  return "KSh " + Number(amount || 0).toLocaleString();
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function getError(err, fallback) {
  if (err && err.response && err.response.data && err.response.data.error) {
    return err.response.data.error;
  }
  return fallback || "Something went wrong. Please try again.";
}
