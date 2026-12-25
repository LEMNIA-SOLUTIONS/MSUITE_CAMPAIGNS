<template>
  <div class="wa-chat">
    <div v-if="message.sender?.name" class="wa-chat-top">
      <img v-if="logo && logo !== brokenLogo" :src="logo" alt="" class="wa-chat-logo" @error="brokenLogo = logo" />
      <span v-else class="wa-chat-logo" aria-hidden="true">{{ message.sender.name.trim().charAt(0).toUpperCase() }}</span>
      <span class="min-w-0">
        <span class="wa-chat-name">
          <span class="truncate">{{ message.sender.name }}</span>
          <LucideBadgeCheck v-if="message.sender.is_verified" class="wa-chat-badge" role="img" :aria-label="__('Verified business')" />
        </span>
        <span class="wa-chat-meta">{{ __('Business account') }}</span>
      </span>
    </div>

    <div class="wa-chat-messages">
      <p class="wa-chat-day">{{ __('Today') }}</p>
      <div class="wa-chat-bubble">
        <template v-if="isMedia">
          <img
            v-if="message.header_type === 'IMAGE' && media && media !== brokenMedia"
            :src="media"
            :alt="__('Image')"
            class="wa-chat-media"
            @error="brokenMedia = media"
          />
          <video
            v-else-if="message.header_type === 'VIDEO' && media && media !== brokenMedia"
            :src="media"
            controls
            preload="metadata"
            class="wa-chat-media"
            @error="brokenMedia = media"
          />
          <div v-else class="wa-chat-file" :class="{ 'is-document': message.header_type === 'DOCUMENT' }">
            <component :is="mediaKind.icon" class="size-5 shrink-0" />
            <span class="truncate">{{ (message.header_type === 'DOCUMENT' && message.media?.name) || __(mediaKind.label) }}</span>
          </div>
        </template>
        <div class="wa-chat-content">
          <p v-if="message.header" class="wa-chat-header">{{ message.header }}</p>
          <p class="wa-chat-text"><StyledText :parts="styledParts(message.body || '')" /></p>
          <p v-if="message.footer" class="wa-chat-meta">{{ message.footer }}</p>
          <p class="wa-chat-time">{{ time }}</p>
        </div>
        <template v-if="buttons.length">
          <span v-for="(button, idx) in shownButtons" :key="idx" class="wa-chat-button">
            <component :is="button.icon" v-if="button.icon" class="size-4 shrink-0" />
            <span class="truncate">{{ button.label }}</span>
          </span>
          <button v-if="shownButtons.length < buttons.length" type="button" class="wa-chat-button" @click="isExpanded = true">
            <LucideList class="size-4 shrink-0" />
            {{ __('See all options') }}
          </button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
// One received message, drawn as WhatsApp draws it: the business with its logo on
// top, then the bubble with header, styled text, footer, time and buttons. The
// colours are WhatsApp's own, for CRM's light and dark theme.
import LucideBadgeCheck from '~icons/lucide/badge-check'
import LucideCopy from '~icons/lucide/copy'
import LucideExternalLink from '~icons/lucide/external-link'
import LucideFile from '~icons/lucide/file'
import LucideImage from '~icons/lucide/image'
import LucideList from '~icons/lucide/list'
import LucideMapPin from '~icons/lucide/map-pin'
import LucidePhone from '~icons/lucide/phone'
import LucideReply from '~icons/lucide/reply'
import LucideVideo from '~icons/lucide/video'
import { computed, h, ref, watch } from 'vue'
import { styledParts } from '@/utils/whatsappText'

const props = defineProps({
  // the answer of preview_whatsapp
  message: { type: Object, required: true },
})

const MEDIA = {
  IMAGE: { icon: LucideImage, label: 'Image' },
  VIDEO: { icon: LucideVideo, label: 'Video' },
  DOCUMENT: { icon: LucideFile, label: 'Document' },
  LOCATION: { icon: LucideMapPin, label: 'Location' },
  PRODUCT: { icon: LucideImage, label: 'Product' },
}
const BUTTON_ICONS = {
  'Quick Reply': LucideReply,
  'Visit Website': LucideExternalLink,
  'Call Phone': LucidePhone,
  'Voice Call': LucidePhone,
  'Copy Offer Code': LucideCopy,
}
// WhatsApp shows at most three buttons; with more, two and "See all options"
const MAX_BUTTONS = 3

const StyledText = ({ parts }) => parts.map((part) => (part.tag ? h(part.tag, StyledText({ parts: part.parts })) : part.text))
StyledText.props = ['parts']

