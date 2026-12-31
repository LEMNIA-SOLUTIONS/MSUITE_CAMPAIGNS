<template>
  <!-- once launched, a read-only report takes the editor's place -->
  <BroadcastReport
    v-if="showReport"
    :broadcast="reportDoc"
    @reload="load({ silent: true })"
  />
  <template v-else>
  <LayoutHeader>
    <template #left-header>
      <div class="flex items-center gap-2">
        <Breadcrumbs :items="breadcrumbs" />
        <Badge
          v-if="isNew || dirty"
          variant="subtle"
          :label="__('Not saved')"
        />
        <Badge
          v-else
          variant="subtle"
          :theme="statusTheme(doc.status)"
          :label="statusLabel(doc.status)"
        />
      </div>
    </template>
    <template #right-header>
      <Button
        v-if="!isNew && editable"
        theme="red"
        :label="__('Delete')"
        :disabled="Boolean(busy)"
        @click="confirmDelete"
      />
      <template v-if="editable">
        <Button
          :label="__('Save Draft')"
          :loading="busy === 'save'"
          :disabled="Boolean(busy)"
          @click="save()"
        />
        <Button
          variant="solid"
          :label="launchLabel"
          :loading="busy === 'launch'"
          :disabled="Boolean(busy)"
          @click="confirmLaunch"
        />
      </template>
    </template>
  </LayoutHeader>

  <div class="flex-1 overflow-y-auto">
    <div v-if="loading" class="flex justify-center py-16 text-ink-gray-5">
      <LoadingIndicator class="size-5" />
    </div>

    <div v-else class="flex flex-col gap-4 px-6 py-5">
      <!-- main column -->
      <div class="flex flex-col gap-4">
        <div
          v-if="doc.launch_error"
          class="rounded-lg bg-surface-red-1 px-4 py-3 text-base text-ink-red-4"
        >
          {{ doc.launch_error }}
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="text-sm text-ink-gray-6">
            {{ __('Broadcast title') }} <span class="text-ink-red-3">*</span>
          </label>
          <TextInput
            v-model="doc.title"
            size="xl"
            class="text-xl"
            :placeholder="__('e.g. Diwali offer')"
            :disabled="!editable"
          />
        </div>

        <!-- Recipients -->
        <Panel
          :step="1"
          :title="__('Recipients')"
        >
          <template #aside>
            <span class="shrink-0 text-base text-ink-gray-6">{{ recipientSummary }}</span>
          </template>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormControl
              v-model="doc.recipient_source"
              type="select"
              :label="__('Recipients from')"
              :options="RECIPIENT_SOURCES"
              :disabled="!editable"
            />
            <Link
              v-if="doc.recipient_source === 'Recipient List'"
              v-model="doc.recipient_list"
              doctype="Recipient List"
              :label="__('Recipient List')"
              :placeholder="__('Select a list')"
              :disabled="!editable"
              required
            />
          </div>

          <!-- the people in the chosen list -->
          <div v-if="doc.recipient_source === 'Recipient List' && audienceRows.length" class="flex flex-col gap-2">
            <div class="overflow-hidden rounded-lg border border-outline-gray-2">
              <div
                class="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,2fr)] gap-3 bg-surface-gray-2 px-3 py-2 text-sm text-ink-gray-6"
              >
                <span>{{ __('Name') }}</span>
                <span>{{ __('Phone') }}</span>
                <span>{{ __('Email') }}</span>
              </div>
              <div class="max-h-64 overflow-y-auto">
                <div
                  v-for="(person, idx) in audienceRows"
                  :key="idx"
                  class="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,2fr)] items-center gap-3 border-t border-outline-gray-1 px-3 py-2 text-base text-ink-gray-8"
                >
                  <span class="truncate">{{ person.name || '—' }}</span>
                  <span class="truncate">{{ person.phone || '—' }}</span>
                  <span class="truncate">{{ person.email || '—' }}</span>
                </div>
              </div>
            </div>
            <p v-if="audienceTotal > audienceRows.length" class="text-sm text-ink-gray-6">
              {{ __('Showing the first {0} of {1}.', [audienceRows.length, audienceTotal]) }}
            </p>
          </div>

          <!-- people added by hand, sent with the launch -->
          <div v-if="doc.recipient_source === 'Individual'" class="flex flex-col gap-3">
            <div
              v-if="editable"
              class="grid items-start gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)_auto]"
            >
              <FormControl
                v-model="newPerson.name"
                :placeholder="__('Name (optional)')"
                @keydown.enter.prevent="addPerson"
              />
              <FormControl
                v-model="newPerson.email"
                type="email"
                :placeholder="__('Email address')"
                :aria-label="__('Email address')"
                :error="newPersonErrors.email || undefined"
                @update:modelValue="newPersonErrors.email = ''"
                @keydown.enter.prevent="addPerson"
              />
              <FormControl
                v-model="newPerson.phone"
                type="tel"
                :placeholder="__('Phone number')"
                :aria-label="__('Phone number')"
                :error="newPersonErrors.phone || undefined"
                @update:modelValue="newPersonErrors.phone = ''"
                @keydown.enter.prevent="addPerson"
              />
              <Button :label="__('Add')" :loading="addingPerson" @click="addPerson" />
            </div>
            <div
              v-if="individualRows.length"
              class="divide-y divide-outline-gray-1 rounded-lg border border-outline-gray-2"
            >
              <div
                v-for="person in individualPeople"
                :key="person.addresses[0]"
                class="flex items-center gap-3 px-3 py-2 text-base"
              >
                <span class="min-w-0 flex-1 break-words text-ink-gray-8">
                  {{ person.name || person.addresses.join(' · ') }}
                  <span v-if="person.name" class="text-ink-gray-5">
                    · {{ person.addresses.join(' · ') }}
                  </span>
                </span>
                <Button
                  v-if="editable"
                  variant="ghost"
                  :aria-label="__('Remove {0}', [person.name || person.addresses.join(', ')])"
                  :title="__('Remove')"
                  @click="removePerson(person)"
                >
                  <LucideX class="size-4" />
                </Button>
              </div>
            </div>
            <p v-if="unusedAddresses" class="text-sm text-ink-amber-7" role="status">{{ unusedAddresses }}</p>
            <p class="text-sm text-ink-gray-6">
              {{ __('They are saved with the draft and sent with the launch.') }}
            </p>
          </div>
        </Panel>

        <!-- Channels -->
        <Panel :step="2" :title="__('Channels')">
          <!-- one card per channel that can still be added, side by side -->
          <div v-if="editable && addableChannels.length" class="flex flex-col gap-3 sm:flex-row">
            <button
              v-for="option in addableChannels"
              :key="option.channel"
              type="button"
              class="flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-outline-gray-2 px-4 py-3 text-left hover:bg-surface-gray-1"
              :aria-label="__('Add {0}', [__(option.channel)])"
              @click="addChannel(option)"
            >
              <span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-gray-3">
                <component :is="option.icon" class="size-4 text-ink-gray-7" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block text-base font-medium text-ink-gray-9">{{ __(option.channel) }}</span>
                <span class="block truncate text-sm text-ink-gray-6">{{ __(option.hint) }}</span>
              </span>
              <LucidePlus class="size-4 shrink-0 text-ink-gray-5" />
            </button>
          </div>

          <p
            v-if="availableChannels && !visibleChannelOptions.length"
            class="rounded-lg border border-dashed border-outline-gray-2 px-4 py-3 text-base text-ink-gray-5"
          >
            {{ __('No channel can send yet. Check that your plan includes one, and connect its account.') }}
          </p>
          <p v-else-if="!enabledOptions().length" class="text-base text-ink-gray-5">
            {{ editable ? __('Pick a channel above to choose what people get.') : __('No channel.') }}
          </p>

          <!-- one record type for the variables of every channel -->
          <Link
            v-if="enabledOptions().length && (editable || doc.reference_doctype)"
            :modelValue="doc.reference_doctype"
            doctype="DocType"
            :filters="{ name: ['in', VARIABLE_SOURCES] }"
            :label="__('Fill template variables from records · optional')"
            :placeholder="__('e.g. CRM Lead')"
            :disabled="!editable"
            @update:modelValue="setReferenceDoctype"
          />

          <div
            v-for="option in enabledOptions()"
            :key="option.channel"
            class="rounded-lg border border-outline-gray-2"
          >
            <div class="flex items-center gap-3 border-b border-outline-gray-2 px-4 py-3">
              <span class="flex size-9 items-center justify-center rounded-lg bg-surface-gray-3">
                <component :is="option.icon" class="size-4 text-ink-gray-8" />
              </span>
              <span class="flex-1 text-base font-medium text-ink-gray-9">
                {{ __(option.channel) }}
              </span>
              <Button
                v-if="PREVIEW_TEMPLATE_FIELD[option.channel]"
                :label="__('Preview')"
                :disabled="!rows[option.channel][PREVIEW_TEMPLATE_FIELD[option.channel]]"
                :tooltip="rows[option.channel][PREVIEW_TEMPLATE_FIELD[option.channel]] ? '' : __('Pick a template first')"
                @click="openPreview(option.channel)"
              >
                <template #prefix><LucideEye class="size-4" /></template>
              </Button>
              <Button
                v-if="!onlyOneChannel && !hasLockedRow(option.channel) && editable"
                variant="ghost"
                :aria-label="__('Remove {0}', [__(option.channel)])"
                @click="rows[option.channel].enabled = false"
              >
                <LucideTrash2 class="size-4" />
              </Button>
            </div>

            <div class="flex flex-col gap-4 px-4 py-4">
              <FieldGrid
                :fields="option.fields"
                :row="rows[option.channel]"
                :disabled="!channelEditable(option.channel)"
              />
              <FieldGrid
                :fields="perChannelTimeFields"
                :row="rows[option.channel]"
                :disabled="!channelEditable(option.channel)"
              />

              <!-- the variables of this channel's template -->
              <div
                v-if="editable || variableRows[option.channel].length"
                class="flex flex-col gap-3 rounded-lg border border-dashed border-outline-gray-3 px-4 py-3"
              >
                <p class="text-base font-medium text-ink-gray-8">{{ __('Template variables') }}</p>
                <div v-for="(row, idx) in variableRows[option.channel]" :key="doc.template_variable_map.indexOf(row)">
                  <div class="flex items-start gap-2">
                    <FormControl
                      v-model="row.variable"
                      class="flex-1"
                      :label="idx === 0 ? __('Variable') : ''"
                      :placeholder="__('e.g. 1')"
                      :disabled="!editable"
                      :error="checkVariables && variableRowProblem(row) === 'variable' ? __('Name the variable') : undefined"
                      @update:modelValue="row._channel = option.channel"
                    />
                    <FormControl
                      :modelValue="fillChoice(row)"
                      class="flex-1"
                      type="select"
                      :label="idx === 0 ? __('Fill with') : ''"
                      :options="fillOptionsFor(row)"
                      :disabled="!editable"
                      :error="checkVariables && variableRowProblem(row) === 'field' ? __('Pick what fills it') : undefined"
                      @update:modelValue="(v) => setFill(row, v)"
                    />
                    <FormControl
                      v-if="row.fill_type === FIXED_TEXT"
                      v-model="row.value"
                      class="flex-1"
                      :label="idx === 0 ? __('Text') : ''"
                      :placeholder="__('Same for everyone')"
                      :disabled="!editable"
                      :error="checkVariables && variableRowProblem(row) === 'value' ? __('Enter the text') : undefined"
                    />
                    <Button
                      v-if="editable"
                      variant="ghost"
                      :class="idx === 0 && 'mt-[22px]'"
                      :aria-label="__('Remove')"
                      @click="doc.template_variable_map.splice(doc.template_variable_map.indexOf(row), 1)"
                    >
                      <LucideX class="size-4" />
                    </Button>
                  </div>
                  <p v-if="otherChannels(row, option.channel).length" class="mt-1 text-sm text-ink-gray-6">
                    {{ __('Also used by {0}, with the same value.', [otherChannels(row, option.channel).map((c) => __(c)).join(', ')]) }}
                  </p>
                </div>
                <Button
                  v-if="editable"
                  class="self-start"
                  :label="__('Add variable')"
                  @click="doc.template_variable_map.push({ variable: '', fill_type: FILL_FIELD, field: '', value: '', _channel: option.channel })"
                >
                  <template #prefix><LucidePlus class="size-4" /></template>
                </Button>
              </div>

              <!-- less used settings, opened on demand -->
              <div v-if="option.more" class="flex flex-wrap gap-2">
                <Button
                  :label="__('More options')"
                  @click="toggleOpen(option.channel, 'more')"
                >
                  <template #prefix>
                    <LucideChevronRight
                      class="size-4 transition-transform"
                      :class="isOpen(option.channel, 'more') && 'rotate-90'"
                    />
                  </template>
                </Button>
              </div>

              <div
                v-if="option.more && isOpen(option.channel, 'more')"
                class="flex flex-col gap-4 rounded-lg bg-surface-gray-1 px-4 py-3"
              >
                <FieldGrid
                  :fields="option.more"
                  :row="rows[option.channel]"
                  :disabled="!channelEditable(option.channel)"
                />
                <!-- catalog products, for WhatsApp product messages -->
                <div v-if="option.channel === 'WhatsApp'" class="flex flex-col gap-2">
                  <span class="text-sm text-ink-gray-6">{{ __('Products · optional') }}</span>
                  <div class="flex flex-wrap gap-2">
                    <span
                      v-for="(product, idx) in doc.products"
                      :key="idx"
                      class="flex items-center gap-1 rounded-full bg-surface-gray-3 py-1 pl-3 pr-1 text-sm text-ink-gray-8"
                    >
                      {{ product.item_code }}
                      <Button
                        v-if="editable"
                        variant="ghost"
                        size="sm"
                        :aria-label="__('Remove')"
                        @click="doc.products.splice(idx, 1)"
                      >
                        <LucideX class="size-3" />
                      </Button>
                    </span>
                  </div>
                  <div v-if="editable" class="flex gap-2">
                    <FormControl
                      v-model="newProduct"
                      class="flex-1"
                      :placeholder="__('Product Retailer ID')"
                      @keydown.enter.prevent="addProduct"
                    />
                    <Button :label="__('Add')" @click="addProduct" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Panel>

        <!-- Schedule -->
        <Panel :step="3" :title="__('Schedule')">
          <div v-if="doc.schedule_mode === SAME_FOR_ALL" class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              v-for="choice in TIMING_CHOICES"
              :key="choice.later"
              type="button"
              class="flex items-start gap-3 rounded-lg border px-4 py-3 text-left"
              :class="
                sendLater === choice.later
                  ? 'border-outline-gray-5 bg-surface-gray-1'
                  : 'border-outline-gray-2 hover:bg-surface-gray-1'
              "
              :disabled="!editable"
              @click="setSendLater(choice.later)"
            >
              <span
                class="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border"
                :class="sendLater === choice.later ? 'border-outline-gray-5' : 'border-outline-gray-4'"
              >
                <span v-if="sendLater === choice.later" class="size-2 rounded-full bg-surface-gray-7" />
              </span>
              <span>
                <span class="block text-base font-medium text-ink-gray-9">{{ __(choice.label) }}</span>
                <span class="block text-sm text-ink-gray-6">{{ __(choice.hint) }}</span>
              </span>
            </button>
          </div>
          <DateTimePicker
            v-if="doc.schedule_mode === SAME_FOR_ALL && sendLater"
            v-model="doc.scheduled_time"
            :placeholder="__('Pick date and time')"
            :disabled="!editable"
            :min="siteNow"
            :error="editable && isPast(doc.scheduled_time) ? __('Pick a time in the future') : undefined"
          />
          <p v-if="doc.schedule_mode === PER_CHANNEL" class="text-sm text-ink-gray-6">
            {{ __('Each channel above has its own send time. Leave one empty to send it right away.') }}
          </p>
          <Checkbox
            :modelValue="doc.schedule_mode === PER_CHANNEL"
            :label="__('Set a different time for each channel')"
            :disabled="!editable"
            @update:modelValue="setPerChannel"
          />
        </Panel>

        <div
          v-if="doc.legacy_doctype || doc.legacy_name"
          class="text-sm text-ink-gray-6"
        >
          {{ __('Migrated from {0} {1}', [doc.legacy_doctype, doc.legacy_name]) }}
        </div>
      </div>

    </div>
  </div>

  <!-- a new marketing campaign, made without leaving the broadcast -->
  <Dialog v-model:open="newCampaign.open" :title="__('New campaign')" size="2xl">
    <template #default>
      <div class="-mx-1 flex max-h-[65vh] flex-col gap-5 overflow-y-auto px-1">
        <div
          v-for="section in CAMPAIGN_SECTIONS"
          :key="section.title"
          class="flex flex-col gap-3"
        >
          <div v-if="section.title" class="border-b border-outline-gray-2 pb-1.5">
            <div class="text-base font-semibold text-ink-gray-9">{{ __(section.title) }}</div>
            <div v-if="section.hint" class="text-sm text-ink-gray-5">{{ __(section.hint) }}</div>
          </div>
          <FieldGrid :fields="section.fields" :row="newCampaign.values" />
        </div>
        <p v-if="newCampaign.error" class="text-sm text-ink-red-4">{{ newCampaign.error }}</p>
      </div>
    </template>
    <template #actions>
      <Button
        class="w-full"
        variant="solid"
        :label="__('Create')"
        :loading="newCampaign.saving"
        @click="createCampaign"
      />
    </template>
  </Dialog>

  <!-- the email as a sample recipient will get it -->
  <EmailPreviewDialog
    :open="preview.open && preview.channel === 'Email'"
    :title="__('Email preview')"
    :email="preview.email"
    :loading="preview.loading"
    :error="preview.error"
    :note="
      preview.email && !preview.total
        ? doc.recipient_source === 'Individual'
          ? __('Add people under Recipients to preview the email as one of them would get it.')
          : __('Pick a recipient list under Recipients to preview the email as one of them would get it.')
        : ''
    "
    @update:open="(value) => (preview.open = value)"
  >
    <template #before>
      <div
        v-if="preview.email?.unfilled?.length"
        class="rounded-lg border border-outline-amber-1 bg-surface-amber-1 px-4 py-3 text-base text-ink-gray-8"
      >
        {{ unfilledNote(preview.email.unfilled) }}
      </div>
    </template>
    <template #header-extra>
      <p v-if="skippedNote" class="text-sm text-ink-gray-6">{{ skippedNote }}</p>
      <div v-if="preview.total > 1" class="flex items-center justify-end gap-2 text-sm text-ink-gray-6">
        <span>{{ __('Recipient {0} of {1}', [preview.sample + 1, preview.total]) }}</span>
        <Button variant="ghost" :aria-label="__('Previous recipient')" @click="loadPreview(preview.sample - 1 + preview.total)">
          <LucideChevronLeft class="size-4" />
        </Button>
        <Button variant="ghost" :aria-label="__('Next recipient')" @click="loadPreview(preview.sample + 1)">
          <LucideChevronRight class="size-4" />
        </Button>
      </div>
    </template>
  </EmailPreviewDialog>

  <!-- the WhatsApp message as a sample recipient will get it -->
  <WhatsAppPreviewDialog
    :open="preview.open && preview.channel === 'WhatsApp'"
    :title="__('WhatsApp preview')"
    :message="preview.message"
    :loading="preview.loading"
    :error="preview.error"
    :note="
      preview.message && !preview.total
        ? doc.recipient_source === 'Individual'
          ? __('Add people under Recipients to preview the message as one of them would get it.')
          : __('Pick a recipient list under Recipients to preview the message as one of them would get it.')
        : ''
    "
    @update:open="(value) => (preview.open = value)"
  >
    <template #before>
      <div
        v-if="preview.message?.unfilled?.length"
        class="rounded-lg border border-outline-amber-1 bg-surface-amber-1 px-4 py-3 text-base text-ink-gray-8"
      >
        {{ whatsappUnfilledNote(preview.message.unfilled) }}
      </div>
    </template>
    <template #header-extra>
      <p v-if="skippedNote" class="text-sm text-ink-gray-6">{{ skippedNote }}</p>
      <div v-if="preview.total > 1" class="flex items-center justify-end gap-2 text-sm text-ink-gray-6">
        <span>{{ __('Recipient {0} of {1}', [preview.sample + 1, preview.total]) }}</span>
        <Button variant="ghost" :aria-label="__('Previous recipient')" @click="loadPreview(preview.sample - 1 + preview.total)">
          <LucideChevronLeft class="size-4" />
        </Button>
        <Button variant="ghost" :aria-label="__('Next recipient')" @click="loadPreview(preview.sample + 1)">
          <LucideChevronRight class="size-4" />
        </Button>
      </div>
    </template>
  </WhatsAppPreviewDialog>
  </template>
