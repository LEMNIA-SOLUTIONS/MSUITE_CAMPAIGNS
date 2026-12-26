<template>
  <div class="rounded-lg border border-outline-gray-2" :class="disabled && 'opacity-75'">
    <div v-if="!disabled" class="flex flex-wrap items-center gap-0.5 border-b border-outline-gray-2 p-1" role="toolbar" :aria-label="__('Formatting')">
      <button
        v-for="tool in TOOLS"
        :key="tool.label"
        type="button"
        class="grid size-7 place-items-center rounded text-ink-gray-7 hover:bg-surface-gray-2"
        :class="tool.gap && 'ml-2'"
        :title="__(tool.label)"
        :aria-label="__(tool.label)"
        @mousedown.prevent
        @click="tool.run()"
      >
        <component :is="tool.icon" class="size-4" />
      </button>
    </div>
    <div v-if="linking.open" class="flex flex-wrap items-center gap-2 border-b border-outline-gray-2 p-2">
      <div class="min-w-64 flex-1">
        <TextInput
          ref="linkInput"
          v-model="linking.url"
          type="text"
          size="sm"
          :placeholder="__(LINK_PLACEHOLDER)"
          @keydown.enter.prevent="applyLink"
          @keydown.esc.prevent="linking.open = false"
        />
      </div>
      <Button v-if="linking.range" size="sm" :label="__('Variable')" @click="emit('variable', useVariable)">
        <template #prefix><LucideUserPlus class="size-4" /></template>
      </Button>
      <Button size="sm" variant="solid" :label="__('Add link')" @click="applyLink" />
      <Button size="sm" variant="ghost" :label="__('Cancel')" @click="linking.open = false" />
      <span v-if="linking.error" class="w-full text-sm text-ink-red-5">{{ linking.error }}</span>
    </div>
    <div v-if="picture.img && !disabled" class="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-outline-gray-2 p-2" role="toolbar" :aria-label="__('Picture')">
      <div class="flex gap-1">
        <Button v-for="p in POSITIONS" :key="p.value" size="sm" :variant="picture.position === p.value ? 'solid' : 'subtle'" :aria-label="__(p.label)" :title="__(p.label)" @click="setPosition(p.value)">
          <component :is="p.icon" class="size-4" />
        </Button>
      </div>
      <div class="flex gap-1">
        <Button v-for="s in PICTURE_SIZES" :key="s.value" size="sm" :variant="picture.size === s.value ? 'solid' : 'subtle'" :label="__(s.label)" @click="setWidth(s.width)" />
      </div>
      <div class="flex items-center gap-1" role="group" :aria-label="__('Width')">
        <Button size="sm" :aria-label="__('Narrower')" :title="__('Narrower')" :disabled="picture.width <= MIN_WIDTH" @click="stepWidth(-1)"><LucideMinus class="size-4" /></Button>
        <span class="w-14 text-center text-sm text-ink-gray-7" aria-live="polite">{{ picture.width }} px</span>
        <Button size="sm" :aria-label="__('Wider')" :title="__('Wider')" :disabled="picture.width >= maxWidth()" @click="stepWidth(1)"><LucidePlus class="size-4" /></Button>
      </div>
      <div class="flex gap-1">
        <Button size="sm" :aria-label="__('Move up')" :title="__('Move up')" @click="movePicture(-1)"><LucideArrowUp class="size-4" /></Button>
        <Button size="sm" :aria-label="__('Move down')" :title="__('Move down')" @click="movePicture(1)"><LucideArrowDown class="size-4" /></Button>
        <Button size="sm" theme="red" :aria-label="__('Remove picture')" :title="__('Remove picture')" @click="removePicture"><LucideTrash2 class="size-4" /></Button>
      </div>
    </div>
    <div v-if="button && button !== draft && !disabled" class="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-outline-gray-2 p-2" role="toolbar" :aria-label="__('Button')">
      <Button size="sm" :label="__('Edit button')" @click="editButton" />
      <div class="flex gap-1">
        <Button v-for="p in POSITIONS" :key="p.value" size="sm" :variant="readButton(button).position === p.value ? 'solid' : 'subtle'" :aria-label="__(p.label)" :title="__(p.label)" @click="setButtonPosition(p.value)">
          <component :is="p.icon" class="size-4" />
        </Button>
      </div>
      <div class="flex gap-1">
        <Button size="sm" :aria-label="__('Move up')" :title="__('Move up')" @click="moveButton(-1)"><LucideArrowUp class="size-4" /></Button>
        <Button size="sm" :aria-label="__('Move down')" :title="__('Move down')" @click="moveButton(1)"><LucideArrowDown class="size-4" /></Button>
        <Button size="sm" theme="red" :aria-label="__('Remove button')" :title="__('Remove button')" @click="removeButton"><LucideTrash2 class="size-4" /></Button>
      </div>
    </div>
    <p v-if="dropError" class="border-b border-outline-gray-2 p-2 text-sm text-ink-red-5">{{ dropError }}</p>
    <div ref="holder" class="relative">
      <div
        ref="area"
        :contenteditable="!disabled"
        role="textbox"
        aria-multiline="true"
        :aria-label="label"
        :data-placeholder="placeholder"
        class="msuite-rich-text prose prose-sm max-w-none px-4 pt-3 text-base text-ink-gray-8 focus:outline-none"
        @input="emitValue"
        @blur="onBlur"
        @paste="onPaste"
        @click="onClick"
        @keydown="onKeydown"
        @dragstart="onDragStart"
        @dragover="onDragOver"
        @dragleave="onDragLeave"
        @drop="onDrop"
        @dragend="endDrag"
      />
      <!-- drawn over the box, so neither gets into the email -->
      <div v-if="outline" class="msuite-picture-outline" :style="outline">
        <span
          v-if="!disabled && picture.img"
          class="msuite-width-handle"
          :class="picture.position === 'right' && 'on-left'"
          :title="__('Drag to change the width')"
          @pointerdown.prevent="startResize"
          @pointermove="resize"
          @pointerup="endResize"
          @pointercancel="endResize"
        />
      </div>
      <div v-if="marker" class="msuite-drop-marker" :style="{ top: marker.top }"><span :class="`at-${marker.position}`" /></div>
      <div v-if="uploading" class="absolute right-3 top-3 rounded bg-surface-gray-2 px-2 py-1 text-sm text-ink-gray-7">{{ __('Adding picture…') }}</div>
    </div>
  </div>
