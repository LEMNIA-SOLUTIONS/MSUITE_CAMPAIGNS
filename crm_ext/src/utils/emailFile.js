// A file placed inside an email's content: a picture, or a link to any other file.

export const PICTURE_SIZES = [
  { value: 'small', label: 'Small', width: 200 },
  { value: 'medium', label: 'Medium', width: 400 },
  { value: 'full', label: 'Full width', width: null },
]

/** Whether mail apps show the file as a picture. Others, such as SVG, get a link. */
export const isPicture = (name) => /\.(jpe?g|png|gif|webp)$/i.test(name || '')

function escapeHtml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/**
 * The full address of a public file, for people who read it in their inbox.
 *
 * MSuite Email attaches every file it finds as "/files/name" in a template's content.
 * A placed file would then arrive twice, so the first character of its name is
 * percent-encoded: the same address to a browser, but not a match.
 */
export function placedUrl(fileUrl, origin = window.location.origin) {
  const url = new URL(fileUrl, origin)
  if (url.origin === origin) {
    url.pathname = url.pathname.replace(/^\/files\/([A-Za-z0-9_.-])/, (_, c) => `/files/%${c.charCodeAt(0).toString(16).toUpperCase()}`)
  }
  return url.href
}

/** The HTML that shows a file in the content. `position` is left, center or right. */
export function placedHtml({ url, name, text, position = 'left', size = 'medium' }) {
  const align = ['left', 'center', 'right'].includes(position) ? position : 'left'
  const label = escapeHtml((text || '').trim() || name)
  const address = escapeHtml(url)
  if (!isPicture(name)) return `<p style="text-align:${align}"><a href="${address}" target="_blank">${label}</a></p>`
  const width = PICTURE_SIZES.find((s) => s.value === size)?.width
  // the attribute is for Outlook, which ignores max-width
  const picture = width
    ? `<img src="${address}" alt="${label}" width="${width}" style="width:${width}px;max-width:100%;height:auto">`
    : `<img src="${address}" alt="${label}" width="100%" style="width:100%;height:auto">`
  return `<p style="text-align:${align}">${picture}</p>`
}

export function fileSize(bytes) {
  if (!bytes) return ''
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}