</template>

<script setup>
// A step-by-step Broadcast form for CRM, in place of the doctype's tables.
// Every Broadcast and channel field is here: the common ones in the steps,
// the rest under "More options" of each channel.
// It loads and saves through Frappe's document API and launches through
// msuite_campaigns' launch_broadcast.
import LayoutHeader from '@/components/LayoutHeader.vue'
import { confirmDeleteRecord } from '@/utils/deleteRecord'
import BroadcastReport from '@/components/BroadcastReport.vue'
import EmailPreviewDialog from '@/components/EmailPreviewDialog.vue'
import WhatsAppPreviewDialog from '@/components/WhatsAppPreviewDialog.vue'
import { siteTimeNow, statusLabel } from '@/utils'
import LucideChevronLeft from '~icons/lucide/chevron-left'
import LucideEye from '~icons/lucide/eye'
import Link from '@/components/Controls/Link.vue'
import { Panel } from '@/components/FormBlocks.js'
import LucideCheck from '~icons/lucide/check'
import LucideChevronRight from '~icons/lucide/chevron-right'
import LucideMail from '~icons/lucide/mail'
import LucideMessageCircle from '~icons/lucide/message-circle'
import LucidePlus from '~icons/lucide/plus'
import LucideSmartphone from '~icons/lucide/smartphone'
import LucideTrash2 from '~icons/lucide/trash-2'
import LucideX from '~icons/lucide/x'
import {
  Badge,
  Breadcrumbs,
  Checkbox,
  DateTimePicker,
  Dialog,
  FormControl,
  LoadingIndicator,
  TextInput,
  call,
  dayjs,
  toast,
} from 'frappe-ui'
import { globalStore } from '@/stores/global'
import { computed, defineComponent, h, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { checkPhone } from '@/utils/phoneCheck'
import { useLeaveGuard } from '@/composables/useLeaveGuard'

const props = defineProps({
  docname: { type: String, required: true },
})

const DOCTYPE = 'Broadcast'
const LAUNCH_METHOD =
  'msuite_campaigns.broadcast.api.v1.broadcast.launch_broadcast'
// CRM's own record types: the ones template variables are filled from here.
const VARIABLE_SOURCES = ['CRM Lead', 'CRM Deal', 'Contact', 'CRM Organization']
// How a template variable is filled: from a field of each recipient's record,
// from a column of the recipient list, or with the same text for everyone. In the
// "Fill with" picker, beside the field names, FIXED_CHOICE stands for Fixed text
// and COLUMN_CHOICE starts the name of a column.
const FILL_FIELD = 'Field'
const FIXED_TEXT = 'Fixed text'
const FIXED_CHOICE = '__fixed_text__'
const LIST_COLUMN = 'List column'
const COLUMN_CHOICE = '__column__:'
// What every recipient has, in a list or added by hand: read like a column
const PERSON_COLUMNS = [
  { label: __('Name'), value: 'recipient_name' },
  { label: __('First name'), value: 'first_name' },
]
const SAME_FOR_ALL = 'Same for all channels'
const PER_CHANNEL = 'Per channel'
const SCHEDULE_MODES = [SAME_FOR_ALL, PER_CHANNEL]
const RECIPIENT_SOURCES = ['Recipient List', 'Individual']
// A scheduled broadcast is already launched (its recipients are fixed), so it
// opens read-only, with Cancel broadcast, like any other launched one.
const EDITABLE_STATUSES = ['Draft']
// The Marketing campaign picker is hidden in CRM for now; a campaign already
// on a broadcast is kept when it is saved. Set to true to bring it back.
const SHOW_CAMPAIGN = false
const CAMPAIGN_OBJECTIVES = ['', 'Awareness', 'Traffic', 'Engagement', 'Re-engagement', 'Leads', 'Sales', 'App Promotion', 'Custom']
const CAMPAIGN_STATUSES = ['Draft', 'Scheduled', 'In Progress', 'Active', 'Paused', 'Completed', 'Partially Failed', 'Failed', 'Cancelled', 'Archived']
const hasRecurrence = (r) => Boolean(r.recurrence_pattern)
// Every field of Marketing Campaign a person fills in, grouped as on its
// desk form. Spent, Next Run At and Cloned From are set by the system.
const CAMPAIGN_SECTIONS = [
  {
    title: '',
    fields: [
      { fieldname: 'campaign_name', label: 'Campaign name', type: 'data', required: true, placeholder: 'e.g. Diwali 2026' },
      { fieldname: 'status', label: 'Status', type: 'select', options: CAMPAIGN_STATUSES.map((value) => ({ label: statusLabel(value), value })) },
      { fieldname: 'objective', label: 'Objective', type: 'select', options: CAMPAIGN_OBJECTIVES, description: 'Inherited by every Social Post and Ad Campaign under this campaign.' },
      { fieldname: 'start_date', label: 'Start date', type: 'datetime', required: true },
      { fieldname: 'goal', label: 'Goal', type: 'textarea', wide: true, placeholder: 'What this campaign is for' },
      { fieldname: 'end_date', label: 'End date', type: 'datetime', required: true },
    ],
  },
  {
    title: 'Budget',
    fields: [
      { fieldname: 'budget', label: 'Budget', type: 'number' },
      { fieldname: 'lead_goal', label: 'Lead goal', type: 'number', description: 'Target number of leads for this campaign.' },
    ],
  },
  {
    title: 'UTM tracking',
    hint: 'Added to every link in this campaign’s social posts. Leave any of them empty to skip it.',
    fields: [
      { fieldname: 'utm_source', label: 'UTM source', type: 'data', placeholder: 'Platform name per post' },
      { fieldname: 'utm_medium', label: 'UTM medium', type: 'data' },
      { fieldname: 'utm_campaign', label: 'UTM campaign', type: 'data', placeholder: 'Campaign name, URL-safe' },
      { fieldname: 'utm_term', label: 'UTM term', type: 'data' },
    ],
  },
  {
    title: 'First comment',
    fields: [
      { fieldname: 'first_comment_template', label: 'First-comment template', type: 'textarea', wide: true, description: 'Posted as the first comment on each social post (Meta only). Variables: {hashtags}, {campaign_name}, {link}.' },
    ],
  },
  {
    title: 'Recurrence',
    fields: [
      { fieldname: 'recurrence_pattern', label: 'Repeat every', type: 'select', options: ['', 'Daily', 'Weekly', 'Monthly'] },
      { fieldname: 'recurrence_interval', label: 'Interval', type: 'number', showIf: hasRecurrence, description: 'e.g. 2 with Weekly is every other week.' },
      { fieldname: 'recurrence_end_at', label: 'Repeat until', type: 'datetime', showIf: hasRecurrence },
    ],
  },
]
const CAMPAIGN_DAYS = 30
const DATETIME_FORMAT = 'YYYY-MM-DD HH:mm:ss'
const TIMING_CHOICES = [
  { later: false, label: 'Send now', hint: 'Starts as soon as you launch' },
  { later: true, label: 'Schedule for later', hint: 'Pick a date and time' },
]

const STATS = [
  { fieldname: 'recipient_count', label: 'Recipients' },
  { fieldname: 'sent_count', label: 'Sent' },
  { fieldname: 'delivered_count', label: 'Delivered' },
  { fieldname: 'failed_count', label: 'Failed' },
  { fieldname: 'retry_count', label: 'Retries' },
]

const RECIPIENTS_METHOD =
  'msuite_campaigns.broadcast.api.v1.broadcast.get_broadcast_recipients'
const AVAILABLE_CHANNELS_METHOD =
  'msuite_campaigns.broadcast.api.v1.broadcast.get_available_channels'

// The accounts offered are those that can send, as in broadcast/accounts.py
const CHANNEL_OPTIONS = [
  {
    channel: 'WhatsApp',
    hint: 'Approved template message',
    icon: LucideMessageCircle,
    fields: [
      { fieldname: 'whatsapp_account', label: 'Send from', type: 'link', doctype: 'WhatsApp Account', filters: { status: 'Active', needs_reauth: 0 }, required: true },
      { fieldname: 'whatsapp_template', label: 'Template', type: 'link', doctype: 'WhatsApp Templates', filters: { msuite_disabled: 0, status: 'APPROVED', category: ['not in', ['AUTHENTICATION', 'OTP']] }, required: true },
      { fieldname: 'variable_type', label: 'Variables', type: 'select', options: ['', 'Common', 'Unique'] },
      { fieldname: 'from_number', label: 'From number · optional', type: 'data' },
    ],
    more: [
      { fieldname: 'attach', label: 'Attachment URL', type: 'data' },
      { fieldname: 'offer_expires_at', label: 'Offer expires at', type: 'datetime' },
      { fieldname: 'coupon_code', label: 'Coupon code', type: 'data' },
      { fieldname: 'tap_target_url', label: 'Tap link URL', type: 'data' },
      { fieldname: 'tap_target_title', label: 'Tap link title', type: 'data' },
      { fieldname: 'is_mpm', label: 'Multi-product message', type: 'check' },
      { fieldname: 'mpm_header', label: 'Product message header', type: 'data', showIf: (r) => r.is_mpm },
      { fieldname: 'thumbnail_product_retailer_id', label: 'Thumbnail product ID', type: 'data', showIf: (r) => r.is_mpm },
      // Not offered for new broadcasts. An older one that has it still shows it, so it can be cleared.
      { fieldname: 'is_carousel_template', label: 'Carousel template', type: 'check', showIf: (r) => r.is_carousel_template },
      { fieldname: 'carousel_catalog', label: 'Carousel catalog', type: 'link', doctype: 'Meta Product Catalog', showIf: (r) => r.is_carousel_template },
      { fieldname: 'is_lead_automation_broadcast', label: 'Lead automation broadcast', type: 'check' },
      { fieldname: 'lead_automation_rule', label: 'Lead automation rule', type: 'link', doctype: 'Messaging Automation', showIf: (r) => r.is_lead_automation_broadcast },
    ],
    stats: [...STATS, { fieldname: 'read_count', label: 'Read' }],
  },
  {
    channel: 'Email',
    hint: 'Email from one of your mail accounts',
    icon: LucideMail,
    fields: [
      { fieldname: 'email_account', label: 'Send from', type: 'link', doctype: 'Email Account', query: 'msuite_campaigns.broadcast.api.v1.broadcast.sending_email_accounts', required: true },
      { fieldname: 'email_template', label: 'Template', type: 'link', doctype: 'Email Template', filters: { enabled: 1 }, required: true },
      { fieldname: 'subject_override', label: 'Subject · optional', type: 'data', placeholder: 'Uses the template subject' },
      { fieldname: 'from_name', label: 'Sender name · optional', type: 'data', placeholder: 'Uses the template sender name, else the account default' },
    ],
    stats: [
      ...STATS,
      { fieldname: 'opened_count', label: 'Opened' },
      { fieldname: 'clicked_count', label: 'Clicked' },
      { fieldname: 'bounced_count', label: 'Bounced' },
      { fieldname: 'unsubscribed_count', label: 'Unsubscribed' },
    ],
  },
  {
    channel: 'SMS',
    hint: 'Text message',
    icon: LucideSmartphone,
    fields: [
      { fieldname: 'sms_account', label: 'Send from', type: 'link', doctype: 'SMS Account', filters: { status: 'Active' }, required: true },
      { fieldname: 'sms_template', label: 'Template', type: 'link', doctype: 'SMS Template', required: true },
    ],
    stats: [
      ...STATS,
      { fieldname: 'estimated_credits', label: 'Estimated credits' },
      { fieldname: 'actual_credits', label: 'Credits used' },
    ],
  },
]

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
}