</template>

<script setup>
// A light rich-text box for an email body: bold, italic, underline, headings,
// lists and links, written straight into the page with the browser's own
// editing. CRM's editor is far larger and cannot be reached from here. It writes
// its value straight into the page: give it only HTML that isSimpleHtml() accepts.
import LucideAlignCenter from '~icons/lucide/align-center'
import LucideAlignLeft from '~icons/lucide/align-left'
import LucideAlignRight from '~icons/lucide/align-right'
import LucideArrowDown from '~icons/lucide/arrow-down'
import LucideArrowUp from '~icons/lucide/arrow-up'
import LucideBold from '~icons/lucide/bold'
import LucideHeading2 from '~icons/lucide/heading-2'
import LucideItalic from '~icons/lucide/italic'
import LucideLink from '~icons/lucide/link'
import LucideList from '~icons/lucide/list'
import LucideListOrdered from '~icons/lucide/list-ordered'
import LucideMinus from '~icons/lucide/minus'
import LucidePilcrow from '~icons/lucide/pilcrow'
import LucidePlus from '~icons/lucide/plus'
import LucideRemoveFormatting from '~icons/lucide/remove-formatting'
import LucideTrash2 from '~icons/lucide/trash-2'
import LucideUnderline from '~icons/lucide/underline'
import LucideUserPlus from '~icons/lucide/user-plus'
import { buttonHtml, buttonLink, isButtonTable, readButton } from '@/utils/emailButton.js'
import { PICTURE_SIZES, isPicture } from '@/utils/emailFile.js'
import { blankLine, dropPlace, isBlank, pictureBlock, pictureSize, placeBlock, setPictureWidth, wrapLooseText } from '@/utils/pictureDrag.js'
import { looksLikeHtml } from '@/utils/htmlSource.js'
import { isEmptyHtml } from '@/utils/simpleHtml.js'
import { markRaw, nextTick, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  label: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  // (file) => Promise of the HTML that shows a dropped picture
  addPicture: { type: Function, required: true },
})
// `file`: something other than a picture was dropped; `html`: HTML code was pasted
// `variable`: asks for one, and gives it to the function sent along
// `button`: a button is to be changed; its values
// `preview`: the email with the button whose form is open, or null
// `position`: that button was dragged to the left, centre or right
const emit = defineEmits(['update:modelValue', 'file', 'html', 'variable', 'button', 'preview', 'position'])