// an address that did not load; the initial or a placeholder is drawn instead
const brokenLogo = ref('')
const brokenMedia = ref('')
const isExpanded = ref(false)

const logo = computed(() => webAddress(props.message.sender?.logo))
const media = computed(() => webAddress(props.message.media?.url))
const mediaKind = computed(() => MEDIA[props.message.header_type] || MEDIA.DOCUMENT)
const isMedia = computed(() => Boolean(props.message.header_type) && props.message.header_type !== 'TEXT')
const buttons = computed(() =>
  (props.message.buttons || []).map((label, idx) => ({ label, icon: BUTTON_ICONS[props.message.button_types?.[idx]] })),
)
const shownButtons = computed(() =>
  isExpanded.value || buttons.value.length <= MAX_BUTTONS ? buttons.value : buttons.value.slice(0, MAX_BUTTONS - 1),
)
const time = computed(() => props.message && new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }))

/** A file of this site or a web address, else ''. */
function webAddress(url) {
  return /^(https?:\/\/|\/(?!\/))/i.test(url || '') ? url : ''
}

watch(
  () => props.message.template_name,
  () => (isExpanded.value = false),
)
</script>

<style>
.wa-chat {
  --wa-top: #f0f2f5;
  --wa-back: #efeae2;
  --wa-bubble: #ffffff;
  --wa-text: #111b21;
  --wa-meta: #667781;
  --wa-link: #027eb5;
  --wa-line: rgb(17 27 33 / 10%);
  overflow: hidden;
  border-radius: 12px;
  background: var(--wa-back);
  color: var(--wa-text);
}
html[data-theme='dark'] .wa-chat {
  --wa-top: #202c33;
  --wa-back: #0b141a;
  --wa-bubble: #202c33;
  --wa-text: #e9edef;
  --wa-meta: #8696a0;
  --wa-link: #53bdeb;
  --wa-line: rgb(134 150 160 / 20%);
}
.wa-chat-top {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--wa-line);
  background: var(--wa-top);
}
.wa-chat-logo {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #00a884;
  color: #ffffff;
  font-size: 18px;
  font-weight: 600;
  object-fit: cover;
}
img.wa-chat-logo {
  background: #ffffff;
}
.wa-chat-name {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.3;
}
.wa-chat-badge {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  fill: #0a7cff;
  color: #ffffff;
}
.wa-chat-meta {
  display: block;
  color: var(--wa-meta);
  font-size: 13px;
  line-height: 1.4;
}
.wa-chat-messages {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 20px 20px;
}
.wa-chat-day {
  align-self: center;
  padding: 5px 12px;
  border-radius: 8px;
  background: var(--wa-bubble);
  color: var(--wa-meta);
  font-size: 12px;
  box-shadow: 0 1px 1px rgb(11 20 26 / 13%);
}
.wa-chat-bubble {
  position: relative;
  width: fit-content;
  min-width: 200px;
  max-width: min(340px, 92%);
  border-radius: 0 8px 8px 8px;
  background: var(--wa-bubble);
  box-shadow: 0 1px 1px rgb(11 20 26 / 13%);
}
.wa-chat-bubble::before {
  position: absolute;
  top: 0;
  left: -8px;
  border-top: 10px solid var(--wa-bubble);
  border-left: 8px solid transparent;
  content: '';
}
.wa-chat-media {
  display: block;
  width: calc(100% - 8px);
  max-height: 240px;
  margin: 4px 4px 0;
  border-radius: 6px;
  object-fit: cover;
}
.wa-chat-file {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 130px;
  margin: 4px 4px 0;
  padding: 12px;
  border-radius: 6px;
  background: var(--wa-line);
  color: var(--wa-meta);
  font-size: 14px;
}
.wa-chat-file.is-document {
  justify-content: flex-start;
  min-height: 0;
}
.wa-chat-content {
  padding: 7px 9px 6px;
}
.wa-chat-header {
  margin-bottom: 4px;
  font-size: 15px;
  font-weight: 600;
}
.wa-chat-text {
  overflow-wrap: anywhere;
  font-size: 14.2px;
  line-height: 1.4;
  white-space: pre-wrap;
}
.wa-chat-text strong {
  font-weight: 700;
}
.wa-chat-text em {
  font-style: italic;
}
.wa-chat-text + .wa-chat-meta {
  margin-top: 4px;
}
.wa-chat-time {
  color: var(--wa-meta);
  font-size: 11px;
  text-align: end;
}
.wa-chat-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 10px 12px;
  border-top: 1px solid var(--wa-line);
  color: var(--wa-link);
  font-size: 14px;
  font-weight: 500;
}
</style>