// Inputs for a list of field specs bound to one channel row.
const FieldGrid = defineComponent({
  props: { fields: Array, row: Object, disabled: Boolean },
  setup(p) {
    function input(field) {
      const common = {
        label: __(field.label),
        disabled: p.disabled,
        placeholder: field.placeholder ? __(field.placeholder) : undefined,
        required: field.required,
        description: field.description ? __(field.description) : undefined,
      }
      const set = (v) => (p.row[field.fieldname] = v)
      const value = p.row[field.fieldname]
      switch (field.type) {
        case 'link':
          return h(Link, {
            ...common,
            doctype: field.doctype,
            query: field.query,
            filters: field.filters,
            modelValue: value || '',
            placeholder: __('Select {0}', [__(field.doctype)]),
            'onUpdate:modelValue': set,
          })
        case 'select':
          return h(FormControl, {
            ...common,
            type: 'select',
            options: field.options,
            modelValue: value || '',
            'onUpdate:modelValue': set,
          })
        case 'check':
          return h('div', { class: 'flex h-full items-end pb-1.5' }, [
            h(Checkbox, {
              label: common.label,
              disabled: p.disabled,
              modelValue: Boolean(value),
              'onUpdate:modelValue': (v) => set(v ? 1 : 0),
            }),
          ])
        case 'datetime':
          return h('div', { class: 'flex flex-col gap-1.5' }, [
            h('label', { class: 'text-xs text-ink-gray-5' }, [
              common.label,
              field.required && h('span', { class: 'text-ink-red-3' }, ' *'),
            ]),
            h(DateTimePicker, {
              modelValue: value || '',
              disabled: p.disabled,
              placeholder: __('Pick date and time'),
              min: siteNow.value,
              error: !p.disabled && isPast(value) ? __('Pick a time in the future') : undefined,
              'onUpdate:modelValue': set,
            }),
            common.description && h('p', { class: 'text-xs text-ink-gray-5' }, common.description),
          ])
        case 'textarea':
          return h(FormControl, {
            ...common,
            type: 'textarea',
            rows: field.rows || 3,
            modelValue: value || '',
            'onUpdate:modelValue': set,
          })
        case 'number':
          return h(FormControl, {
            ...common,
            type: 'number',
            modelValue: value ?? '',
            'onUpdate:modelValue': (v) => set(v === '' || v === null ? null : Number(v)),
          })
        default:
          return h(FormControl, {
            ...common,
            modelValue: value || '',
            'onUpdate:modelValue': set,
          })
      }
    }
    return () =>
      h(
        'div',
        { class: 'grid grid-cols-1 gap-4 sm:grid-cols-2' },
        p.fields
          .filter((f) => !f.showIf || f.showIf(p.row))
          .map((f) => (f.wide ? h('div', { class: 'sm:col-span-2' }, [input(f)]) : input(f))),
      )
  },
})