const LINK_PLACEHOLDER = 'https://example.com or {{ event_url }}'

const area = ref(null)
const linkInput = ref(null)
const linking = reactive({ open: false, url: '', error: '', range: null })

const exec = (command, value = null) => {
  area.value?.focus()
  document.execCommand(command, false, value)
  emitValue()
}

const TOOLS = [
  { label: 'Paragraph', icon: LucidePilcrow, run: () => exec('formatBlock', 'p') },
  { label: 'Heading', icon: LucideHeading2, run: () => exec('formatBlock', 'h2') },
  { label: 'Bold', icon: LucideBold, gap: true, run: () => exec('bold') },
  { label: 'Italic', icon: LucideItalic, run: () => exec('italic') },
  { label: 'Underline', icon: LucideUnderline, run: () => exec('underline') },
  { label: 'Bulleted list', icon: LucideList, gap: true, run: () => exec('insertUnorderedList') },
  { label: 'Numbered list', icon: LucideListOrdered, run: () => exec('insertOrderedList') },
  { label: 'Link', icon: LucideLink, gap: true, run: addLink },
  { label: 'Clear formatting', icon: LucideRemoveFormatting, run: () => exec('removeFormat') },
]

// The browser writes "&" in a link as "&amp;", which the click tracker would keep.
// What makes a button one piece in the box is not for the email.
function cleanHtml(html) {
  return html.replace(/ (contenteditable="false"|draggable="true")/g, '').replace(/\b(href|src)="([^"]*)"/g, (_, name, url) => `${name}="${url.replace(/&amp;/g, '&')}"`)
}

// The email without the button whose form is open: that one is not decided yet
function currentHtml() {
  if (!area.value) return ''
  const at = draftIndex()
  if (at < 0) return cleanHtml(area.value.innerHTML)
  const copy = area.value.cloneNode(true)
  const table = copy.querySelectorAll('table')[at]
  if (draftBefore) table.replaceWith(parseButton(draftBefore))
  else table.remove()
  return cleanHtml(copy.innerHTML)
}

function emitValue() {
  // typing may move or delete the chosen picture
  if (picture.img || button.value) drawOutline()
  const html = currentHtml()
  // always sent: after two changes in one step the prop still has the value from before both
  emit('update:modelValue', isEmptyHtml(html) ? '' : html)
  emit('preview', draftIndex() < 0 ? null : cleanHtml(area.value.innerHTML))
}

// Where the caret was, for a menu that takes the focus
let caret = null
function onBlur() {
  const selection = window.getSelection()
  if (selection?.rangeCount && area.value?.contains(selection.anchorNode)) caret = selection.getRangeAt(0).cloneRange()
  emitValue()
}

/** Back into the box where the caret was, or at the end when it was never used. */
function focus() {
  area.value?.focus()
  if (!caret || !area.value?.contains(caret.startContainer)) {
    caret = document.createRange()
    caret.selectNodeContents(area.value)
    caret.collapse(false)
  }
  const selection = window.getSelection()
  selection.removeAllRanges()
  selection.addRange(caret)
}

function insertText(text) {
  focus()
  document.execCommand('insertText', false, text)
  caret = window.getSelection().getRangeAt(0).cloneRange()
  emitValue()
}

// The selection is kept while the link is typed, then linked
function addLink() {
  const selection = window.getSelection()
  const inside = selection?.rangeCount && area.value?.contains(selection.anchorNode)
  if (!inside || selection.isCollapsed) {
    Object.assign(linking, { open: true, url: '', error: __('Select the text to link first.'), range: null })
    return
  }
  Object.assign(linking, { open: true, url: 'https://', error: '', range: selection.getRangeAt(0).cloneRange() })
  nextTick(() => linkInput.value?.el?.focus?.())
}

// the whole address, or the end of one that is started
function useVariable(tag) {
  const started = linking.url.trim()
  linking.url = /^https?:\/\/.+/.test(started) ? started + tag : tag
  linking.error = ''
}

