export function stripHtml(html) {
  return html ? html.replace(/<[^>]*>/g, "").trim() : "";
}