const router = useRouter()
const { $dialog } = globalStore()

// The page opened as "new" keeps that address until the router has moved to the saved broadcast.
// From the first save on it is that broadcast, so saving again never creates a second one.
const createdName = ref('')
const docname = computed(() => createdName.value || props.docname)
const isNew = computed(() => docname.value === 'new')

function confirmDelete() {
  confirmDeleteRecord({
    name: docname.value,
    label: doc.title || docname.value,
    method: 'msuite_campaigns.broadcast.api.v1.broadcast.delete_broadcasts',
    note: 'The broadcast and its recipient report are deleted. This cannot be undone.',
    unlinkNote: 'Messages sent by this broadcast still point at it. The messages are kept, but they will no longer show which broadcast sent them. This cannot be undone.',
    onDeleted: () => router.push({ name: 'Broadcasts' }),
  })
}
const loading = ref(true)
const busy = ref('')
const sendLater = ref(false)
const listSize = ref(null)
const fieldOptions = ref([])
// the columns the chosen recipient list keeps: { value, label } each
const listColumns = ref([])
const newProduct = ref('')

// The Broadcast as loaded, so saving keeps every field this form does not show.
let savedDoc = null
// The loaded broadcast, for the read-only report.
const reportDoc = ref(null)

const doc = reactive({
  title: '',
  campaign: '',
  description: '',
  status: 'Draft',
  recipient_source: 'Recipient List',
  recipient_list: '',
  reference_doctype: '',
  schedule_mode: SAME_FOR_ALL,
  scheduled_time: '',
  launched_at: '',
  total_recipients: 0,
  launch_error: '',
  template_variable_map: [],
  products: [],
  legacy_doctype: '',
  legacy_name: '',
})

// The channel rows by channel; `enabled` is the switch, the rest is the row.
const rows = reactive(
  Object.fromEntries(
    CHANNEL_OPTIONS.map((o) => [
      o.channel,
      { enabled: false, channel: o.channel, status: 'Draft' },
    ]),
  ),
)

// Channels that the subscription and the user's roles allow and that have an
// account that can send. A channel already on a saved broadcast stays visible so
// its row is not hidden.
const availableChannels = ref(null)
const visibleChannelOptions = computed(() =>
  CHANNEL_OPTIONS.filter(
    (o) =>
      rows[o.channel].enabled ||
      availableChannels.value?.includes(o.channel.toLowerCase()),
  ),
)

// With a single channel on offer there is nothing to choose: it stays open.
const onlyOneChannel = computed(() => visibleChannelOptions.value.length === 1)

watch(
  () => [onlyOneChannel.value, loading.value],
  () => {
    if (!onlyOneChannel.value || loading.value) return
    const row = rows[visibleChannelOptions.value[0].channel]
    if (row.enabled || !editable.value) return
    // the form's own choice, not a change to save
    tracking = false
    nextTick(() => (tracking = true))
    row.enabled = true
  },
)

// People added by hand for an Individual broadcast. The server takes them
// only at launch, so they live here until then.
const individualRows = ref([])
const newPerson = reactive({ name: '', email: '', phone: '' })

const newPersonErrors = reactive({ email: '', phone: '' })
const addingPerson = ref(false)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isEmailAddress = (address) => address.includes('@')

function isAdded(address) {
  return individualRows.value.some((p) => p.address.toLowerCase() === address.toLowerCase())
}

// The rows as people, for the list: an email address and a phone number of one person share a line.
// They belong together when they were added together (`person`). Rows without that number, such as
// those of an older draft or a copied broadcast, are joined when only these two have the name.
const individualPeople = computed(() => {
  const all = individualRows.value
  const partner = (row) => {
    const others = all.filter((other) => other !== row && (row.person ? other.person === row.person : !other.person && row.recipient_name && other.recipient_name === row.recipient_name))
    return others.length === 1 && isEmailAddress(others[0].address) !== isEmailAddress(row.address) ? others[0] : null
  }
  const people = []
  const seen = new Set()
  for (const row of all) {
    if (seen.has(row)) continue
    const rows = [row, partner(row)].filter(Boolean).sort((a, b) => isEmailAddress(b.address) - isEmailAddress(a.address))
    rows.forEach((r) => seen.add(r))
    people.push({ name: row.recipient_name || '', addresses: rows.map((r) => r.address), rows })
  }
  return people
})

function removePerson(person) {
  individualRows.value = individualRows.value.filter((row) => !person.rows.includes(row))
}