function applyLink() {
  const url = buttonLink(linking.url)
  if (!linking.range) {
    linking.open = false
    return
  }
  if (!url || url === 'https://') {
    linking.error = url === null ? __('Use a web address, such as https://example.com.') : __('Write the link.')
    return
  }
  const selection = window.getSelection()
  selection.removeAllRanges()
  selection.addRange(linking.range)
  exec('createLink', url)
  Object.assign(linking, { open: false, url: '', error: '', range: null })
}

// Pasted text keeps its paragraphs but not the source page's styles
function onPaste(event) {
  const text = event.clipboardData?.getData('text/plain')
  if (text == null) return
  event.preventDefault()
  if (looksLikeHtml(text)) {
    emit('html', text)
    return
  }
  const html = text
    .split(/\r?\n{2,}/)
    .map((para) => `<p>${escapeHtml(para).replace(/\r?\n/g, '<br>')}</p>`)
    .join('')
  document.execCommand('insertHTML', false, html)
  emitValue()
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// Only a value from outside is written in: rewriting what is being typed moves the caret
watch(
  () => props.modelValue,
  (value) => {
    if (!area.value || value === (isEmptyHtml(currentHtml()) ? '' : currentHtml())) return
    // a button whose form is open stays where it is
    const at = draftIndex()
    const child = [...area.value.childNodes].indexOf(draft.value)
    showHtml(value)
    choosePicture(null)
    if (at < 0) return
    if (draftBefore) draft.value = area.value.querySelectorAll('table')[at] || null
    else area.value.insertBefore(draft.value, area.value.childNodes[child] || null)
    emitValue()
  },
)

function showHtml(html) {
  area.value.innerHTML = html || ''
  area.value.querySelectorAll('table').forEach(lockButton)
}

onMounted(() => showHtml(props.modelValue))

// ── Pictures: chosen by a click, moved by dragging or the buttons ───────────

const POSITIONS = [
  { value: 'left', label: 'Left', icon: LucideAlignLeft },
  { value: 'center', label: 'Centre', icon: LucideAlignCenter },
  { value: 'right', label: 'Right', icon: LucideAlignRight },
]
const holder = ref(null)
const picture = reactive({ img: null, position: 'left', size: '', width: 0 })
const outline = ref(null)
const marker = ref(null)
const uploading = ref(false)
const dropError = ref('')
let dragged = null // the paragraph being dragged
let grip = 0 // how far below the picture's top it was taken

function choosePicture(img) {
  button.value = null
  picture.img = img ? markRaw(img) : null
  drawOutline()
}

function drawOutline() {
  if (button.value) {
    if (area.value?.contains(button.value)) outline.value = placeOf(button.value)
    else chooseButton(null)
    return
  }
  const { img } = picture
  if (!img || !area.value?.contains(img)) {
    picture.img = null
    outline.value = null
    return
  }
  const align = getComputedStyle(img.parentElement).textAlign
  picture.position = ['center', 'right'].includes(align) ? align : 'left'
  picture.size = pictureSize(img)
  picture.width = Math.round(img.getBoundingClientRect().width)
  outline.value = placeOf(img)
}

/** Where an element is in the box, for the outline drawn over it. */
function placeOf(element) {
  const box = element.getBoundingClientRect()
  const from = holder.value.getBoundingClientRect()
  return { left: `${box.left - from.left}px`, top: `${box.top - from.top}px`, width: `${box.width}px`, height: `${box.height}px` }
}

// ── Buttons: one piece in the text, chosen and moved like a picture ─────────

const button = shallowRef(null) // the chosen button's table

function chooseButton(table) {
  picture.img = null
  button.value = table
  if (table) drawOutline()
  else outline.value = null
}

// Typing goes around a button, not into it
function lockButton(table) {
  table.contentEditable = 'false'
  table.draggable = true
}

const buttonAt = (target) => {
  const table = target.closest?.('table')
  return table && area.value.contains(table) && isButtonTable(table) ? table : null
}

// The button whose form is open is in the box already, so it can be dragged. It is no part of
// the value until the form is done.
const draft = shallowRef(null)
let draftBefore = '' // what it was before its form opened; empty for a new one
let draftLine = null // the empty line that came with a new one

const draftIndex = () => (draft.value && area.value ? [...area.value.querySelectorAll('table')].indexOf(draft.value) : -1)

function editButton() {
  const table = button.value
  dropDraft()
  draft.value = table
  draftBefore = cleanHtml(table.outerHTML)
  emit('button', readButton(table))
}

/** Shows the button of the open form, a new one at the caret. */
function showDraft(html) {
  if (draftIndex() >= 0) {
    replaceButton(html, draft.value)
    return
  }
  const lines = new Set(area.value.children)
  const table = insertHtml(html)
  draftLine = lines.has(table.nextElementSibling) ? null : table.nextElementSibling
  draftBefore = ''
  draft.value = table
  chooseButton(table)
  emitValue()
}

/** The form was closed: a new button goes, a changed one is as before. */
function dropDraft() {
  const table = draft.value
  if (!table) return
  const before = draftBefore
  if (draftIndex() >= 0) {
    if (before) replaceButton(before, table)
    else {
      table.remove()
      if (draftLine?.isConnected && isBlank(draftLine)) draftLine.remove()
    }
  }
  endDraft()
}

/** The form is done: the button becomes part of the email. Writing goes on below a new one. */
function keepDraft(html) {
  showDraft(html)
  const table = draft.value
  const changed = Boolean(draftBefore)
  endDraft()
  if (changed) {
    chooseButton(table)
    return
  }
  if (!table.nextElementSibling) table.after(blankLine())
  caret = document.createRange()
  caret.selectNodeContents(table.nextElementSibling)
  caret.collapse(true)
  focus()
}

function endDraft() {
  draft.value = null
  draftBefore = ''
  draftLine = null
  chooseButton(null)
  emitValue()
}

const parseButton = (html) => document.createRange().createContextualFragment(html).firstElementChild

function replaceButton(html, table = button.value) {
  const next = parseButton(html)
  lockButton(next)
  table.replaceWith(next)
  if (draft.value === table) draft.value = next
  chooseButton(next)
  emitValue()
}

function setButtonPosition(position) {
  replaceButton(buttonHtml({ ...readButton(button.value), position }))
}

function moveButton(by) {
  wrapLooseText(area.value)
  const { previousElementSibling: above, nextElementSibling: below } = button.value
  if (by < 0) above?.before(button.value)
  else if (below) below.after(button.value)
  // text can go on below it
  if (!button.value.nextElementSibling) button.value.after(blankLine())
  emitValue()
  button.value?.scrollIntoView({ block: 'nearest' })
}

/** A new line below a button, with the caret on it. */
function writeBelow(table) {
  const line = blankLine()
  table.after(line)
  chooseButton(null)
  window.getSelection().collapse(line, 0)
  emitValue()
}

function removeButton() {
  button.value.remove()
  chooseButton(null)
  emitValue()
}

function onClick(event) {
  // a link is text to edit here, not to follow
  if (event.target.closest('a')) event.preventDefault()
  const table = !props.disabled && buttonAt(event.target)
  if (table) {
    area.value.focus({ preventScroll: true })
    chooseButton(table)
    return
  }
  // below a picture or button at the end there is no line to write on yet
  const last = area.value.lastElementChild
  if (!props.disabled && event.target === area.value && (last?.nodeName === 'TABLE' || last?.querySelector('img')) && event.clientY > last.getBoundingClientRect().bottom) {
    const line = blankLine()
    area.value.append(line)
    window.getSelection().collapse(line, 0)
    emitValue()
  }
  choosePicture(event.target.nodeName === 'IMG' ? event.target : null)
}

function onKeydown(event) {
  if (button.value) {
    if (event.key === 'Delete' || event.key === 'Backspace') {
      event.preventDefault()
      removeButton()
    } else if (event.key === 'Enter') {
      event.preventDefault()
      writeBelow(button.value)
    } else chooseButton(null)
    return
  }
  if (!picture.img) return
  if (event.key === 'Delete' || event.key === 'Backspace') {
    event.preventDefault()
    removePicture()
  } else choosePicture(null)
}

/** Changes the chosen picture's paragraph, then saves and redraws. */
function changePicture(change) {
  change(pictureBlock(area.value, picture.img), picture.img)
  emitValue()
  drawOutline()
}
const setPosition = (position) => changePicture((block) => (block.style.textAlign = position))
const setWidth = (width) => changePicture((_, img) => setPictureWidth(img, width))

const MIN_WIDTH = 40
const WIDTH_STEP = 20
/** The room for a picture: the box without its padding. */
function maxWidth() {
  const style = getComputedStyle(area.value)
  return Math.floor(area.value.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight))
}
const fitWidth = (width) => Math.round(Math.min(Math.max(width, MIN_WIDTH), maxWidth()))

