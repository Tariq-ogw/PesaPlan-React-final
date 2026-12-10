// 12500 becomes "KSh 12,500"
export const money = (amount) => 'KSh ' + Math.round(amount).toLocaleString()

// Today's date as text like "2026-12-09" (the format Flask expects)
export const today = () => new Date().toISOString().slice(0, 10)

// When Flask answers with an error, axios keeps Flask's reply inside err.response.data.
// The "?." means: only go further if it exists (so it does not crash when Flask is switched off).
export const getError = (err) => err.response?.data?.error || 'Something went wrong. Is Flask running?'