// Each address is a row of its own, because each gets its own message.
async function addPerson() {
  if (addingPerson.value) return
  const email = newPerson.email.trim()
  const phone = newPerson.phone.trim()
  newPersonErrors.email = ''
  newPersonErrors.phone = ''
  if (!email && !phone) {
    newPersonErrors.email = __('Enter an email address or a phone number')
    return
  }
  if (email && !EMAIL_PATTERN.test(email)) newPersonErrors.email = __('Enter a valid email address')
  else if (email && isAdded(email)) newPersonErrors.email = __('{0} is already added.', [email])
  if (phone) {
    addingPerson.value = true
    newPersonErrors.phone = (await checkPhone(phone)).error
    addingPerson.value = false
  }
  if (phone && !newPersonErrors.phone && isAdded(phone)) newPersonErrors.phone = __('{0} is already added.', [phone])
  if (newPersonErrors.email || newPersonErrors.phone) return
  const person = Math.max(0, ...individualRows.value.map((row) => row.person || 0)) + 1
  for (const address of [email, phone].filter(Boolean))
    individualRows.value.push({ recipient_name: newPerson.name.trim(), address, person })
  Object.assign(newPerson, { name: '', email: '', phone: '' })
}

// "1 email address, 2 phone numbers"
const individualSummary = computed(() => {
  const emails = individualRows.value.filter((p) => isEmailAddress(p.address)).length
  const phones = individualRows.value.length - emails
  return [
    emails && (emails === 1 ? __('1 email address') : __('{0} email addresses', [emails])),
    phones && (phones === 1 ? __('1 phone number') : __('{0} phone numbers', [phones])),
  ]
    .filter(Boolean)
    .join(', ')
})

// Added addresses that no picked channel sends to
const unusedAddresses = computed(() => {
  const channels = enabledOptions().map((o) => o.channel)
  if (!editable.value || !channels.length) return ''
  const hasEmail = individualRows.value.some((p) => isEmailAddress(p.address))
  const hasPhone = individualRows.value.some((p) => !isEmailAddress(p.address))
  if (hasPhone && channels.every((c) => c === 'Email'))
    return __('Phone numbers get no message: only Email is picked under Channels.')
  if (hasEmail && !channels.includes('Email'))
    return __('Email addresses get no message: Email is not picked under Channels.')
  return ''
})

// The people shown under Recipients: once launched, the rows it was sent to;
// before that, the contacts of the chosen list.
const AUDIENCE_PAGE = 100
const audienceRows = ref([])
const audienceTotal = ref(0)
const audienceSent = ref(false)
const channelCount = computed(() => enabledOptions().length)
const audienceGrid = computed(() =>
  audienceSent.value
    ? 'grid-cols-[minmax(0,1.5fr)_minmax(0,2fr)_minmax(0,1.5fr)_minmax(0,1fr)]'
    : 'grid-cols-[minmax(0,1.5fr)_minmax(0,1.5fr)_minmax(0,2fr)]',
)

async function loadAudience() {
  const launched =
    !isNew.value && enabledOptions().some((o) => rows[o.channel].status !== 'Draft')
  audienceSent.value = launched
  audienceRows.value = []
  audienceTotal.value = 0
  try {
    if (launched) {
      const res = await call(RECIPIENTS_METHOD, { name: docname.value, length: AUDIENCE_PAGE })
      audienceRows.value = (res?.rows || []).map((r) => ({
        name: r.recipient_name,
        address: r.address,
        channel: r.channel,
        status: r.status,
        failure_reason: r.failure_reason,
        opened_at: r.opened_at || r.read_at,
      }))
      audienceTotal.value = res?.total || audienceRows.value.length
      return
    }
    if (doc.recipient_source !== 'Recipient List' || !doc.recipient_list) return
    const list = doc.recipient_list
    const contacts = await call('frappe.client.get_list', {
      doctype: 'Recipient Contact',
      parent: 'Recipient List',
      filters: { parent: list, parenttype: 'Recipient List' },
      fields: ['full_name', 'phone_e164', 'raw_phone', 'email_normalized', 'raw_email'],
      order_by: 'idx asc',
      limit_page_length: AUDIENCE_PAGE,
    })
    if (list !== doc.recipient_list) return
    audienceRows.value = (contacts || []).map((c) => ({
      name: c.full_name,
      phone: c.phone_e164 || c.raw_phone,
      email: c.email_normalized || c.raw_email,
    }))
    audienceTotal.value = listSize.value ?? audienceRows.value.length
  } catch {
    audienceRows.value = []
  }
}

// --- channels: added and removed with the buttons on the Channels panel ---
const addableChannels = computed(() =>
  visibleChannelOptions.value.filter((o) => !rows[o.channel].enabled),
)
function addChannel(option) {
  rows[option.channel].enabled = true
}

// Which "More options" areas are open, per channel.
const openAreas = reactive({})
function isOpen(channel, area) {
  return Boolean(openAreas[`${channel}:${area}`])
}
function toggleOpen(channel, area) {
  openAreas[`${channel}:${area}`] = !isOpen(channel, area)
}

function setPerChannel(on) {
  doc.schedule_mode = on ? PER_CHANNEL : SAME_FOR_ALL
}

// --- a new marketing campaign from the campaign picker ---
const newCampaign = reactive({ open: false, saving: false, error: '', values: {} })

function openNewCampaign(searchText, close) {
  close?.()
  const start = dayjs()
  Object.assign(newCampaign, {
    open: true,
    saving: false,
    error: '',
    values: {
      campaign_name: searchText || doc.title || '',
      status: 'Draft',
      objective: '',
      goal: '',
      start_date: start.format(DATETIME_FORMAT),
      end_date: start.add(CAMPAIGN_DAYS, 'day').format(DATETIME_FORMAT),
      budget: null,
      lead_goal: null,
      utm_source: '',
      utm_medium: 'social',
      utm_campaign: '',
      utm_term: '',
      first_comment_template: '',
      recurrence_pattern: '',
      recurrence_interval: 1,
      recurrence_end_at: '',
    },
  })
}

async function createCampaign() {
  const values = newCampaign.values
  if (!values.campaign_name?.trim()) {
    newCampaign.error = __('Give the campaign a name.')
    return
  }
  newCampaign.saving = true
  newCampaign.error = ''
  try {
    const created = await call('frappe.client.insert', {
      doc: {
        doctype: 'Marketing Campaign',
        ...Object.fromEntries(
          Object.entries(values).map(([key, value]) => [key, value === '' ? null : value]),
        ),
        campaign_name: values.campaign_name.trim(),
      },
    })
    doc.campaign = created.name
    newCampaign.open = false
    toast.success(__('Campaign {0} created', [created.campaign_name]))
  } catch (err) {
    newCampaign.error = err.messages?.[0] || __('Could not create the campaign')
  } finally {
    newCampaign.saving = false
  }
}

// --- checklist: what is still needed before launch ---
const recipientSummary = computed(() => {
  if (doc.recipient_source === 'Individual') {
    return individualSummary.value || __('No one yet')
  }
  if (!doc.recipient_list) return __('No one yet')
  if (listSize.value === null) return doc.recipient_list
  return listSize.value === 1 ? __('1 contact') : __('{0} contacts', [listSize.value])
})

function channelReady(option) {
  return option.fields.filter((f) => f.required).every((f) => rows[option.channel][f.fieldname])
}

const checklist = computed(() => {
  const items = [
    { label: __('Title'), ok: Boolean(doc.title?.trim()), value: doc.title?.trim() || __('Missing') },
  ]
  const individual = doc.recipient_source === 'Individual'
  const hasRecipients = individual ? individualRows.value.length > 0 : Boolean(doc.recipient_list)
  items.push({
    label: __('Recipients'),
    ok: hasRecipients,
    value: hasRecipients ? recipientSummary.value : individual ? __('Add people') : __('Pick a list'),
  })
  const enabled = enabledOptions()
  if (!enabled.length) items.push({ label: __('Channel'), ok: false, value: __('Add a channel') })
  for (const option of enabled) {
    const ready = channelReady(option)
    items.push({ label: __(option.channel), ok: ready, value: ready ? __('Ready') : __('Account & template') })
  }
  if (doc.schedule_mode === PER_CHANNEL) {
    items.push({ label: __('Timing'), ok: true, value: __('Per channel') })
  } else if (sendLater.value) {
    items.push({
      label: __('Timing'),
      ok: Boolean(doc.scheduled_time),
      value: doc.scheduled_time ? formatTime(doc.scheduled_time) : __('Pick a time'),
    })
  } else {
    items.push({ label: __('Timing'), ok: true, value: __('Send now') })
  }
  return items
})

const openItems = computed(() => checklist.value.filter((i) => !i.ok).length)

// "Not saved" once anything changes after load or save.
const dirty = ref(false)
let opening = false // on the way to the page of the broadcast just saved
useLeaveGuard(() => dirty.value && editable.value && !opening)
let tracking = false
watch(
  [doc, rows, individualRows, sendLater],
  () => {
    if (tracking) dirty.value = true
  },
  { deep: true },
)
function resetDirty() {
  tracking = false
  dirty.value = false
  nextTick(() => (tracking = true))
}

async function loadAvailableChannels() {
  try {
    const res = await call(AVAILABLE_CHANNELS_METHOD)
    availableChannels.value = res?.channels || []
  } catch {
    availableChannels.value = []
  }
}

loadAvailableChannels()

const showReport = computed(
  () => !isNew.value && !loading.value && reportDoc.value && !editable.value,
)

const editable = computed(
  () => isNew.value || EDITABLE_STATUSES.includes(doc.status),
)

const perChannelTimeFields = computed(() =>
  doc.schedule_mode === PER_CHANNEL
    ? [{ fieldname: 'scheduled_time', label: 'Send at (empty: right away)', type: 'datetime' }]
    : [],
)

// The current time on the site's clock (see siteTimeNow), refreshed each
// minute so the picker's earliest time keeps up.
const siteNow = ref(siteTimeNow())
const clock = setInterval(() => (siteNow.value = siteTimeNow()), 60 * 1000)
onBeforeUnmount(() => clearInterval(clock))

