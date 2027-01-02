<template>
  <LayoutHeader>
    <template #left-header>
      <Breadcrumbs :items="breadcrumbs" />
    </template>
    <template #right-header>
      <!-- still waiting to go out: move it or stop it -->
      <template v-if="isScheduled">
        <Button :label="__('Reschedule')" :disabled="Boolean(busy)" @click="openReschedule">
          <template #prefix><LucideCalendarClock class="size-4" /></template>
        </Button>
        <Button :label="__('Cancel schedule')" theme="red" :disabled="Boolean(busy)" @click="confirmCancel">
          <template #prefix><LucideX class="size-4" /></template>
        </Button>
      </template>
      <Button :label="__('Duplicate')" :loading="busy === 'duplicate'" @click="duplicate">
        <template #prefix><LucideCopy class="size-4" /></template>
      </Button>
      <Button :label="__('Export report')" @click="exporting = true">
        <template #prefix><LucideDownload class="size-4" /></template>
      </Button>
      <Dropdown v-if="menuOptions.length" :options="menuOptions" placement="right">
        <Button :loading="busy === 'menu'">
          <LucideEllipsis class="size-4" />
        </Button>
      </Dropdown>
    </template>
  </LayoutHeader>

  <div class="flex-1 overflow-y-auto">
    <div class="flex flex-col gap-4 px-6 py-5">
      <!-- CRM's own record page has the title and status in its heading, and the time goes beside them -->
      <template v-if="inline">
        <Teleport v-if="headingLine" :to="headingLine">
          <!-- two elements: CRM's own "flex" would win over "max-lg:hidden" on one -->
          <div v-if="sentAt" class="shrink-0 max-lg:hidden">
            <div class="flex items-center gap-1.5 whitespace-nowrap text-sm text-ink-gray-6">
              <LucideClock class="size-3.5" />
              {{ sentAt }}
            </div>
          </div>
        </Teleport>
        <!-- a narrow window or a phone has no room in the heading -->
        <div
          v-if="sentAt"
          class="flex items-center gap-1.5 text-base text-ink-gray-6"
          :class="headingLine && 'lg:hidden'"
        >
          <LucideClock class="size-4" />
          {{ sentAt }}
        </div>
      </template>
      <!-- title and facts -->
      <div v-else class="flex flex-col gap-2">
        <div class="flex flex-wrap items-center gap-3">
          <h1 class="text-2xl font-semibold text-ink-gray-9">{{ broadcast.title }}</h1>
          <Badge
            variant="subtle"
            size="lg"
            :theme="statusTheme(broadcast.status)"
            :label="statusLabel(broadcast.status)"
          />
        </div>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-1 text-base text-ink-gray-6">
          <span v-if="sentAt" class="flex items-center gap-1.5">
            <LucideClock class="size-4" />
            {{ sentAt }}
          </span>
        </div>
      </div>

      <div
        v-for="reason in launchErrors"
        :key="reason"
        class="rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
      >
        {{ reason }}
      </div>

      <!-- performance -->
      <div class="rounded-xl border border-outline-gray-2">
        <div class="flex items-center justify-between border-b border-outline-gray-2 px-5 py-3.5">
          <span class="text-base font-semibold text-ink-gray-9">{{ __('Performance') }}</span>
          <!-- each channel's own numbers, when it has more than one -->
          <div
            v-if="channels.length > 1"
            class="flex items-center gap-0.5 rounded-lg bg-surface-gray-2 p-0.5"
            role="group"
            :aria-label="__('Channel')"
          >
            <button
              v-for="choice in perfChoices"
              :key="choice.value"
              type="button"
              class="rounded-md px-2.5 py-1 text-sm"
              :class="
                perfChannel === choice.value
                  ? 'bg-surface-base font-medium text-ink-gray-9 shadow-sm'
                  : 'text-ink-gray-6 hover:text-ink-gray-8'
              "
              :aria-pressed="perfChannel === choice.value"
              @click="setPerfChannel(choice.value)"
            >
              {{ choice.label }}
            </button>
          </div>
        </div>
        <!-- every number in one row; on a narrow screen in more rows, so that no label is cut -->
        <div class="overflow-hidden">
        <div class="metrics grid" :class="GRID_COLS[metrics.length] || 'grid-cols-5'">
          <div
            v-for="step in metrics"
            :key="step.label"
            class="flex min-w-0 flex-col gap-1 border-l border-t border-outline-gray-2 px-4 py-3.5"
            :class="[
              step.filter && 'cursor-pointer',
              step.filter && (statusFilter === step.filter ? 'bg-surface-gray-2' : 'hover:bg-surface-gray-1'),
            ]"
            :role="step.filter ? 'button' : undefined"
            :tabindex="step.filter ? 0 : undefined"
            :aria-pressed="step.filter ? statusFilter === step.filter : undefined"
            :title="step.filter ? __('Show who: {0}', [step.label]) : undefined"
            @click="step.filter && toggleStatusFilter(step.filter)"
            @keydown.enter.prevent="step.filter && toggleStatusFilter(step.filter)"
          >
            <span class="truncate text-sm text-ink-gray-6">{{ step.label }}</span>
            <span class="text-2xl font-semibold text-ink-gray-9">{{ step.value }}</span>
            <span
              class="truncate text-sm"
              :class="step.warn ? 'text-ink-amber-3' : 'text-ink-gray-6'"
              :title="step.note"
            >
              {{ step.note }}
            </span>
            <div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-gray-3">
              <div
                class="h-full rounded-full"
                :class="step.bad ? 'bg-surface-red-5' : 'bg-surface-blue-3'"
                :style="{ width: `${step.pct}%` }"
              />
            </div>
            <!-- the same number for each channel -->
            <dl v-if="step.split" class="mt-2 flex flex-col gap-1 text-sm">
              <div v-for="part in step.split" :key="part.channel" class="flex justify-between gap-2">
                <dt class="truncate text-ink-gray-6">{{ channelLabel(part.channel) }}</dt>
                <dd class="font-medium tabular-nums text-ink-gray-9" :title="part.hint">{{ part.value }}</dd>
              </div>
            </dl>
          </div>
        </div>
        </div>
        <!-- who it left out, and why -->
        <div v-if="shownSkipped.total" class="border-t border-outline-gray-2 px-5 py-3 text-base">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span class="font-medium text-ink-gray-9">{{ __('Skipped: {0}', [shownSkipped.total]) }}</span>
            <span v-for="(count, reason) in shownSkipped.by_reason" :key="reason" class="text-ink-gray-6">
              {{ __(reason) }}: {{ count }}
            </span>
            <button
              type="button"
              class="inline-flex !h-auto !min-h-0 items-center rounded !border-0 !bg-transparent !p-0 text-sm text-ink-blue-link hover:underline"
              @click="showSkipped = !showSkipped"
            >
              {{ showSkipped ? __('Hide') : __('Show who') }}
            </button>
          </div>
          <div v-if="showSkipped" class="mt-2 divide-y divide-outline-gray-1 rounded-lg border border-outline-gray-2">
            <div
              v-for="(person, idx) in shownSkipped.rows"
              :key="idx"
              class="skipped-row grid grid-cols-[minmax(0,1.2fr)_minmax(0,1.5fr)_minmax(0,1.3fr)] gap-3 px-3 py-2 text-sm"
            >
              <span class="truncate text-ink-gray-9">{{ person.name || '—' }}</span>
              <span class="truncate text-ink-gray-6">
                {{ person.address || '—' }}<template v-if="channels.length > 1"> · {{ channelLabel(person.channel) }}</template>
              </span>
              <span class="truncate text-ink-gray-6">{{ __(person.reason) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 items-start gap-4 xl:grid-cols-3">
        <!-- recipients -->
        <div class="rounded-xl border border-outline-gray-2 xl:col-span-2">
          <div
            class="flex flex-wrap items-center justify-between gap-3 border-b border-outline-gray-2 px-5 py-3"
          >
            <span class="text-base font-semibold text-ink-gray-9">
              {{ __('Recipients') }}
              <span class="font-normal text-ink-gray-5">· {{ recipientTotal }}</span>
            </span>
            <Button
              v-if="statusFilter"
              class="mr-auto"
              :label="__('Showing: {0}', [__(statusFilter)])"
              :title="__('Show everyone')"
              @click="toggleStatusFilter(statusFilter)"
            >
              <template #suffix><LucideX class="size-3.5" /></template>
            </Button>
            <TextInput
              v-model="search"
              class="w-full sm:w-60"
              :placeholder="__('Search recipients')"
            >
              <template #prefix><LucideSearch class="size-4 text-ink-gray-5" /></template>
            </TextInput>
          </div>
          <div
            class="person-row grid gap-4 border-b border-outline-gray-2 px-5 py-2 text-sm text-ink-gray-6"
            :style="rowGrid"
          >
            <span class="person">{{ __('Contact') }}</span>
            <span v-for="ch in perfChannels" :key="ch.channel">{{ channelLabel(ch.channel) }}</span>
          </div>
          <!-- one row per person, with a column for each channel -->
          <div
            v-for="person in recipients"
            :key="person.name"
            :style="rowGrid"
            class="person-row grid items-center gap-4 border-b border-outline-gray-1 px-5 py-2.5 text-base last:border-b-0"
          >
            <span class="person flex min-w-0 items-center gap-3">
              <span
                class="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-gray-3 text-sm font-medium text-ink-gray-8"
              >
                {{ initial(person) }}
              </span>
              <span class="flex min-w-0 flex-col gap-0.5">
                <span class="truncate font-medium leading-5 text-ink-gray-9" :title="personName(person)">
                  {{ personName(person) }}
                </span>
                <!-- the email address, and the phone number below it -->
                <span class="flex min-w-0 flex-col text-sm leading-5 text-ink-gray-5">
                  <span v-for="address in addresses(person)" :key="address" class="max-w-full truncate" :title="address">
                    {{ address }}
                  </span>
                </span>
              </span>
            </span>
            <!-- one line per message: the status, then what can be done with it -->
            <span v-for="ch in perfChannels" :key="ch.channel" class="flex min-w-0 flex-col gap-1">
              <span v-if="!messagesOn(person, ch.channel).length" class="text-ink-gray-5">—</span>
              <template v-for="message in messagesOn(person, ch.channel)" :key="message.name">
                <span class="flex h-6 items-center gap-2 whitespace-nowrap">
                  <!-- why it failed, on hover or keyboard focus; an email's status opens the email.
                       CRM styles every button with a fixed height, so this sets its own -->
                  <Tooltip :disabled="!statusHint(message)" :hover-delay="100">
                    <button
                      v-if="message.channel === 'Email'"
                      type="button"
                      class="inline-flex !h-auto !min-h-0 cursor-pointer rounded-full !border-0 !bg-transparent !p-0 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-outline-gray-4"
                      :aria-label="`${__(message.status)}. ${statusHint(message)}`"
                      @click="openSentEmail(message)"
                    >
                      <Badge variant="subtle" :theme="statusTheme(message.status)" :label="__(message.status)" />
                    </button>
                    <span
                      v-else
                      class="inline-flex rounded-full"
                      :class="statusHint(message) && 'cursor-help focus-visible:outline focus-visible:outline-2 focus-visible:outline-outline-gray-4'"
                      :tabindex="statusHint(message) ? 0 : undefined"
                      :aria-label="statusHint(message) ? `${__(message.status)}. ${statusHint(message)}` : undefined"
                      :role="statusHint(message) ? 'note' : undefined"
                    >
                      <Badge variant="subtle" :theme="statusTheme(message.status)" :label="__(message.status)" />
                    </span>
                    <template #content>
                      <span class="block max-w-72 whitespace-pre-line break-words">{{ statusHint(message) }}</span>
                    </template>
                  </Tooltip>
                  <span v-if="openedText(message)" class="text-sm text-ink-gray-6">{{ openedText(message) }}</span>
                  <button
                    v-if="canRetry(message) || busy === `retry:${message.name}`"
                    type="button"
                    :class="ICON_BUTTON"
                    :disabled="busy === `retry:${message.name}`"
                    :title="busy === `retry:${message.name}` ? __('Retrying…') : __('Retry')"
                    :aria-label="__('Send to {0} again', [message.address])"
                    @click="retryRecipient(message)"
                  >
                    <LucideRotateCw class="size-4" :class="busy === `retry:${message.name}` && 'animate-spin'" />
                  </button>
                </span>
                <!-- the reason itself on a phone, which has no hover -->
                <span v-if="shownReason(message)" class="break-words text-sm leading-5 text-ink-gray-6 sm:hidden">{{ shownReason(message) }}</span>
              </template>
            </span>
          </div>
          <p v-if="!recipients.length" class="px-5 py-6 text-base text-ink-gray-5">
            {{ search || statusFilter ? __('No one matches.') : __('No recipients yet.') }}
          </p>
          <div v-if="recipients.length < recipientTotal" class="px-5 py-3">
            <Button :label="__('Show more')" :loading="busy === 'more'" @click="loadRecipients(true)" />
          </div>
        </div>

        <!-- setup -->
        <div class="rounded-xl border border-outline-gray-2">
          <div class="flex items-center justify-between border-b border-outline-gray-2 px-5 py-3.5">
            <span class="text-base font-semibold text-ink-gray-9">{{ __('Setup') }}</span>
          </div>
          <div class="flex flex-col px-5 py-2">
            <template v-for="group in setup" :key="group.title">
              <div
                v-if="setup.length > 1 && group.title"
                class="pt-3 text-sm font-medium text-ink-gray-7"
              >
                {{ group.title }}
              </div>
              <div
                v-for="item in group.items"
                :key="item.label"
                class="flex items-center justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
              >
                <span class="shrink-0 text-ink-gray-6">{{ item.label }}</span>
                <router-link
                  v-if="item.to"
                  :to="item.to"
                  class="truncate text-right text-ink-gray-9 underline underline-offset-2"
                >
                  {{ item.value }}
                </router-link>
                <a
                  v-else-if="item.href"
                  :href="item.href"
                  target="_blank"
                  class="truncate text-right text-ink-gray-9 underline underline-offset-2"
                >
                  {{ item.value }}
                </a>
                <span v-else class="truncate text-right text-ink-gray-9">{{ item.value }}</span>
              </div>
            </template>
          </div>

          <!-- note -->
          <div class="px-5 pb-4 pt-1">
            <div v-if="editingNote" class="flex flex-col gap-2">
              <FormControl v-model="noteDraft" type="textarea" :rows="3" :placeholder="__('Add a note')" />
              <div class="flex justify-end gap-2">
                <Button :label="__('Cancel')" @click="editingNote = false" />
                <Button
                  variant="solid"
                  :label="__('Save')"
                  :loading="busy === 'note'"
                  @click="saveNote"
                />
              </div>
            </div>
            <button
              v-else-if="broadcast.description"
              class="w-full whitespace-pre-wrap rounded-lg bg-surface-gray-2 px-3 py-2 text-left text-base text-ink-gray-8"
              :title="__('Edit note')"
              @click="startNote"
            >
              {{ broadcast.description }}
            </button>
            <button
              v-else
              class="w-full rounded-lg border border-dashed border-outline-gray-3 py-2 text-base text-ink-gray-6 hover:bg-surface-gray-2"
              @click="startNote"
            >
              + {{ __('Add a note') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- a new send time for a scheduled broadcast -->
  <Dialog v-model:open="reschedule.open" :title="__('Reschedule')" size="sm">
    <template #default>
      <div class="flex flex-col gap-2">
        <span class="text-base text-ink-gray-7">{{ __('Send it at') }}</span>
        <DateTimePicker
          v-model="reschedule.time"
          :placeholder="__('Pick date and time')"
          :min="reschedule.min"
          :error="reschedule.error || undefined"
        />
      </div>
    </template>
    <template #actions>
      <div class="flex justify-end gap-2">
        <Button :label="__('Keep current time')" @click="reschedule.open = false" />
        <Button
          variant="solid"
          :label="__('Reschedule')"
          :loading="busy === 'reschedule'"
          @click="saveReschedule"
        />
      </div>
    </template>
  </Dialog>

  <ExportReportDialog
    v-model:open="exporting"
    :name="name"
    :title="broadcast.title"
    :channels="channels.map((ch) => ({ value: ch.channel, label: channelLabel(ch.channel) }))"
    :initial="{ channel: perfChannel, status: statusFilter, search }"
  />

  <!-- the email one recipient got, and how it reached them -->
  <EmailPreviewDialog
    v-model:open="sentEmail.open"
    :title="__('Email sent to {0}', [sentEmail.person?.recipient_name || sentEmail.person?.address || ''])"
    :email="sentEmail.email"
    :loading="sentEmail.loading"
    :error="sentEmail.error"
    :note="sentEmail.email?.rebuilt && !sentEmail.email?.hidden ? __('Rebuilt from the template: no copy was kept when it was sent, and the template may have changed since.') : ''"
  >
    <template #before>
      <ol class="flex flex-wrap gap-2">
        <li
          v-for="step in deliverySteps"
          :key="step.label"
          class="min-w-[9rem] flex-1 rounded-lg border px-3 py-2"
          :class="step.failed ? 'border-outline-red-2 bg-surface-red-1' : step.at ? 'border-outline-gray-2' : 'border-dashed border-outline-gray-2'"
        >
          <span class="block text-sm" :class="step.failed ? 'text-ink-red-4' : 'text-ink-gray-5'">{{ step.label }}</span>
          <span class="block text-base" :class="step.failed ? 'text-ink-red-4' : step.at ? 'text-ink-gray-9' : 'text-ink-gray-4'">
            {{ step.text }}
          </span>
        </li>
      </ol>
    </template>
  </EmailPreviewDialog>
</template>

<script setup>
// Read-only report of a launched broadcast: what went out, how it did, who
// got it and how it was set up. Shown in place of the editor once a broadcast
// can no longer be changed.
import LayoutHeader from '@/components/LayoutHeader.vue'
import { headerBox } from '@/parts.js'
import EmailPreviewDialog from '@/components/EmailPreviewDialog.vue'
import ExportReportDialog from '@/components/ExportReportDialog.vue'
import { siteTimeNow, statusLabel } from '@/utils'
import { confirmDeleteRecord } from '@/utils/deleteRecord'
import LucideCalendarClock from '~icons/lucide/calendar-clock'
import LucideX from '~icons/lucide/x'
import LucideClock from '~icons/lucide/clock'
import LucideCopy from '~icons/lucide/copy'
import LucideDownload from '~icons/lucide/download'
import LucideEllipsis from '~icons/lucide/ellipsis'
import LucideRotateCw from '~icons/lucide/rotate-cw'
import LucideSearch from '~icons/lucide/search'
import {
  Badge,
  Breadcrumbs,
  DateTimePicker,
  Dialog,
  Dropdown,
  FormControl,
  TextInput,
  Tooltip,
  call,
  dayjs,
  toast,
} from 'frappe-ui'
import { globalStore } from '@/stores/global'
import { computed, inject, onBeforeUnmount, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  broadcast: { type: Object, required: true },
})
const emit = defineEmits(['reload'])

const API = 'msuite_campaigns.broadcast.api.v1.broadcast'
const PAGE = 50
const ACTIVE_STATUSES = ['Queued', 'In Progress']
const REFRESH_MS = 5000
const SCHEDULED_REFRESH_MS = 30000
const STATUS_THEMES = {
  Draft: 'gray',
  Scheduled: 'blue',
  Queued: 'blue',
  'In Progress': 'orange',
  Paused: 'orange',
  Completed: 'green',
  'Partially Failed': 'orange',
  Failed: 'red',
  Cancelled: 'gray',
  Sent: 'blue',
  Delivered: 'green',
  Read: 'green',
  Bounced: 'red',
  Unsubscribed: 'gray',
  Retrying: 'orange',
  Sending: 'orange',
}
// Clicks are hidden in CRM for now. Set to true to show them again.
const SHOW_CLICKS = false

const ICON_BUTTON =
  'inline-flex !size-6 !min-h-0 shrink-0 items-center justify-center rounded !border-0 !bg-transparent !p-0 text-ink-gray-6 hover:!bg-surface-gray-3 hover:text-ink-gray-9 disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-outline-gray-4'

const router = useRouter()
const { $dialog } = globalStore()
const busy = ref('')
const exporting = ref(false)

const channels = computed(() => props.broadcast.channels || [])

// Why channels were not sent. It is also shown while a broadcast is still going out, because AWS
// can stop halfway through a list. For a channel that completed it is not news any more.
const launchErrors = computed(() => {
  if (!props.broadcast.launch_error) return []
  const open = channels.value.filter((c) => c.launch_error && c.status !== 'Completed')
  return [...new Set(open.map((c) => c.launch_error))]
})
const name = computed(() => props.broadcast.name)

const breadcrumbs = computed(() => [
  { label: __('Broadcasts'), route: { name: 'Broadcasts' } },
  { label: props.broadcast.title || name.value, route: { name: 'Broadcast', params: { docname: name.value } } },
])

// WhatsApp is a product name: a site's translation of the word must not rename the channel
function channelLabel(channel) {
  return channel === 'WhatsApp' ? channel : __(channel)
}

function statusTheme(status) {
  return STATUS_THEMES[status] || 'gray'
}

// --- the email one recipient got ---
const sentEmail = ref({ open: false, loading: false, error: '', email: null, person: null })

async function openSentEmail(person) {
  sentEmail.value = { open: true, loading: true, error: '', email: null, person }
  try {
    const email = await call(`${API}.get_sent_email`, { name: name.value, recipient: person.name })
    sentEmail.value = { ...sentEmail.value, email: { recipient_name: person.recipient_name, ...email } }
  } catch (err) {
    sentEmail.value = { ...sentEmail.value, error: err.messages?.[0] || __('Could not load the email') }
  } finally {
    sentEmail.value = { ...sentEmail.value, loading: false }
  }
}

// How the email reached them: each step with its time, or where it stopped.
const deliverySteps = computed(() => {
  const e = sentEmail.value.email
  if (!e) return []
  const step = (label, at) => ({ label, at, text: at ? formatTime(at) : '—' })
  // No Delivered step: email gets no delivery receipt
  const steps = [step(__('Sent'), e.sent_at), step(__('Opened'), e.opened_at)]
  if (SHOW_CLICKS) steps.push(step(__('Clicked'), e.clicked_at))
  if (['Failed', 'Bounced'].includes(e.status)) {
    steps.push({ label: __(e.status), failed: true, at: true, text: e.failure_label || e.failure_reason || __(e.status) })
  } else if (!e.sent_at) {
    steps.unshift({ label: __('Status'), at: true, text: __(e.status) })
  }
  return steps
})

function formatTime(value) {
  return value ? dayjs(value).format('D MMM YYYY, h:mm a') : ''
}

function sum(field) {
  return channels.value.reduce((total, ch) => total + (ch[field] || 0), 0)
}

// A whole percent that never says "all" or "none" when it is not: 199 of 200
// is 99%, 1 of 1000 is 1%, and nothing goes above 100%.
function pct(part, whole) {
  if (!whole || !part) return 0
  if (part >= whole) return 100
  return Math.min(99, Math.max(1, Math.round((part / whole) * 100)))
}

// --- facts line ---

// When it went out, or, while still scheduled, when it will: the broadcast's
// time, or the earliest channel time when each channel has its own.
const inline = inject('msuite-inline', false)
// the part of CRM's heading with the title and status; on a phone our buttons are not in the heading
const headingLine = computed(() => headerBox.value?.closest('header')?.firstElementChild)

const sentAt = computed(() => {
  const b = props.broadcast
  if (b.status !== 'Scheduled') return formatTime(b.launched_at || b.scheduled_time)
  const times = channels.value
    .filter((ch) => ch.status === 'Scheduled' && ch.scheduled_time)
    .map((ch) => ch.scheduled_time)
    .sort()
  const at = formatTime(times[0] || b.scheduled_time)
  return at ? __('Scheduled for {0}', [at]) : ''
})

// --- performance ---
// All channels together, or the one picked in the Performance header.
const perfChannel = ref('')
const perfChoices = computed(() => [
  { value: '', label: __('All') },
  ...channels.value.map((ch) => ({ value: ch.channel, label: channelLabel(ch.channel) })),
])
const perfChannels = computed(() =>
  perfChannel.value ? channels.value.filter((ch) => ch.channel === perfChannel.value) : channels.value,
)
function perfSum(field) {
  return perfChannels.value.reduce((total, ch) => total + (ch[field] || 0), 0)
}
// The recipients below show the same channel
function setPerfChannel(channel) {
  perfChannel.value = channel
  loadRecipients()
}

// Email counts opens; WhatsApp and SMS count read receipts.
const hasEmail = computed(() => perfChannels.value.some((ch) => ch.channel === 'Email'))
const openedLabel = computed(() => (hasEmail.value ? __('Opened') : __('Read')))

const funnel = computed(() => {
  const recipientsN = perfSum('recipient_count')
  const sent = perfSum('sent_count')
  // Delivered is a provider's receipt: WhatsApp and SMS send one, email does
  // not (SMTP, Gmail and Outlook never confirm delivery), so email leaves it out.
  const receipted = perfChannels.value.filter((ch) => ch.channel !== 'Email')
  const delivered = receipted.reduce((total, ch) => total + (ch.delivered_count || 0), 0)
  const receiptedSent = receipted.reduce((total, ch) => total + (ch.sent_count || 0), 0)
  const opened = perfChannels.value.reduce(
    (total, ch) => total + (ch.channel === 'Email' ? ch.opened_count || 0 : ch.read_count || 0),
    0,
  )
  const openBase = hasEmail.value ? sent : delivered || sent
  const clicked = perfSum('clicked_count')
  return [
    { label: __('Sent'), value: sent, filter: 'Sent', pct: pct(sent, recipientsN), note: __('{0}% of recipients', [pct(sent, recipientsN)]) },
    ...(receipted.length ? [{
      label: __('Delivered'),
      value: delivered,
      filter: 'Delivered',
      pct: pct(delivered, receiptedSent),
      warn: receiptedSent > 0 && delivered === 0,
      note:
        receiptedSent > 0 && delivered === 0
          ? __('No delivery receipts yet')
          : __('{0}% of sent', [pct(delivered, receiptedSent)]),
    }] : []),
    {
      label: openedLabel.value,
      value: opened,
      // Email counts opens, WhatsApp and SMS count reads
      filter: hasEmail.value ? 'Opened' : 'Read',
      pct: pct(opened, openBase),
      note: openBase !== sent
        ? __('{0}% of delivered', [pct(opened, openBase)])
        : __('{0}% of sent', [pct(opened, openBase)]),
    },
    ...(SHOW_CLICKS
      ? [{ label: __('Clicked'), value: clicked, pct: pct(clicked, opened), note: __('{0}% of opened', [pct(clicked, opened)]) }]
      : []),
  ]
})

// Problems. A failed message was never sent, so failures are a share of the
// recipients; bounces and unsubscribes are a share of what was sent.
const extras = computed(() => {
  const sent = perfSum('sent_count')
  const recipientsN = perfSum('recipient_count')
  const failed = perfSum('failed_count')
  const share = (n) => ({ pct: pct(n, sent), note: __('{0}% of sent', [pct(n, sent)]) })
  return [
    {
      label: __('Failed'),
      value: failed,
      bad: true,
      filter: 'Failed',
      pct: pct(failed, recipientsN),
      note: __('{0}% of recipients', [pct(failed, recipientsN)]),
    },
    { label: __('Bounced'), value: perfSum('bounced_count'), bad: true, filter: 'Bounced', ...share(perfSum('bounced_count')) },
    { label: __('Unsubscribed'), value: perfSum('unsubscribed_count'), bad: true, filter: 'Unsubscribed', ...share(perfSum('unsubscribed_count')) },
  ]
})

// What each channel adds to a number, by the filter of its tile. Email has no delivery receipt.
const CHANNEL_COUNTS = {
  Sent: (ch) => ch.sent_count,
  Delivered: (ch) => (ch.channel === 'Email' ? null : ch.delivered_count),
  Opened: (ch) => (ch.channel === 'Email' ? ch.opened_count : ch.read_count),
  Read: (ch) => ch.read_count,
  Failed: (ch) => ch.failed_count,
  Bounced: (ch) => ch.bounced_count,
  Unsubscribed: (ch) => ch.unsubscribed_count,
}
function splitByChannel(filter) {
  const count = CHANNEL_COUNTS[filter]
  if (!count || perfChannels.value.length < 2) return null
  return perfChannels.value.map((ch) => {
    const value = count(ch)
    return value === null
      ? { channel: ch.channel, value: '—', hint: __('Email gives no delivery receipt') }
      : { channel: ch.channel, value: value || 0 }
  })
}

const metrics = computed(() =>
  [...funnel.value, ...extras.value].map((step) => ({ ...step, split: splitByChannel(step.filter) })),
)
const GRID_COLS = { 4: 'grid-cols-4', 5: 'grid-cols-5', 6: 'grid-cols-6', 7: 'grid-cols-7' }

// --- setup ---
function deskLink(doctype, value) {
  return value ? `/desk/${doctype.toLowerCase().replace(/ /g, '-')}/${encodeURIComponent(value)}` : ''
}

function channelItems(ch) {
  if (ch.channel === 'Email')
    return [
      { label: __('Send from'), value: ch.email_account || '—' },
      { label: __('Template'), value: ch.email_template || '—', href: deskLink('Email Template', ch.email_template) },
      { label: __('Subject'), value: ch.subject_override || __('From template') },
      { label: __('Sender name'), value: ch.from_name || __('Account default') },
    ]
  if (ch.channel === 'WhatsApp')
    return [
      { label: __('Send from'), value: ch.whatsapp_account || '—' },
      { label: __('Template'), value: ch.whatsapp_template || '—', href: deskLink('WhatsApp Templates', ch.whatsapp_template) },
      ...(ch.from_number ? [{ label: __('From number'), value: ch.from_number }] : []),
    ]
  return [
    { label: __('Send from'), value: ch.sms_account || '—' },
    { label: __('Template'), value: ch.sms_template || '—' },
  ]
}

// What fills a template variable: a field of each record, a column of the list, or the same text for everyone
const PERSON_LABELS = { recipient_name: __('Name'), first_name: __('First name') }
function variableFill(v) {
  if (v.fill_type === 'Fixed text') return v.value ? `"${v.value}"` : __('Empty text')
  if (v.fill_type === 'List column') return PERSON_LABELS[v.field] || __('{0} column of the list', [v.field])
  return v.field ? __('{0} field', [v.field]) : '—'
}

const setup = computed(() => {
  const b = props.broadcast
  const variables = (b.template_variable_map || []).filter((v) => v.variable)
  const groups = channels.value.map((ch) => ({
    title: channelLabel(ch.channel),
    items: channelItems(ch),
  }))
  groups.push({
    title: __('Broadcast'),
    items: [
      b.recipient_source === 'Recipient List' && b.recipient_list
        ? { label: __('Audience'), value: b.recipient_list, to: { name: 'Recipient List', params: { docname: b.recipient_list } } }
        : { label: __('Audience'), value: __('Added by hand') },
      ...(variables.length
        ? variables.map((v) => ({ label: `{{ ${v.variable} }}`, value: variableFill(v) }))
        : [{ label: __('Variables'), value: __('Not used') }]),
      // the campaign is hidden in CRM for now, as on the broadcast form
    ],
  })
  return groups
})

// --- recipients ---
// People, each with their messages: a person on WhatsApp and Email is one row
const recipients = ref([])
const recipientTotal = ref(0)
const search = ref('')
// Clicking a number (Sent, Opened, Failed, ...) lists only those people
const statusFilter = ref('')

function toggleStatusFilter(status) {
  statusFilter.value = statusFilter.value === status ? '' : status
  loadRecipients()
}

const rowGrid = computed(() => ({
  '--channels': perfChannels.value.length || 1,
}))

function messagesOn(person, channel) {
  return person.messages.filter((message) => message.channel === channel)
}

function personName(person) {
  return person.recipient_name || addresses(person)[0]
}

// Email first, whichever channel was sent first
function addresses(person) {
  const isEmail = (message) => message.channel === 'Email'
  const messages = [...person.messages.filter(isEmail), ...person.messages.filter((message) => !isEmail(message))]
  return [...new Set(messages.map((message) => message.address))]
}

// Meta's error code, at the start of a WhatsApp failure: "[131049] ..." or "(#131026) ..."
// or after a text of the WhatsApp app: "Invalid Value — ... ((#131009) ...)"
const META_CODE = /^\s*\[(\d+)\]|(?:^\s*|\()\(#(\d+)\)/

// The plain reason, then the provider's own words when they say more. For WhatsApp only the
// error code: Meta's words are already explained, and stay in the exported report.
function failureText(message) {
  const code = message.failure_label && message.failure_reason?.match(META_CODE)
  if (code) return `${message.failure_label} ${__('(Error {0})', [code[1] || code[2]])}`
  return [...new Set([message.failure_label, message.failure_reason])].filter(Boolean).join(' — ')
}

// Shown under the status of a message that did not arrive, on a phone only: it has no hover
const shownReason = (message) =>
  ['Failed', 'Bounced', 'Retrying'].includes(message.status) ? message.failure_label || message.failure_reason || '' : ''

// Shown on hover over a status: why it failed, and that an email opens on click
function statusHint(message) {
  const open = message.channel === 'Email' ? __('Click to view email and delivery') : ''
  return [failureText(message), open].filter(Boolean).join('\n')
}

// What the status does not say: an email that was opened, and a click
function openedText(message) {
  const opened = message.opened_at || message.read_at
  const parts = []
  if (opened && message.status !== 'Read') parts.push(message.channel === 'Email' ? __('Opened') : __('Read'))
  if (SHOW_CLICKS && message.clicked_at) parts.push(__('Clicked'))
  return parts.join(' · ')
}

async function loadRecipients(more = false) {
  if (more) busy.value = 'more'
  const term = search.value
  const status = statusFilter.value
  const channel = perfChannel.value
  try {
    const res = await call(`${API}.get_broadcast_recipients`, {
      name: name.value,
      search: term,
      status,
      channel,
      start: more ? recipients.value.length : 0,
      length: PAGE,
      by_person: 1,
    })
    if (term !== search.value || status !== statusFilter.value || channel !== perfChannel.value) return
    recipients.value = more ? [...recipients.value, ...(res?.rows || [])] : res?.rows || []
    recipientTotal.value = res?.total || 0
    noRetry.value = res?.no_retry || []
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not load the recipients'))
  } finally {
    if (more) busy.value = ''
  }
}

let searchTimer = null
// After an action (cancel, pause, resume, retry) the broadcast reloads; its
// recipients changed too, so load them again.
watch(
  () => [props.broadcast.status, props.broadcast.modified],
  () => {
    loadRecipients()
    loadSkipped()
  },
)

// --- skipped: left out at launch, or already unsubscribed when it was sent ---
const skipped = ref({ total: 0, by_reason: {}, rows: [] })
// the skipped people of the channel picked under Performance; the server counts the same rows
const shownSkipped = computed(() => {
  if (!perfChannel.value) return skipped.value
  const rows = (skipped.value.rows || []).filter((row) => row.channel === perfChannel.value)
  const by_reason = {}
  for (const row of rows) by_reason[row.reason] = (by_reason[row.reason] || 0) + 1
  return { total: rows.length, by_reason, rows }
})
const showSkipped = ref(false)
async function loadSkipped() {
  try {
    skipped.value = (await call(`${API}.get_broadcast_skipped`, { name: name.value })) || skipped.value
  } catch {
    // the rest of the report still shows
  }
}
loadSkipped()

watch(search, () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => loadRecipients(), 300)
})

loadRecipients()

// Keep the numbers fresh while it is still sending, and see when a scheduled one starts.
const hasStatus = (statuses) => channels.value.some((ch) => statuses.includes(ch.status))
const refreshEvery = computed(() => {
  if (hasStatus(ACTIVE_STATUSES)) return REFRESH_MS
  return hasStatus(['Scheduled']) ? SCHEDULED_REFRESH_MS : 0
})
let refreshTimer = null
watch(
  refreshEvery,
  (every) => {
    clearInterval(refreshTimer)
    if (every)
      refreshTimer = setInterval(() => {
        emit('reload')
        if (!search.value) loadRecipients()
      }, every)
  },
  { immediate: true },
)
onBeforeUnmount(() => {
  closed = true
  clearInterval(refreshTimer)
  clearTimeout(searchTimer)
})

// --- actions ---
async function duplicate() {
  busy.value = 'duplicate'
  try {
    const copy = await call(`${API}.clone_broadcast`, { name: name.value })
    toast.success(__('Copied to a new draft'))
    router.push({ name: 'Broadcast', params: { docname: copy.name } })
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not duplicate the broadcast'))
  } finally {
    busy.value = ''
  }
}

// The server refuses these too: NEVER_RETRY_ERROR_CODES in broadcast/constants.py
const NEVER_RETRY = ['INVALID_ADDRESS', 'SUPPRESSED_OPT_OUT', 'SUPPRESSED_INVALID']

// Channels whose failed messages are never sent again: WhatsApp with a marketing template. It comes
// with the recipients, and until then no Retry shows.
const noRetry = ref(null)

function channelCanRetry(channel) {
  return Boolean(noRetry.value) && !noRetry.value.includes(channel)
}

// One failed recipient sent again. Some can never be, and a channel
// still sending picks up nothing new, so those get no Retry.
function canRetry(person) {
  if (!channelCanRetry(person.channel)) return false
  if (person.status !== 'Failed' || NEVER_RETRY.includes(person.error_code)) return false
  const ch = channels.value.find((c) => c.channel === person.channel)
  return !ch || ['Failed', 'Partially Failed'].includes(ch.status)
}

// The server gives a WhatsApp retry up after 5 seconds. Only a message that is going out at
// that moment takes longer, and then the page stops asking after RETRY_POLL_MS.
const RETRY_POLL_MS = 20000
let closed = false

// Waits for the result of a retry, and shows each status in the row
async function waitForRetry(recipient) {
  const until = Date.now() + RETRY_POLL_MS
  let result = null
  while (!closed && Date.now() < until) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    result = await call(`${API}.get_retry_result`, { name: name.value, recipient })
    // looked up each time: the list may have been loaded again
    for (const person of recipients.value) {
      const message = person.messages.find((m) => m.name === recipient)
      if (message) Object.assign(message, result)
    }
    if (result.status !== 'Retrying') break
  }
  return result
}

async function retryRecipient(person) {
  const who = person.recipient_name || person.address
  busy.value = `retry:${person.name}`
  try {
    await call(`${API}.retry_broadcast_recipient`, { name: name.value, recipient: person.name })
    if (person.channel === 'WhatsApp') {
      Object.assign(person, { status: 'Retrying', failure_label: '', failure_reason: '' })
      const result = await waitForRetry(person.name)
      if (closed) return
      if (result?.status === 'Failed') toast.error(__('Could not send to {0}: {1}', [who, failureText(result)]))
      else if (result?.status === 'Retrying') toast.success(__('Retrying {0}', [who]))
      else toast.success(__('Sent to {0}', [who]))
    } else {
      toast.success(__('Retrying {0}', [who]))
    }
    emit('reload')
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not retry'))
  } finally {
    busy.value = ''
  }
}

async function runAction(method, done) {
  busy.value = 'menu'
  try {
    await call(`${API}.${method}`, { name: name.value })
    toast.success(done)
    emit('reload')
  } catch (err) {
    toast.error(err.messages?.[0] || __('That did not work'))
  } finally {
    busy.value = ''
  }
}

// --- a scheduled broadcast: reschedule or cancel ---
const isScheduled = computed(() => props.broadcast.status === 'Scheduled')
const reschedule = ref({ open: false, time: '', min: '', error: '' })

function openReschedule() {
  const current = sentAtTime()
  reschedule.value = { open: true, time: current, min: siteTimeNow(), error: '' }
}

// The waiting channels' send time, as saved: the broadcast's time, or the
// earliest channel time when each channel has its own.
function sentAtTime() {
  const times = channels.value
    .filter((ch) => ch.status === 'Scheduled' && ch.scheduled_time)
    .map((ch) => ch.scheduled_time)
    .sort()
  return times[0] || props.broadcast.scheduled_time || ''
}

async function saveReschedule() {
  const time = reschedule.value.time
  if (!time || time <= siteTimeNow()) {
    reschedule.value.error = __('Pick a time in the future')
    return
  }
  busy.value = 'reschedule'
  try {
    await call(`${API}.reschedule_broadcast`, { name: name.value, scheduled_time: time })
    reschedule.value.open = false
    toast.success(__('Broadcast rescheduled'))
    emit('reload')
  } catch (err) {
    reschedule.value.error = err.messages?.[0] || __('Could not reschedule the broadcast')
  } finally {
    busy.value = ''
  }
}

function confirmCancel() {
  $dialog({
    title: isScheduled.value ? __('Cancel the scheduled send?') : __('Cancel this broadcast?'),
    message: isScheduled.value
      ? __('Nothing will go out. This cannot be undone; you can duplicate the broadcast to send it later.')
      : __('Messages not sent yet will not go out. This cannot be undone.'),
    size: 'sm',
    actions: [
      { label: __('Keep it'), onClick: ({ close }) => close() },
      {
        label: __('Cancel broadcast'),
        variant: 'solid',
        theme: 'red',
        onClick: ({ close }) => {
          close()
          runAction('cancel_broadcast', __('Broadcast cancelled'))
        },
      },
    ],
  })
}

function confirmDelete() {
  confirmDeleteRecord({
    name: name.value,
    label: props.broadcast.title || name.value,
    method: 'msuite_campaigns.broadcast.api.v1.broadcast.delete_broadcasts',
    note: 'The broadcast and its recipient report are deleted. This cannot be undone.',
    unlinkNote: 'Messages sent by this broadcast still point at it. The messages are kept, but they will no longer show which broadcast sent them. This cannot be undone.',
    onDeleted: () => router.push({ name: 'Broadcasts' }),
  })
}

const menuOptions = computed(() => {
  const statuses = channels.value.map((ch) => ch.status)
  const options = []
  if (statuses.some((s) => ACTIVE_STATUSES.includes(s)))
    options.push({ label: __('Pause'), icon: 'pause', onClick: () => runAction('pause_broadcast', __('Broadcast paused')) })
  if (statuses.includes('Paused'))
    options.push({ label: __('Resume'), icon: 'play', onClick: () => runAction('resume_broadcast', __('Broadcast resumed')) })
  if (channels.value.some((ch) => ch.failed_count > 0 && channelCanRetry(ch.channel)))
    options.push({ label: __('Retry failed'), icon: 'rotate-cw', onClick: () => runAction('retry_failed_broadcast', __('Retrying the failed messages')) })
  // a scheduled one has its own Cancel schedule button in the header
  if (!isScheduled.value && statuses.some((s) => ['Scheduled', 'Queued', 'In Progress', 'Paused'].includes(s)))
    options.push({ label: __('Cancel broadcast'), icon: 'x', onClick: confirmCancel })
  // a broadcast that is sending cannot be deleted
  if (!statuses.some((s) => ACTIVE_STATUSES.includes(s)))
    options.push({ label: __('Delete'), icon: 'trash-2', theme: 'red', onClick: confirmDelete })
  return options
})

// --- note ---
const editingNote = ref(false)
const noteDraft = ref('')

function startNote() {
  noteDraft.value = props.broadcast.description || ''
  editingNote.value = true
}

async function saveNote() {
  busy.value = 'note'
  try {
    await call('frappe.client.set_value', {
      doctype: 'Broadcast',
      name: name.value,
      fieldname: 'description',
      value: noteDraft.value.trim(),
    })
    editingNote.value = false
    emit('reload')
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not save the note'))
  } finally {
    busy.value = ''
  }
}

function initial(person) {
  return (personName(person) || '?').trim().charAt(0).toUpperCase()
}
</script>

<style scoped>
/* CRM's stylesheet loads after this app's, so its plain utilities would beat
   responsive ones here: what changes with the width is set in this style. */

/* each number draws its left and top line; the outer ones are cut off */
.metrics {
  margin: -1px 0 0 -1px;
}
.person-row {
  grid-template-columns: minmax(0, 2fr) repeat(var(--channels), minmax(0, 1fr));
}
@media (max-width: 1100px) {
  .metrics {
    grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
  }
}
@media (max-width: 639px) {
  /* the contact on its own line, and the channels below it */
  .person-row {
    grid-template-columns: repeat(var(--channels), minmax(0, 1fr));
    row-gap: 0.5rem;
  }
  .person-row .person {
    grid-column: 1 / -1;
  }
  .skipped-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.125rem;
  }
}
</style>
