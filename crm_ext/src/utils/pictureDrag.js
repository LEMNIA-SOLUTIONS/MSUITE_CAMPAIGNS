// Moving pictures in the rich text box. A picture is a paragraph of its own, so it
// goes between the other paragraphs, at the left, centre or right.
import { PICTURE_SIZES } from '@/utils/emailFile.js'

const BLOCKS = new Set(['P', 'DIV', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'UL', 'OL', 'BLOCKQUOTE', 'PRE', 'TABLE', 'HR'])

/** Puts text written straight into the box into paragraphs, so there is a place between any two lines. */
export function wrapLooseText(area) {
  let paragraph = null
  for (const node of [...area.childNodes]) {
    if (BLOCKS.has(node.nodeName)) {
      paragraph = null
      continue
    }
    if (!paragraph) {
      paragraph = document.createElement('p')
      node.before(paragraph)
    }
    // a line break only ends the line
    if (node.nodeName === 'BR' && paragraph.hasChildNodes()) {
      node.remove()
      paragraph = null
    } else paragraph.append(node)
  }
  // what is left of space between blocks is no paragraph
  for (const p of area.querySelectorAll(':scope > p')) if (!p.childNodes.length || (!p.children.length && !p.textContent.trim())) p.remove()
}

/** The picture's own paragraph, made from the text around it when it was inside some. */
export function pictureBlock(area, img) {
  wrapLooseText(area)
  const picture = img.closest('a') && area.contains(img.closest('a')) ? img.closest('a') : img
  let block = picture
  while (block.parentNode !== area) block = block.parentNode
  if (block !== picture && block.nodeName === 'P' && !block.textContent.trim() && block.querySelectorAll('img').length === 1) return block
  const own = document.createElement('p')
  own.style.textAlign = getComputedStyle(block).textAlign === 'center' ? 'center' : 'left'
  block.after(own)
  own.append(picture)
  return own
}

// about the height of an empty paragraph in the box
const BLANK_HEIGHT = 30

export function blankLine() {
  const paragraph = document.createElement('p')
  paragraph.append(document.createElement('br'))
  return paragraph
}

export const isBlank = (block) => Boolean(block) && !block.textContent.trim() && !block.querySelector('img, table, a') && block.nodeName !== 'HR'

/** The blank lines at the end, which only hold a picture down: `moving` is left out. */
function blankEnd(area, moving) {
  const blocks = [...area.children].filter((block) => block !== moving)
  const text = blocks.findLastIndex((block) => !isBlank(block))
  return blocks.slice(text + 1)
}

/** Moves a picture's paragraph to a place from dropPlace(). */
export function placeBlock(area, block, { before, blanks }) {
  // counted again for the new place, so dragging down and back up leaves none behind
  for (const line of blankEnd(area, block)) line.remove()
  if (before) before.before(block)
  else area.append(...Array.from({ length: blanks }, blankLine), block)
}

/**
 * Where a pointer would put a picture: before which block, at which side, and the line to show.
 * Below everything, `blanks` is how many empty lines bring it down to the pointer. `grip` is
 * how far below the picture's top it was taken.
 */
export function dropPlace(area, x, y, moving = null, grip = 0) {
  const ignored = moving ? blankEnd(area, moving) : []
  const blocks = [...area.children].filter((block) => block !== moving && !ignored.includes(block))
  const next = blocks.find((block) => {
    const { top, height } = block.getBoundingClientRect()
    return y < top + height / 2
  })
  const box = area.getBoundingClientRect()
  const third = (x - box.left) / box.width
  const last = blocks.at(-1)
  let line = box.top + 12
  let blanks = 0
  if (next) line = next.getBoundingClientRect().top - 5
  else {
    if (last) line = last.getBoundingClientRect().bottom + 5
    blanks = Math.max(0, Math.floor((y - grip - line) / BLANK_HEIGHT))
    line += blanks * BLANK_HEIGHT
  }
  return { before: next || null, blanks, position: third < 1 / 3 ? 'left' : third < 2 / 3 ? 'center' : 'right', line }
}

export function pictureSize(img) {
  const width = img.getAttribute('width') || ''
  if (width === '100%') return 'full'
  return PICTURE_SIZES.find((size) => String(size.width) === width)?.value || ''
}

/** Sets a picture's width: pixels, or null for the full width of the email. */
export function setPictureWidth(img, width) {
  // the attribute is for Outlook, which ignores max-width
  img.setAttribute('width', width || '100%')
  img.style.width = width ? `${width}px` : '100%'
  img.style.maxWidth = '100%'
  img.style.height = 'auto'
}