function isPast(value) {
  if (!value) return false
  const at = String(value).replace('T', ' ').slice(0, 19).padEnd(19, ':00')
  return at <= siteTimeNow()
}

const isScheduled = computed(() =>
  doc.schedule_mode === PER_CHANNEL
    ? enabledOptions().some((o) => rows[o.channel].scheduled_time)
    : sendLater.value,
)

const launchLabel = computed(() => __('Launch Broadcast'))

const breadcrumbs = computed(() => [
  { label: __('Broadcasts'), route: { name: 'Broadcasts' } },
  { label: isNew.value ? __('New Broadcast') : doc.title || docname.value },
])

function statusTheme(status) {
  return STATUS_THEMES[status] || 'gray'
}

function formatTime(value) {
  return value ? dayjs(value).format('D MMM YYYY, h:mm a') : ''
}

function enabledOptions() {
  return CHANNEL_OPTIONS.filter((o) => rows[o.channel].enabled)
}

function channelEditable(channel) {
  const status = rows[channel].status
  return editable.value && (!status || EDITABLE_STATUSES.includes(status))
}

// A launched channel row stays on the broadcast; it cannot be switched off.
function hasLockedRow(channel) {
  return Boolean(rows[channel].name) && !channelEditable(channel)
}

function setSendLater(later) {
  sendLater.value = later
  if (!later) doc.scheduled_time = ''
}

// --- the email template's variables ---
const templateVariables = ref([])
// those used at least once without a default: only these can go out empty
const requiredVariables = ref([])
let variablesTimer = null
watch(
  () => [rows.Email.email_template, rows.Email.subject_override],
  ([template, subject]) => {
    clearTimeout(variablesTimer)
    if (!template) {
      templateVariables.value = []
      return
    }
    // the subject can be typed: ask once typing pauses
    variablesTimer = setTimeout(async () => {
      try {
        const names = await call('msuite_campaigns.broadcast.api.v1.broadcast.email_template_variables', {
          template,
          subject_override: subject || '',
        })
        if (template === rows.Email.email_template) {
          templateVariables.value = names?.variables || []
          requiredVariables.value = names?.required || []
          if (templateVariables.value.length) adoptEmailSource(template)
        }
      } catch {
        templateVariables.value = []
      }
    }, 400)
  },
  { immediate: true },
)

// --- the WhatsApp template's variables ---
// { variable, field } each, with the field the template itself maps the variable to
const whatsappVariables = ref([])
// the record type those fields belong to
const whatsappSource = ref('')
watch(
  () => rows.WhatsApp.whatsapp_template,
  async (template) => {
    whatsappVariables.value = []
    whatsappSource.value = ''
    if (!template) return
    try {
      const res = await call('msuite_campaigns.broadcast.api.v1.broadcast.whatsapp_template_variables', { template })
      if (template !== rows.WhatsApp.whatsapp_template) return
      whatsappSource.value = res?.reference_doctype || ''
      whatsappVariables.value = res?.variables || []
      if (whatsappVariables.value.length) adoptSource(whatsappSource.value, 'WhatsApp', template)
    } catch {
      // the rows can still be added by hand
    }
  },
  { immediate: true },
)

// A newly picked template brings the record type its variables come from, unless
// one was chosen here. A loaded draft keeps what it was saved with.
let adoptedSource = ''
function canAdoptSource(channel, template) {
  const field = { Email: 'email_template', WhatsApp: 'whatsapp_template' }[channel]
  const savedTemplate = savedDoc?.channels?.find((row) => row.channel === channel)?.[field]
  return editable.value && template !== savedTemplate && (!doc.reference_doctype || doc.reference_doctype === adoptedSource)
}

function adoptSource(doctype, channel, template) {
  if (!VARIABLE_SOURCES.includes(doctype) || doctype === doc.reference_doctype || !canAdoptSource(channel, template)) return
  setReferenceDoctype(doctype)
  adoptedSource = doctype
}

// CRM gives every email template a record type, so it counts only when it has one of the fields
async function adoptEmailSource(template) {
  if (!canAdoptSource('Email', template)) return
  try {
    const { reference_doctype: doctype } = await call('frappe.client.get_value', {
      doctype: 'Email Template',
      filters: { name: template },
      fieldname: 'reference_doctype',
    })
    if (!VARIABLE_SOURCES.includes(doctype)) return
    const fields = await call('crm.api.doc.get_fields', { doctype })
    if (template !== rows.Email.email_template) return
    if (fields.some((f) => templateVariables.value.includes(f.fieldname))) adoptSource(doctype, 'Email', template)
  } catch {
    // the record type can still be chosen by hand
  }
}

// The variables of the template of each channel that is on. The other channels have no list.
const channelVariables = computed(() => ({
  WhatsApp: rows.WhatsApp.enabled ? whatsappVariables.value.map((v) => v.variable) : [],
  Email: rows.Email.enabled ? templateVariables.value : [],
}))
// All of them, each once: a name that two channels use has one row, and one value.
const usedVariables = computed(() => [...new Set(Object.values(channelVariables.value).flat())])

// The rows in each channel's card: those its template uses. A row being typed stays in the card
// it is typed in (_channel). One that no template uses is most likely for a channel without a list.
const variableRows = computed(() => {
  const on = enabledOptions().map((option) => option.channel)
  const shown = Object.fromEntries(on.map((channel) => [channel, []]))
  const other = on.find((channel) => !(channel in channelVariables.value)) || on[0]
  for (const row of doc.template_variable_map) {
    const users = on.includes(row._channel) ? [row._channel] : channelsUsing(row)
    for (const channel of users.length ? users : on.length ? [other] : []) shown[channel].push(row)
  }
  return shown
})

function channelsUsing(row) {
  const name = (row.variable || '').trim()
  return Object.keys(channelVariables.value).filter((channel) => channelVariables.value[channel].includes(name))
}

const otherChannels = (row, channel) => channelsUsing(row).filter((other) => other !== channel)

// Each variable a template uses gets a row of its own, so it can be filled. A
// row the form added (_auto) and nobody filled is not saved and stops nothing;
// it goes when no template uses the variable any more. Its Fill with starts as
// the field the WhatsApp template maps it to, else the record type's field of
// the same name, else the list's column of that name (_matched), until a person
// picks something else.
function matchingChoice(variable) {
  const mapped =
    whatsappSource.value === doc.reference_doctype
      ? whatsappVariables.value.find((v) => v.variable === variable)?.field
      : ''
  const field = [mapped, variable].find((name) => name && fieldOptions.value.some((o) => o.value === name))
  if (field) return field
  const column = columnOptions.value.find((o) => sameName(o.label, variable) || o.value === COLUMN_CHOICE + variable)
  return column?.value || ''
}

// "Course Name" in a file is {{course_name}} in a template
const nameKey = (text) => String(text || '').trim().toLowerCase().replace(/[\s-]+/g, '_')
const sameName = (a, b) => Boolean(nameKey(a)) && nameKey(a) === nameKey(b)

// The text the WhatsApp template fills a variable with for everyone
const fixedValue = (variable) => (rows.WhatsApp.enabled && whatsappVariables.value.find((v) => v.variable === variable)?.value) || ''

function isUntouched(row) {
  if (!row._auto) return false
  return row.fill_type === FIXED_TEXT ? Boolean(row._fixed) && row.value === row._fixed : fillChoice(row) === (row._matched || '')
}

function syncVariableRows() {
  if (!editable.value) return
  // rows the form fills by itself are not changes to save
  tracking = false
  nextTick(() => (tracking = true))
  const used = new Set(usedVariables.value)
  const kept = doc.template_variable_map.filter((row) => !isUntouched(row) || used.has(row.variable))
  if (kept.length !== doc.template_variable_map.length) doc.template_variable_map = kept
  const present = new Set(doc.template_variable_map.map((row) => (row.variable || '').trim()))
  for (const variable of usedVariables.value) {
    if (!present.has(variable))
      doc.template_variable_map.push({ variable, fill_type: FILL_FIELD, field: '', value: '', _auto: true })
  }
  for (const row of doc.template_variable_map) {
    const text = fixedValue((row.variable || '').trim())
    if (isUntouched(row) && (text || row._fixed)) {
      Object.assign(row, text ? { fill_type: FIXED_TEXT, field: '', _matched: '' } : { fill_type: FILL_FIELD }, { value: text, _fixed: text })
    }
    if (row.fill_type !== FIXED_TEXT && (!row.field || isUntouched(row))) {
      const choice = matchingChoice((row.variable || '').trim())
      if (choice || row._auto) {
        setFill(row, choice)
        row._matched = choice
      }
    }
  }
}

const columnOptions = computed(() =>
  [...PERSON_COLUMNS, ...listColumns.value].map((column) => ({ label: column.label, value: COLUMN_CHOICE + column.value })),
)

watch(
  // the map itself too: loading a draft replaces it
  () => [usedVariables.value, whatsappVariables.value, doc.reference_doctype, fieldOptions.value, columnOptions.value, editable.value, doc.template_variable_map],
  syncVariableRows,
  { deep: false },
)

function setReferenceDoctype(doctype) {
  adoptedSource = ''
  doc.reference_doctype = doctype || ''
  // Field rows belonged to the old record type; list columns and fixed text still apply.
  doc.template_variable_map = doc.template_variable_map.filter((row) => row.fill_type !== FILL_FIELD)
}

// "Fill with" offers Fixed text, the person's name, the list's columns, then the
// record type's fields when one is picked.
const fillOptions = computed(() => [
  { label: '', value: '' },
  { label: __('Fixed text'), value: FIXED_CHOICE },
  ...columnOptions.value.map((o, idx) => (idx < PERSON_COLUMNS.length ? o : { ...o, label: __('{0} · from the list', [o.label]) })),
  ...fieldOptions.value.filter((o) => o.value),
])