function stepWidth(by) {
  // to the next round number, so 393 goes to 400 or 380
  const next = by > 0 ? Math.floor(picture.width / WIDTH_STEP) + 1 : Math.ceil(picture.width / WIDTH_STEP) - 1
  setWidth(fitWidth(next * WIDTH_STEP))
}

let resizing = null
function startResize(event) {
  event.target.setPointerCapture(event.pointerId)
  resizing = { x: event.clientX, width: picture.width }
}
function resize(event) {
  if (!resizing || !picture.img) return
  const moved = event.clientX - resizing.x
  // a centred picture grows on both sides, one on the right grows to the left
  const by = { left: moved, center: moved * 2, right: -moved }[picture.position]
  setPictureWidth(picture.img, fitWidth(resizing.width + by))
  drawOutline()
}
function endResize() {
  if (!resizing) return
  resizing = null
  if (picture.img) setWidth(picture.width)
}
function movePicture(by) {
  changePicture((block) => {
    const { previousElementSibling: above, nextElementSibling: below } = block
    // at the end there is no line to pass: a blank one above moves it, and going up takes that away
    if (by > 0) below && !(isBlank(below) && below === area.value.lastElementChild) ? below.after(block) : block.before(blankLine())
    else if (isBlank(above) && (!below || (isBlank(below) && !below.nextElementSibling))) above.remove()
    else above?.before(block)
  })
  picture.img?.scrollIntoView({ block: 'nearest' })
}
function removePicture() {
  changePicture((block) => block.remove())
}