// A column that the chosen list does not have stays visible, or the row would look empty.
function fillOptionsFor(row) {
  const choice = fillChoice(row)
  if (row.fill_type !== LIST_COLUMN || !choice || fillOptions.value.some((o) => o.value === choice)) return fillOptions.value
  return [...fillOptions.value, { label: __('{0} · not in this list', [row.field]), value: choice }]
}

// The picker's value for a row
function fillChoice(row) {
  if (row.fill_type === FIXED_TEXT) return FIXED_CHOICE
  return row.fill_type === LIST_COLUMN && row.field ? COLUMN_CHOICE + row.field : row.field
}

function setFill(row, value) {
  if (value === FIXED_CHOICE) {
    row.fill_type = FIXED_TEXT
    row.field = ''
  } else {
    const isColumn = value.startsWith(COLUMN_CHOICE)
    row.fill_type = isColumn ? LIST_COLUMN : FILL_FIELD
    row.field = isColumn ? value.slice(COLUMN_CHOICE.length) : value
    row.value = ''
  }
}

function isFilled(row) {
  return row.fill_type === FIXED_TEXT ? Boolean((row.value || '').trim()) : Boolean(row.field)
}

function addProduct() {
  const code = newProduct.value.trim()
  if (!code) return
  if (!doc.products.some((p) => p.item_code === code)) {
    doc.products.push({ item_code: code })
  }
  newProduct.value = ''
}

function emptyRow(channel) {
  return { enabled: false, channel, status: 'Draft' }
}

function applyDoc(loaded) {
  savedDoc = loaded
  reportDoc.value = loaded
  for (const key of Object.keys(doc)) {
    if (loaded[key] !== undefined && loaded[key] !== null) doc[key] = loaded[key]
  }
  doc.template_variable_map = (loaded.template_variable_map || []).map(
    ({ variable, fill_type, field, value }) => ({
      variable,
      fill_type: fill_type || FILL_FIELD,
      field: field || '',
      value: value || '',
    }),
  )
  doc.products = (loaded.products || []).map(({ item_code }) => ({ item_code }))
  // the people a draft was sent to by hand, kept on the draft itself
  if (loaded.individual_recipients) {
    try {
      individualRows.value = JSON.parse(loaded.individual_recipients) || []
    } catch {
      individualRows.value = []
    }
  }
  for (const option of CHANNEL_OPTIONS) {
    const row = (loaded.channels || []).find((r) => r.channel === option.channel)
    rows[option.channel] = row ? { ...row, enabled: true } : emptyRow(option.channel)
  }
  sendLater.value = Boolean(doc.scheduled_time)
  resetDirty()
}

async function load({ silent = false } = {}) {
  if (isNew.value) {
    loading.value = false
    return
  }
  if (!silent) loading.value = true
  try {
    applyDoc(await call('frappe.client.get', { doctype: DOCTYPE, name: docname.value }))
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not load the broadcast'))
  } finally {
    loading.value = false
  }
}

load().then(() => isNew.value && resetDirty())

watch(
  () => [doc.recipient_source, doc.recipient_list],
  async ([source, list]) => {
    listSize.value = null
    if (source !== 'Recipient List' || !list) return
    const value = await call('frappe.client.get_value', {
      doctype: 'Recipient List',
      filters: { name: list },
      fieldname: 'total_contacts',
    })
    listSize.value = value?.total_contacts ?? null
    if (!audienceSent.value && list === doc.recipient_list)
      audienceTotal.value = listSize.value ?? audienceTotal.value
  },
  { immediate: true },
)

watch(
  () => [doc.recipient_source, doc.recipient_list],
  async ([source, list]) => {
    listColumns.value = []
    if (source !== 'Recipient List' || !list) return
    try {
      const columns = await call('msuite_campaigns.audience.api.v1.recipient_list.get_list_columns', { recipient_list: list })
      if (doc.recipient_source === source && doc.recipient_list === list) listColumns.value = columns || []
    } catch {
      // the other ways to fill a variable still work
    }
  },
  { immediate: true },
)

watch(
  () => [loading.value, doc.recipient_source, doc.recipient_list, doc.status],
  () => {
    if (!loading.value) loadAudience()
  },
  { immediate: true },
)

watch(
  () => doc.reference_doctype,
  async (doctype) => {
    fieldOptions.value = []
    if (!doctype) return
    const fields = await call('crm.api.doc.get_fields', { doctype })
    fieldOptions.value = [
      { label: '', value: '' },
      { label: __('ID (name)'), value: 'name' },
      ...fields.map((f) => ({
        label: `${__(f.label || f.fieldname)} (${f.fieldname})`,
        value: f.fieldname,
      })),
    ]
  },
  { immediate: true },
)

// Picking an email template fills Subject and Sender name with the template's
// subject and From Name; with no From Name, Sender name is the Send from
// account's name, the one its emails go out with. A value typed by hand is kept:
// each is replaced only while it is empty or still what was filled in before.
// Opening a draft (a copy too) fills only the ones still empty.
const TEMPLATE_FILLS = { subject_override: 'subject', from_name: 'from_name' }
const templateFilled = { subject_override: '', from_name: '' }
watch(
  () => [loading.value, rows.Email.email_template, rows.Email.email_account],
  async ([isLoading, template, account], old) => {
    if (isLoading) return
    const [values, accountName] = await Promise.all([
      template
        ? call('frappe.client.get_value', {
            doctype: 'Email Template',
            filters: { name: template },
            fieldname: Object.values(TEMPLATE_FILLS),
          }).then((v) => v || {})
        : {},
      account ? accountSenderName(account) : '',
    ])
    if (template !== rows.Email.email_template || account !== rows.Email.email_account) return
    const filled = { subject: values.subject || '', from_name: values.from_name || accountName || '' }
    const justLoaded = !old || old[0]
    for (const [field, source] of Object.entries(TEMPLATE_FILLS)) {
      const value = filled[source]
      const current = rows.Email[field] || ''
      const replace = justLoaded ? !current && value : !current || current === templateFilled[field]
      if (editable.value && replace) rows.Email[field] = value
      templateFilled[field] = value
    }
  },
  { immediate: true },
)

// The name an Email Account's emails go out with
async function accountSenderName(account) {
  try {
    const v = await call('frappe.client.get_value', {
      doctype: 'Email Account',
      filters: { name: account },
      fieldname: ['display_name', 'email_account_name'],
    })
    return v?.display_name || v?.email_account_name || ''
  } catch {
    return ''
  }
}

// Shows the variable rows' inline errors once Save or Launch has been tried.
const checkVariables = ref(false)

// A half-filled variable row: 'field' when the variable has no field or fixed
// text chosen, 'value' when Fixed text has no text, 'variable' when the fill is
// set but the variable is not named. An empty row is not a problem; it is left
// out when saving.
function variableRowProblem(row) {
  if (row._auto && !isFilled(row)) return ''
  const variable = (row.variable || '').trim()
  const fixed = row.fill_type === FIXED_TEXT
  if (variable && fixed && !(row.value || '').trim()) return 'value'
  if (variable && !fixed && !row.field) return 'field'
  if (!variable && (fixed || row.field)) return 'variable'
  return ''
}

function variableProblem() {
  for (const row of doc.template_variable_map) {
    const problem = variableRowProblem(row)
    if (problem === 'field') return __('Pick a field for {0}.', [row.variable.trim()])
    if (problem === 'value') return __('Enter the text for {0}.', [row.variable.trim()])
    if (problem === 'variable') return __('Name the variable in each Template variables row.')
  }
  return ''
}

// --- preview of a channel's message, as one recipient gets it ---
// The channels that have one, and the field of their template.
const PREVIEW_TEMPLATE_FIELD = { Email: 'email_template', WhatsApp: 'whatsapp_template' }
const PREVIEW_METHOD = {
  Email: 'msuite_campaigns.broadcast.api.v1.broadcast.preview_email',
  WhatsApp: 'msuite_campaigns.broadcast.api.v1.broadcast.preview_whatsapp',
}
const preview = reactive({
  open: false, channel: 'Email', loading: false, error: '',
  email: null, message: null, sample: 0, total: 0, skipped: {},
})

function openPreview(channel = 'Email') {
  preview.channel = channel
  preview.email = null
  preview.message = null
  preview.open = true
  loadPreview(0)
}

// Variables written as {{ name }}: built in code, since the template parser reads
// "{{" inside an interpolation as its own delimiter.
const OPEN = '{' + '{'
const CLOSE = '}' + '}'

// Why the preview shows fewer people than were added
const skippedNote = computed(() => {
  const entries = Object.entries(preview.skipped || {})
  if (!entries.length) return ''
  const count = entries.reduce((n, [, c]) => n + c, 0)
  const why = entries.map(([reason, c]) => `${__(reason)}: ${c}`).join(', ')
  return preview.channel === 'WhatsApp'
    ? __('{0} not shown, as the message does not go to them ({1}).', [count, why])
    : __('{0} not shown, as the email does not go to them ({1}).', [count, why])
})

function unfilledNote(names) {
  const list = names.map((name) => `${OPEN} ${name} ${CLOSE}`).join(', ')
  return __(
    'Not filled for this recipient, so it shows as written: {0}. Fill it under Template variables, or add a column with this name to the recipient list.',
    [list],
  )
}

// WhatsApp variables are numbered or named, such as {{1}} or {{first_name}}
function whatsappUnfilledNote(names) {
  const list = names.map((name) => `${OPEN}${name}${CLOSE}`).join(', ')
  return __(
    'Not filled for this recipient, so it shows as written: {0}. Map it under Variables, or fill it from records.',
    [list],
  )
}

async function loadPreview(sample) {
  const channel = preview.channel
  preview.loading = true
  preview.error = ''
  try {
    const res = await call(PREVIEW_METHOD[channel], {
      doc: JSON.stringify(buildDoc()),
      individual_rows: JSON.stringify(doc.recipient_source === 'Individual' ? individualRows.value : []),
      sample,
    })
    // closed, or another channel opened, meanwhile
    if (preview.channel !== channel) return
    if (channel === 'WhatsApp') preview.message = res
    else preview.email = res
    preview.sample = res.sample
    preview.total = res.total
    preview.skipped = res.skipped || {}
  } catch (err) {
    preview.error = err.messages?.[0] || __('Could not build the preview')
  } finally {
    preview.loading = false
  }
}

function missingInput() {
  if (!doc.title?.trim()) return __('Give the broadcast a title.')
  if (doc.recipient_source === 'Recipient List' && !doc.recipient_list)
    return __('Pick a recipient list.')
  const enabled = enabledOptions()
  if (!enabled.length) return __('Turn on at least one channel.')
  for (const option of enabled) {
    for (const field of option.fields.filter((f) => f.required)) {
      if (!rows[option.channel][field.fieldname])
        return __('{0}: fill in {1}.', [__(option.channel), __(field.label)])
    }
  }
  const variables = variableProblem()
  if (variables) {
    checkVariables.value = true
    return variables
  }
  if (doc.schedule_mode === SAME_FOR_ALL && sendLater.value && !doc.scheduled_time)
    return __('Pick when to send it, or choose Send now.')
  if (doc.schedule_mode === SAME_FOR_ALL && sendLater.value && isPast(doc.scheduled_time))
    return __('Pick a time in the future')
  if (doc.schedule_mode === PER_CHANNEL) {
    const late = enabled.find((o) => channelEditable(o.channel) && isPast(rows[o.channel].scheduled_time))
    if (late) return __('{0}: pick a time in the future.', [__(late.channel)])
  }
  return ''
}

function buildDoc() {
  const sameTime = doc.schedule_mode === SAME_FOR_ALL
  const channels = enabledOptions().map((option, idx) => {
    const { enabled, ...row } = rows[option.channel]
    return {
      ...row,
      doctype: 'Broadcast Channel',
      idx: idx + 1,
      // one send time for all channels lives on the broadcast itself
      scheduled_time: sameTime ? null : row.scheduled_time || null,
    }
  })
  return {
    ...(savedDoc || {}),
    doctype: DOCTYPE,
    title: doc.title,
    campaign: doc.campaign || null,
    description: doc.description,
    recipient_source: doc.recipient_source,
    recipient_list: doc.recipient_source === 'Recipient List' ? doc.recipient_list : null,
    individual_recipients:
      doc.recipient_source === 'Individual' ? JSON.stringify(individualRows.value) : null,
    reference_doctype: doc.reference_doctype || null,
    schedule_mode: doc.schedule_mode,
    scheduled_time: sameTime ? (sendLater.value ? doc.scheduled_time : null) : doc.scheduled_time,
    template_variable_map: doc.template_variable_map
      .filter((r) => r.variable?.trim() && isFilled(r))
      .map(({ _auto, _matched, _fixed, _channel, ...r }) => ({ ...r, doctype: 'Broadcast Template Variable' })),
    products: doc.products.map((p) => ({ ...p, doctype: 'Broadcast Product' })),
    channels,
    ...(isNew.value && { status: 'Draft' }),
  }
}

// Saves the form; returns the saved name, or '' when it could not be saved.
// Save Draft needs only a title (and no half-filled variable row, which would
// otherwise be lost); everything else is checked when launching.
function draftProblem() {
  if (!doc.title?.trim()) return __('Give the broadcast a title.')
  const variables = variableProblem()
  if (variables) checkVariables.value = true
  return variables
}

async function persist(check = missingInput) {
  const problem = check()
  if (problem) {
    toast.error(problem)
    return ''
  }
  const method = isNew.value ? 'frappe.client.insert' : 'frappe.client.save'
  const saved = await call(method, { doc: buildDoc() })
  createdName.value = saved.name
  applyDoc(saved)
  return saved.name
}

function openSaved(name) {
  if (props.docname === name) return
  opening = true
  router.replace({ name: 'Broadcast', params: { docname: name } }).finally(() => (opening = false))
}

async function save() {
  busy.value = 'save'
  try {
    const name = await persist(draftProblem)
    if (!name) return
    toast.success(__('Draft saved'))
    openSaved(name)
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not save the broadcast'))
  } finally {
    busy.value = ''
  }
}

async function launch(allowBlankVariables = false) {
  busy.value = 'launch'
  try {
    const name = await persist()
    if (!name) return
    try {
      await call(LAUNCH_METHOD, {
        name,
        individual_rows:
          doc.recipient_source === 'Individual'
            ? JSON.stringify(individualRows.value)
            : '[]',
        allow_blank_variables: allowBlankVariables ? 1 : 0,
      })
    } catch (err) {
      if (err.exc_type === 'BlankTemplateVariables') {
        openSaved(name)
        confirmBlankVariables(err.messages?.[0] || '')
        return
      }
      toast.error(err.messages?.[0] || __('Saved, but could not launch the broadcast'))
      openSaved(name)
      return
    }
    const launched = await call('frappe.client.get', { doctype: DOCTYPE, name })
    applyDoc(launched)
    if (launched.launch_error) {
      toast.error(launched.launch_error)
    } else if ((launched.channels || []).some((r) => r.status === 'Draft')) {
      toast.warning(
        __('No reachable recipients were found for one or more channels, so they stay in Draft.'),
      )
    } else {
      toast.success(__('Broadcast launched to {0} recipients', [launched.total_recipients || 0]))
    }
    openSaved(name)
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not save the broadcast'))
  } finally {
    busy.value = ''
  }
}

// Some emails would have an empty variable: say which, and let the person
// fix it or launch anyway.
// the server sends "intro <ul><li>…</li></ul> advice"; a dialog shows one paragraph
function flattenWarning(html) {
  const page = new DOMParser().parseFromString(html, 'text/html')
  page.querySelectorAll('ul').forEach((ul) => {
    const items = [...ul.querySelectorAll('li')].map((li) => li.textContent.trim())
    ul.replaceWith(` ${items.join('; ')}. `)
  })
  page.querySelectorAll('br').forEach((br) => br.replaceWith(' '))
  return (page.body.textContent || '').replace(/\s+/g, ' ').trim()
}

function confirmBlankVariables(html) {
  $dialog({
    title: __('Some messages have empty values'),
    message: flattenWarning(html),
    size: 'md',
    actions: [
      { label: __('Go back'), onClick: ({ close }) => close() },
      {
        label: __('Launch anyway'),
        variant: 'solid',
        onClick: ({ close }) => {
          close()
          launch(true)
        },
      },
    ],
  })
}

// Reasons the server gives for leaving someone out, in words
const SKIP_REASONS = {
  invalid_email: 'Invalid email address',
  invalid_phone: 'Invalid phone number',
  duplicate: 'Added twice',
  unsubscribed: 'Already unsubscribed',
}

// Who gets it on each channel, and who is left out and why
async function launchAudience() {
  const channels = enabledOptions().map((o) => o.channel)
  try {
    return await call('msuite_campaigns.broadcast.api.v1.broadcast.preview_broadcast', {
      payload: JSON.stringify({
        recipient_source: doc.recipient_source,
        recipient_list: doc.recipient_list,
        channels,
        individual_rows: doc.recipient_source === 'Individual' ? individualRows.value : [],
      }),
    })
  } catch {
    return null
  }
}

function audienceText(preview) {
  const total = preview?.total || 0
  const parts = Object.entries(preview?.channels || {}).map(([channel, c]) => {
    const skipped = Object.entries(c.reasons || {})
      .map(([reason, n]) => `${__(SKIP_REASONS[reason] || reason)}: ${n}`)
      .join(', ')
    // people added by hand have one address each, so "of all" would count the other channels'
    const line =
      doc.recipient_source === 'Individual'
        ? __('{0}: goes to {1}', [__(channel), c.reachable])
        : __('{0}: goes to {1} of {2}', [__(channel), c.reachable, total])
    return c.dropped ? `${line}; ${__('{0} skipped', [c.dropped])} (${skipped})` : line
  })
  return parts.join('. ') + '.'
}

async function confirmLaunch() {
  const problem =
    missingInput() ||
    (doc.recipient_source === 'Individual' && !individualRows.value.length
      ? __('Add at least one person to send to.')
      : '')
  if (problem) {
    toast.error(problem)
    return
  }
  busy.value = 'launch'
  const [preview, warnings] = await Promise.all([launchAudience(), launchWarnings()])
  if (warnings.template_problem) {
    busy.value = ''
    toast.error(warnings.template_problem)
    return
  }
  const blank = warnings.blank_variables
  const recent = warnings.recent_marketing
  busy.value = ''
  const audience = preview
    ? audienceText(preview)
    : doc.recipient_source === 'Recipient List'
      ? __('It goes to everyone in {0}.', [doc.recipient_list])
      : __('It goes to {0}.', [individualSummary.value])
  const when = isScheduled.value ? __('It goes out at the scheduled time.') : __('It goes out right away.')
  // empty variables and people messaged a short time ago are said here, before launching, not after
  $dialog({
    title: blank
      ? __('Launch with empty values?')
      : recent
        ? __('Some people just got a marketing message')
        : __('Launch this broadcast?'),
    message: [audience, when, blank && flattenWarning(blank), recent].filter(Boolean).join(' '),
    size: 'md',
    actions: [
      { label: blank || recent ? __('Go back') : __('Cancel'), onClick: ({ close }) => close() },
      {
        label: blank || recent ? __('Launch anyway') : __('Launch'),
        variant: 'solid',
        onClick: ({ close }) => {
          close()
          launch(Boolean(blank))
        },
      },
    ],
  })
}

async function launchWarnings() {
  if (!enabledOptions().some(({ channel }) => rows[channel][PREVIEW_TEMPLATE_FIELD[channel]])) return {}
  try {
    const res = await call('msuite_campaigns.broadcast.api.v1.broadcast.launch_warnings', {
      doc: JSON.stringify(buildDoc()),
      individual_rows: doc.recipient_source === 'Individual' ? JSON.stringify(individualRows.value) : '[]',
    })
    return res || {}
  } catch {
    return {}
  }
}
</script>