function onDragStart(event) {
  const table = !props.disabled && buttonAt(event.target.nodeType === 1 ? event.target : event.target.parentElement)
  if (table) {
    wrapLooseText(area.value)
    dragged = table
    const box = table.getBoundingClientRect()
    grip = event.clientY - box.top
    chooseButton(table)
    event.dataTransfer.effectAllowed = 'move'
    // the button itself, not the address of its link
    event.dataTransfer.clearData()
    event.dataTransfer.setData('text/x-msuite-picture', '1')
    event.dataTransfer.setDragImage(table, event.clientX - box.left, grip)
    return
  }
  if (props.disabled || event.target.nodeName !== 'IMG') return
  dragged = pictureBlock(area.value, event.target)
  grip = event.clientY - event.target.getBoundingClientRect().top
  choosePicture(event.target)
  event.dataTransfer.effectAllowed = 'move'
  // Firefox starts no drag without data
  event.dataTransfer.setData('text/x-msuite-picture', '1')
}

const hasFiles = (event) => [...(event.dataTransfer?.types || [])].includes('Files')

function onDragOver(event) {
  if (props.disabled || (!dragged && !hasFiles(event))) return
  event.preventDefault()
  event.dataTransfer.dropEffect = dragged ? 'move' : 'copy'
  if (!dragged) wrapLooseText(area.value)
  const place = dropPlace(area.value, event.clientX, event.clientY, dragged, dragged ? grip : 0)
  marker.value = { top: `${place.line - holder.value.getBoundingClientRect().top}px`, position: place.position }
}

function onDragLeave(event) {
  if (!area.value.contains(event.relatedTarget)) marker.value = null
}

function endDrag() {
  dragged = null
  marker.value = null
}

async function onDrop(event) {
  if (props.disabled || (!dragged && !hasFiles(event))) return
  event.preventDefault()
  const place = dropPlace(area.value, event.clientX, event.clientY, dragged, dragged ? grip : 0)
  const block = dragged
  endDrag()
  if (block) {
    placeBlock(area.value, block, place)
    if (block.nodeName === 'TABLE') {
      if (!block.nextElementSibling) block.after(blankLine())
      chooseButton(block)
      setButtonPosition(place.position)
      if (button.value === draft.value) emit('position', place.position)
      return
    }
    block.style.textAlign = place.position
    emitValue()
    choosePicture(block.querySelector('img'))
    return
  }
  const [file] = event.dataTransfer.files
  if (!file) return
  if (isPicture(file.name)) await dropPicture(file, place)
  else emit('file', file)
}

async function dropPicture(file, { before, blanks, position }) {
  dropError.value = ''
  uploading.value = true
  try {
    const html = await props.addPicture(file, position)
    if (!area.value) return
    const content = document.createRange().createContextualFragment(html)
    const img = content.querySelector('img')
    for (let n = 0; n < blanks; n++) area.value.append(blankLine())
    // the paragraph it was dropped before may be gone by now
    area.value.insertBefore(content, before && before.parentNode === area.value ? before : null)
    img.addEventListener('load', () => picture.img === img && drawOutline(), { once: true })
    if (!area.value.lastElementChild.textContent.trim() && area.value.lastElementChild.querySelector('img')) {
      area.value.append(blankLine())
    }
    emitValue()
    choosePicture(img)
  } catch (err) {
    dropError.value = err.messages?.[0] || err.message || __('Could not add the picture')
  } finally {
    uploading.value = false
  }
}

let resizes = null
onMounted(() => {
  resizes = new ResizeObserver(() => (picture.img || button.value) && drawOutline())
  resizes.observe(area.value)
})
onBeforeUnmount(() => resizes?.disconnect())

/** Puts a block, such as a picture, after the paragraph the caret is in. */
function insertHtml(html) {
  focus()
  let block = caret.startContainer
  while (block !== area.value && block.parentNode !== area.value) block = block.parentNode
  const content = document.createRange().createContextualFragment(html)
  const last = content.lastChild
  content.querySelectorAll('table').forEach(lockButton)
  // an empty paragraph after it, so writing can go on below
  if (block === area.value || !block.nextSibling) {
    const next = document.createElement('p')
    next.append(document.createElement('br'))
    content.append(next)
  }
  if (block === area.value) area.value.append(content)
  else block.after(content)
  caret = document.createRange()
  caret.selectNodeContents(last.nextSibling)
  caret.collapse(true)
  focus()
  emitValue()
  return last
}

defineExpose({ insertText, insertHtml, showDraft, dropDraft, keepDraft, focus })
</script>

<style scoped>
.msuite-rich-text:empty::before {
  content: attr(data-placeholder);
  color: var(--ink-gray-4, #999);
  pointer-events: none;
}
/* a long word or address breaks instead of running out of the box */
.msuite-rich-text {
  overflow-wrap: anywhere;
  min-height: 24rem;
  /* room to drop a picture, or to click and write, below the last line */
  padding-bottom: 6rem;
}
/* the space between paragraphs that mail apps show */
.msuite-rich-text :deep(p) {
  margin: 0.75em 0 !important;
}
/* CRM makes every picture a block, which ignores its centre or right position */
.msuite-rich-text :deep(img) {
  display: inline-block !important;
  margin: 0 !important;
}
.msuite-rich-text :deep(img) {
  cursor: grab;
}
/* the only tables here are buttons, which CRM's text style would stretch and pad */
.msuite-rich-text :deep(table) {
  width: auto !important;
  cursor: grab;
}
.msuite-rich-text :deep(td) {
  padding: 0 !important;
  border: 0 !important;
}
.msuite-picture-outline {
  position: absolute;
  pointer-events: none;
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}
/* wider than it looks, so it is easy to catch */
.msuite-width-handle {
  position: absolute;
  top: calc(50% - 20px);
  right: -9px;
  width: 16px;
  height: 40px;
  pointer-events: auto;
  touch-action: none;
  cursor: ew-resize;
}
.msuite-width-handle.on-left {
  right: auto;
  left: -9px;
}
.msuite-width-handle::after {
  content: '';
  position: absolute;
  inset: 4px 5px;
  border-radius: 3px;
  background: #2563eb;
  box-shadow: 0 0 0 1px #fff;
}
.msuite-drop-marker {
  position: absolute;
  left: 1rem;
  right: 1rem;
  height: 3px;
  margin-top: -1px;
  pointer-events: none;
  border-radius: 2px;
  background: rgb(37 99 235 / 0.3);
}
/* the third of the line the picture would go to */
.msuite-drop-marker span {
  display: block;
  width: 33.33%;
  height: 100%;
  border-radius: 2px;
  background: #2563eb;
}
.msuite-drop-marker .at-center {
  margin: 0 auto;
}
.msuite-drop-marker .at-right {
  margin-left: auto;
}
</style>
