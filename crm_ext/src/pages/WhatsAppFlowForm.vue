<template>
  <LayoutHeader>
    <template #left-header>
      <div class="flex items-center gap-2">
        <Breadcrumbs :items="breadcrumbs" />
        <Badge v-if="record" variant="subtle" :theme="STATUS_THEMES[record.status] || 'gray'" :label="__(record.status || 'Draft')" />
        <Badge v-if="dirty" variant="subtle" theme="orange" :label="__('Not saved')" />
      </div>
    </template>
    <template v-if="!loading && !loadError" #right-header>
      <Dropdown v-if="menu.length" :options="menu" placement="right">
        <Button variant="subtle" :aria-label="__('More')" :loading="['status', 'sync', 'deprecate'].includes(busy)" :disabled="Boolean(busy)">
          <LucideEllipsis class="size-4" />
        </Button>
      </Dropdown>
      <template v-if="editable">
        <Button :label="__('Save draft')" :loading="busy === 'save'" :disabled="Boolean(busy) || !dirty" @click="saveDraft" />
        <Button variant="solid" :label="record?.flow_id ? __('Publish') : __('Create + Publish')" :loading="busy === 'publish'" :disabled="Boolean(busy)" @click="confirmPublish" />
      </template>
    </template>
  </LayoutHeader>

  <div v-if="loading" class="flex flex-1 items-center justify-center text-ink-gray-5">
    <LoadingIndicator class="size-5" />
  </div>
  <div v-else-if="loadError" class="p-5"><ErrorMessage :message="loadError" /></div>
  <template v-else>
    <div v-if="error || shown.length || notice" class="flex flex-col gap-2 px-5 pb-3 pt-1">
      <ErrorMessage v-if="error || shown.length" :message="error || __('Correct what is marked, then try again.')" />
      <Alert v-if="notice" :theme="notice.theme" :title="notice.title" :description="notice.text" />
    </div>

    <div class="flow-builder border-t border-outline-gray-1">
      <!-- the canvas: what starts the flow, then its screens in order -->
      <div class="flow-canvas bg-surface-gray-1" @click.self="select()">
        <div class="flow-nodes" @click.self="select()">
          <div class="flow-node rounded-lg border border-outline-gray-2 bg-surface-base p-3">
            <div class="flex items-center gap-2.5">
              <span class="flex size-8 shrink-0 items-center justify-center rounded bg-surface-green-2 text-ink-green-6"><LucidePlay class="size-4" /></span>
              <div class="min-w-0">
                <div class="text-sm text-ink-gray-5">{{ __('Trigger') }}</div>
                <div class="truncate text-base font-medium text-ink-gray-9">{{ __('User opens chat') }}</div>
              </div>
            </div>
            <p class="mt-2.5 border-t border-outline-gray-1 pt-2.5 text-sm text-ink-gray-5">{{ __('Starts flow automatically') }}</p>
          </div>

          <template v-for="(item, idx) in flow.screens" :key="item.id">
            <span class="flow-line" aria-hidden="true" />
            <div
              class="flow-node relative rounded-lg border bg-surface-base"
              :class="screen === item ? 'border-outline-gray-5 shadow-md' : 'border-outline-gray-2 hover:border-outline-gray-3'"
            >
              <div class="flex items-center gap-1 p-3 pb-0">
                <button type="button" class="flex min-w-0 flex-1 items-center gap-2.5 text-left" :aria-label="__('Screen {0}: {1}', [idx + 1, item.screen_title])" :aria-pressed="screen === item && !field" @click="select(item)">
                  <span class="flex size-8 shrink-0 items-center justify-center rounded" :class="item.terminal ? 'bg-surface-green-2 text-ink-green-6' : 'bg-surface-gray-2 text-ink-gray-7'">
                    <LucideCheck v-if="item.terminal" class="size-4" />
                    <LucideFileText v-else class="size-4" />
                  </span>
                  <span class="min-w-0">
                    <span class="block text-sm text-ink-gray-5">{{ item.terminal ? __('Screen {0}, final', [idx + 1]) : __('Screen {0}', [idx + 1]) }}</span>
                    <span class="block truncate text-base font-medium text-ink-gray-9">{{ item.screen_title || __('Untitled') }}</span>
                  </span>
                </button>
                <LucideCircleAlert v-if="shown.some((p) => p.screen === item.id)" class="size-4 shrink-0 text-ink-red-6" :aria-label="__('Needs a correction')" />
                <Button v-if="editable" variant="ghost" :aria-label="__('Remove screen {0}', [idx + 1])" @click="removeScreen(item)"><LucideX class="size-3.5" /></Button>
              </div>
              <div class="mx-3 mt-2.5 flex flex-col gap-1 border-t border-outline-gray-1 py-2.5">
                <button
                  v-for="part in item.fields"
                  :key="part.id"
                  type="button"
                  class="flex items-center gap-2 rounded border px-2 py-1 text-left text-sm"
                  :class="field === part ? 'border-outline-gray-5 bg-surface-gray-2' : 'border-outline-gray-1 bg-surface-gray-1 hover:border-outline-gray-3'"
                  @click="select(item, part)"
                >
                  <span class="min-w-0 flex-1 truncate text-ink-gray-8">{{ part.label || part.field_name || __('Untitled') }}</span>
                  <span class="shrink-0 text-ink-gray-5">{{ __(fieldType(part.field_type).short) }}</span>
                </button>
                <span v-if="!item.fields.length" class="py-1 text-sm text-ink-gray-5">{{ __('No fields yet') }}</span>
              </div>
            </div>
          </template>

          <template v-if="editable && flow.screens.length < MAX_SCREENS">
            <span class="flow-line" aria-hidden="true" />
            <button type="button" class="flex h-16 w-36 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-outline-gray-3 bg-surface-base text-sm text-ink-gray-7 hover:border-outline-gray-5 hover:text-ink-gray-9" @click="addScreen">
              <LucidePlus class="size-4" />
              {{ __('Add Screen') }}
            </button>
          </template>
        </div>
      </div>

      <!-- the settings of what is selected: a field, a screen or the flow -->
      <aside ref="panel" class="flow-panel border-outline-gray-1 bg-surface-base" :aria-label="panelTitle">
        <div class="flex h-12 shrink-0 items-center gap-2 border-b border-outline-gray-1 px-4">
          <Button v-if="screen" variant="ghost" :aria-label="__('Back')" @click="field ? select(screen) : select()"><LucideArrowLeft class="size-4" /></Button>
          <LucideSlidersHorizontal v-else class="size-4 text-ink-gray-6" />
          <h2 class="truncate text-base font-semibold text-ink-gray-9">{{ panelTitle }}</h2>
        </div>

        <div class="flow-panel-body flex flex-col gap-4 p-4">
          <template v-if="field">
            <FormControl v-model="field.field_type" type="select" :label="__('Field Type')" :options="typeOptions" :disabled="!editable" @update:model-value="onType" />
            <div>
              <FormControl v-model="field.field_name" type="text" :label="__('Field Name')" :placeholder="__('e.g. customer_name')" :disabled="!editable" :description="__('The name of the answer. Used once in the flow.')" @blur="field.field_name = asName(field.field_name)" />
              <ErrorMessage class="mt-1" :message="problem('field_name')" />
            </div>
            <div>
              <FormControl v-model="field.label" :type="['TextBody', 'TextCaption'].includes(field.field_type) ? 'textarea' : 'text'" :label="isDisplay(field.field_type) ? __('Display Text') : __('Label')" :disabled="!editable" />
              <ErrorMessage class="mt-1" :message="problem('label')" />
            </div>
            <FormControl v-if="!isDisplay(field.field_type)" v-model="field.required" type="checkbox" :label="__('Required')" :disabled="!editable" />

            <div v-if="isChoice(field.field_type)" class="flex flex-col gap-2">
              <span class="text-sm text-ink-gray-6">{{ __('Options') }}</span>
              <div v-for="(option, idx) in field.options" :key="idx" class="flex items-center gap-2">
                <TextInput v-model="option.title" class="min-w-0 flex-[2]" :placeholder="__('Title')" :aria-label="__('Title of option {0}', [idx + 1])" :disabled="!editable" @blur="option.id ||= asName(option.title)" />
                <TextInput v-model="option.id" class="min-w-0 flex-1" :placeholder="__('ID')" :aria-label="__('ID of option {0}', [idx + 1])" :disabled="!editable" />
                <Button v-if="editable" variant="ghost" :aria-label="__('Remove option {0}', [idx + 1])" @click="field.options.splice(idx, 1)"><LucideX class="size-3.5" /></Button>
              </div>
              <Button v-if="editable" class="self-start" :label="__('Add Option')" @click="field.options.push({ id: '', title: '' })">
                <template #prefix><LucidePlus class="size-4" /></template>
              </Button>
              <ErrorMessage :message="problem('options')" />
            </div>

            <div v-if="isText(field.field_type)">
              <div class="flex gap-3">
                <FormControl v-if="field.field_type === 'TextInput'" v-model="field.min_chars" class="min-w-0 flex-1" type="number" min="0" :label="__('Min Chars')" :disabled="!editable" />
                <FormControl v-model="field.max_chars" class="min-w-0 flex-1" type="number" min="0" :label="__('Max Chars')" :disabled="!editable" />
              </div>
              <ErrorMessage class="mt-1" :message="problem('chars')" />
            </div>
            <FormControl v-if="hasHelperText(field.field_type)" v-model="field.helper_text" type="text" :label="__('Helper Text')" :placeholder="__('Hint shown below the field')" :disabled="!editable" />
            <FormControl v-if="hasErrorMessage(field.field_type)" v-model="field.error_message" type="text" :label="__('Error Message')" :placeholder="__('Shown when the answer is not valid')" :disabled="!editable" />
            <FormControl v-if="hasFirstValue(field.field_type)" v-model="field.init_value" type="text" :label="firstValueLabel" :disabled="!editable" />
            <Button v-if="editable" theme="red" :label="__('Delete Field')" @click="removeField">
              <template #prefix><LucideTrash2 class="size-4" /></template>
            </Button>
          </template>

          <template v-else-if="screen">
            <div>
              <FormControl v-model="screen.screen_id" type="text" :label="__('Screen ID')" :placeholder="__('e.g. CUSTOMER_DETAILS')" :disabled="!editable || screen.saved" :description="screen.saved ? __('Locked after saving.') : __('Cannot be changed after saving.')" @blur="screen.screen_id = asName(screen.screen_id, true)" />
              <ErrorMessage class="mt-1" :message="editable && hasNumber(screen) ? __(NO_NUMBERS) : problem('screen_id')" />
            </div>
            <div>
              <FormControl v-model="screen.screen_title" type="text" :maxlength="MAX_TITLE" :label="__('Screen Title')" :disabled="!editable" />
              <ErrorMessage class="mt-1" :message="problem('screen_title')" />
            </div>
            <FormControl v-model="screen.terminal" type="checkbox" :label="__('Final screen')" :description="__('The last step, which completes the flow.')" :disabled="!editable" />
            <FormControl v-if="screen.terminal" v-model="screen.success_message" type="text" :label="__('Success Message')" :placeholder="__('Thank you for your submission!')" :disabled="!editable" />

            <div class="flex flex-col gap-1.5">
              <div class="flex items-center justify-between">
                <span class="text-sm text-ink-gray-6">{{ __('Fields') }}</span>
                <Button v-if="editable && screen.fields.length < MAX_FIELDS" variant="ghost" :label="__('Add field')" @click="addField">
                  <template #prefix><LucidePlus class="size-4" /></template>
                </Button>
              </div>
              <div v-for="(part, idx) in screen.fields" :key="part.id" class="flex items-center gap-1 rounded border border-outline-gray-1 bg-surface-gray-1 pl-2.5">
                <button type="button" class="flex min-w-0 flex-1 items-center gap-2 py-1.5 text-left text-sm" @click="select(screen, part)">
                  <span class="min-w-0 flex-1 truncate text-ink-gray-8">{{ part.label || part.field_name || __('Untitled') }}</span>
                  <span class="shrink-0 text-ink-gray-5">{{ __(fieldType(part.field_type).short) }}</span>
                </button>
                <template v-if="editable">
                  <Button variant="ghost" :aria-label="__('Move {0} up', [part.label || part.field_name])" :disabled="idx === 0" @click="move(screen.fields, idx, -1)"><LucideChevronUp class="size-3.5" /></Button>
                  <Button variant="ghost" :aria-label="__('Move {0} down', [part.label || part.field_name])" :disabled="idx === screen.fields.length - 1" @click="move(screen.fields, idx, 1)"><LucideChevronDown class="size-3.5" /></Button>
                </template>
              </div>
              <span v-if="!screen.fields.length" class="text-sm text-ink-amber-7">{{ __('No fields on this screen yet. Add one before you publish.') }}</span>
            </div>

            <div v-if="editable && flow.screens.length > 1" class="flex gap-2">
              <Button :label="__('Move Left')" :disabled="screenIndex === 0" @click="move(flow.screens, screenIndex, -1)" />
              <Button :label="__('Move Right')" :disabled="screenIndex === flow.screens.length - 1" @click="move(flow.screens, screenIndex, 1)" />
            </div>
          </template>

          <template v-else>
            <ErrorMessage :message="problem('screens')" />
            <div>
              <FormControl v-model="flow.flow_name" type="text" :label="__('Flow Name')" :placeholder="__('e.g. Lead Survey Flow')" :disabled="!editable" required />
              <ErrorMessage class="mt-1" :message="problem('flow_name')" />
            </div>
            <div>
              <FormControl v-model="flow.whatsapp_account" type="select" :label="__('WhatsApp Account')" :placeholder="__('Select an account')" :options="accountOptions" :disabled="!editable || Boolean(record?.flow_id)" required />
              <ErrorMessage class="mt-1" :message="problem('whatsapp_account')" />
            </div>
            <div>
              <MultiSelect v-model="flow.categories" class="w-full" hide-search :label="__('Categories')" :placeholder="__('Select categories')" :options="CATEGORIES.map((c) => ({ ...c, label: __(c.label) }))" :disabled="!editable" required />
              <ErrorMessage class="mt-1" :message="problem('categories')" />
            </div>
            <FormControl v-model="flow.description" type="textarea" :label="__('Description')" :placeholder="__('What the flow is for')" :disabled="!editable" />
            <div>
              <FormControl v-model="flow.flow_cta" type="text" :maxlength="MAX_CTA" :label="__('Call to Action')" :description="__('Text of the button that opens the flow. {0}/{1}', [flow.flow_cta.length, MAX_CTA])" :disabled="!editable" />
              <ErrorMessage class="mt-1" :message="problem('flow_cta')" />
            </div>
            <FormControl v-model="flow.data_api_version" type="select" :label="__('Flow JSON Version')" :options="versionOptions" :disabled="!editable" />

            <div v-if="record?.flow_id" class="flex flex-col gap-2">
              <span class="text-sm text-ink-gray-6">{{ __('WhatsApp Flow ID') }}</span>
              <span class="break-all text-base text-ink-gray-8">{{ record.flow_id }}</span>
              <div class="flex flex-wrap gap-2">
                <Button :label="__('Preview')" :loading="busy === 'preview'" :disabled="Boolean(busy)" @click="openPreview" />
                <Button :label="__('View Responses')" @click="showResponses = true" />
              </div>
            </div>
            <form v-if="record?.flow_id && perms.write" class="flex flex-col gap-2" @submit.prevent="sendTest">
              <FormControl v-model="testPhone" type="tel" :label="__('Send Test')" :placeholder="__('Phone number with country code')" @update:modelValue="clearTest" />
              <ErrorMessage :message="testError" />
              <p v-if="testNote" role="status" class="text-sm text-ink-gray-6">{{ testNote }}</p>
              <Button type="submit" class="self-start" :label="__('Send')" :loading="busy === 'test'" :disabled="Boolean(busy) || !testPhone.trim()" />
            </form>

            <div v-if="record?.flow_json" class="flex flex-col gap-2">
              <Button variant="ghost" class="self-start" :label="__('Flow JSON Preview')" :aria-expanded="showJson" @click="showJson = !showJson">
                <template #prefix><LucideChevronRight class="size-4 transition-transform" :class="showJson && 'rotate-90'" /></template>
              </Button>
              <template v-if="showJson">
                <span v-if="dirty" class="text-sm text-ink-gray-5">{{ __('As last saved.') }}</span>
                <pre class="max-h-64 overflow-auto whitespace-pre-wrap break-all rounded bg-surface-gray-2 p-3 text-xs text-ink-gray-8">{{ record.flow_json }}</pre>
              </template>
            </div>
          </template>
        </div>
      </aside>
    </div>
  </template>

  <FlowResponsesDialog v-if="record" v-model:open="showResponses" :flow="record.name" />
</template>

<script setup>
// The builder of one WhatsApp Flow: its screens on a canvas, and beside it the settings of
// the flow, or of the screen or field selected there. It has the layout of MSuite's own
// builder and saves through the same calls of msuite_whatsapp, but needs no msuite_frontend.
// A flow can only be changed while it is a draft: Meta locks it once it is published.
import FlowResponsesDialog from '@/components/FlowResponsesDialog.vue'
import LayoutHeader from '@/components/LayoutHeader.vue'
import { globalStore } from '@/stores/global'
import { confirmDeleteRecord } from '@/utils/deleteRecord.js'
import { useLeaveGuard } from '@/utils/leaveGuard.js'
import {
  CATEGORIES, FIELD_TYPES, MAX_CTA, MAX_FIELDS, MAX_SCREENS, MAX_TITLE, NO_NUMBERS, VERSIONS,
  asName, emptyFlow, emptyScreens, fieldType, fromDoc, hasErrorMessage, hasFirstValue, hasHelperText, hasNumber, isChoice, isDisplay, isText,
  newField, newScreen, problems, toPayload,
} from '@/utils/whatsappFlow.js'
import { Badge, Breadcrumbs, Dropdown, LoadingIndicator, MultiSelect, call, toast } from 'frappe-ui'
import { computed, nextTick, onBeforeUnmount, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import LucideArrowLeft from '~icons/lucide/arrow-left'
import LucideCheck from '~icons/lucide/check'
import LucideChevronDown from '~icons/lucide/chevron-down'
import LucideChevronRight from '~icons/lucide/chevron-right'
import LucideChevronUp from '~icons/lucide/chevron-up'
import LucideCircleAlert from '~icons/lucide/circle-alert'
import LucideEllipsis from '~icons/lucide/ellipsis'
import LucideFileText from '~icons/lucide/file-text'
import LucidePlay from '~icons/lucide/play'
import LucidePlus from '~icons/lucide/plus'
import LucideSlidersHorizontal from '~icons/lucide/sliders-horizontal'
import LucideTrash2 from '~icons/lucide/trash-2'
import LucideX from '~icons/lucide/x'

const props = defineProps({ docname: { type: String, required: true } })

const DOCTYPE = 'WhatsApp Flow'
const API = 'msuite_whatsapp.api.v1.app.crud'
const STATUS_THEMES = { Published: 'green', Blocked: 'red', Throttled: 'orange' }

const router = useRouter()
const { $dialog } = globalStore()
const isNew = props.docname === 'new'
const flow = reactive(emptyFlow())
const record = ref(null) // the flow as last saved
const perms = reactive({ write: isNew, delete: false })
const accounts = ref([])
const loading = ref(true)
const loadError = ref('')
const error = ref('')
const notice = ref(null)
const busy = ref('')
const saved = ref('')
const testPhone = ref('')
// Why the last test was not sent, shown under its field
const testError = ref('')
// How far the last test is
const testNote = ref('')
const showJson = ref(false)
const showResponses = ref(false)

const dirty = computed(() => !loading.value && !loadError.value && JSON.stringify(flow) !== saved.value)
const editable = computed(() => perms.write && (record.value?.status || 'Draft') === 'Draft')
useLeaveGuard(dirty, 'Your changes to this flow will be lost.')

const breadcrumbs = computed(() => [
  { label: __('WhatsApp Flows'), route: { name: 'WhatsApp Flows' } },
  { label: flow.flow_name || (isNew ? __('Untitled Flow') : props.docname), route: { name: 'WhatsApp Flow', params: { docname: props.docname } } },
])
const accountOptions = computed(() => {
  const options = accounts.value.map((a) => ({ label: a.status && a.status !== 'Active' ? `${a.account_name || a.name} (${__(a.status)})` : a.account_name || a.name, value: a.name }))
  const own = flow.whatsapp_account
  return own && !options.some((o) => o.value === own) ? [...options, { label: own, value: own }] : options
})
const versionOptions = computed(() => {
  const own = flow.data_api_version
  return [...(VERSIONS.includes(own) ? [] : [own]), ...VERSIONS].map((v) => ({ label: v === '6.0' ? __('6.0 (Widest compatibility)') : v, value: v }))
})
const typeOptions = FIELD_TYPES.map((t) => ({ label: __(t.label), value: t.value }))

// ── What is selected ────────────────────────────────────────────────────────

const screenId = ref('')
const fieldId = ref('')
const panel = ref(null)
const screenIndex = computed(() => flow.screens.findIndex((s) => s.id === screenId.value))
const screen = computed(() => flow.screens[screenIndex.value] || null)
const field = computed(() => screen.value?.fields.find((f) => f.id === fieldId.value) || null)
const panelTitle = computed(() => {
  if (field.value) return __('Edit Field')
  return screen.value ? __('Screen {0}', [screenIndex.value + 1]) : __('Flow Configuration')
})
const firstValueLabel = computed(() => ({ Image: __('Image URL'), EmbeddedLink: __('Target Screen ID') })[field.value.field_type] || __('Default Value'))

function select(to, part) {
  screenId.value = to?.id || ''
  fieldId.value = part?.id || ''
  // on a narrow screen the settings are below the canvas
  if (window.innerWidth < 900 && to) nextTick(() => panel.value?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
}

// ── Screens and fields ──────────────────────────────────────────────────────

function addScreen() {
  const added = newScreen(flow.screens)
  // the new last screen is the final one, unless another screen was chosen for that
  const last = flow.screens.at(-1)
  if (!last || last.terminal) {
    if (last) last.terminal = false
    added.terminal = true
  }
  flow.screens.push(added)
  select(added)
}

function removeScreen(item) {
  const remove = () => {
    flow.screens.splice(flow.screens.indexOf(item), 1)
    if (screenId.value === item.id) select()
  }
  if (!item.fields.length) return remove()
  ask(__('Remove {0}?', [item.screen_title || __('Untitled')]), __('Its fields are removed too.'), __('Remove'), remove, 'red')
}

function addField() {
  const added = newField(flow.screens)
  screen.value.fields.push(added)
  select(screen.value, added)
}

function removeField() {
  screen.value.fields.splice(screen.value.fields.indexOf(field.value), 1)
  select(screen.value)
}

function onType(type) {
  if (isChoice(type) && !field.value.options.length) field.value.options.push({ id: '', title: '' })
}

function move(list, idx, by) {
  list.splice(idx + by, 0, ...list.splice(idx, 1))
}

// ── Problems: shown from the first save on, and gone once corrected ─────────

const checked = ref(false)
const shown = computed(() => (checked.value ? problems(flow) : []))

function problem(key) {
  const at = field.value ? { screen: screenId.value, field: fieldId.value } : { screen: screen.value?.id }
  const found = shown.value.find((p) => p.key === key && p.screen === at.screen && p.field === at.field)
  return found ? __(found.message, found.args) : ''
}

function isValid() {
  checked.value = true
  error.value = ''
  const first = shown.value[0]
  if (!first) return true
  const at = flow.screens.find((s) => s.id === first.screen)
  select(at, at?.fields.find((f) => f.id === first.field))
  return false
}

// ── Server ──────────────────────────────────────────────────────────────────

// The last message is why it failed; those before it can be about steps that worked
function reason(err, otherwise) {
  const text = new DOMParser().parseFromString(err.messages?.filter(Boolean).at(-1) || '', 'text/html').body.textContent.trim()
  return text || otherwise
}

async function run(name, work, otherwise) {
  busy.value = name
  error.value = ''
  notice.value = null
  try {
    return await work()
  } catch (err) {
    error.value = reason(err, otherwise)
    return null
  } finally {
    busy.value = ''
  }
}

const post = (method, args) => call(`${API}.${method}`, { name: record.value?.name, ...args })

/** Shows a flow from the server, with the same screen and field selected. */
function show(doc) {
  const at = screenIndex.value
  const part = screen.value?.fields.indexOf(field.value) ?? -1
  record.value = doc
  Object.assign(flow, fromDoc(doc))
  saved.value = JSON.stringify(flow)
  select(flow.screens[at], flow.screens[at]?.fields[part])
}

async function save() {
  show(await call(`${API}.save_flow`, { doc: JSON.stringify(toPayload(flow, record.value?.name)) }))
  checked.value = false
}

// The name of the record follows the flow's name
function followName() {
  if (record.value && record.value.name !== props.docname) router.replace({ name: 'WhatsApp Flow', params: { docname: record.value.name } })
}

async function saveDraft() {
  if (!isValid()) return
  const done = await run('save', async () => (await save(), true), __('Could not save the flow'))
  if (!done) return
  const empty = emptyScreens(flow)
  if (empty.length) toast.warning(__('Flow saved. Add a field to {0} before you publish.', [empty.map((s) => s.screen_title).join(', ')]))
  else toast.success(__('Flow saved'))
  followName()
}

function confirmPublish() {
  if (!isValid()) return
  const [empty] = emptyScreens(flow)
  if (empty) {
    select(empty)
    error.value = __('Add a field to {0}, then publish.', [empty.screen_title])
    return
  }
  ask(__('Publish {0}?', [flow.flow_name]), __('It is sent to WhatsApp and can be used in templates. A published flow cannot be changed any more.'), __('Publish'), publish)
}

async function publish() {
  const done = await run(
    'publish',
    async () => {
      if (dirty.value || !record.value) await save()
      if (!record.value.flow_id) show(await post('create_flow_on_whatsapp'))
      show(await post('publish_flow_to_whatsapp'))
      return true
    },
    __('Could not publish the flow'),
  )
  // WhatsApp can have the flow although publishing failed: show its status and ID
  if (!done && record.value && !record.value.flow_id && !dirty.value) await call(`${API}.get_flow`, { name: record.value.name }).then(show).catch(() => {})
  if (done) toast.success(__('Flow published on WhatsApp'))
  else if (record.value && record.value.name !== props.docname) {
    // it was saved: its own page opens, and says there why it is not published
    failedPublish = error.value
  }
  followName()
}

async function checkStatus() {
  await run(
    'status',
    async () => {
      const data = await post('get_flow_status_from_whatsapp')
      if (data?.status) record.value.status = data.status.charAt(0) + data.status.slice(1).toLowerCase()
      const wrong = (data?.validation_errors || []).map((e) => e.message || e.error).filter(Boolean)
      notice.value = wrong.length
        ? { theme: 'red', title: __('WhatsApp found problems in this flow'), text: wrong.join('; ') }
        : { theme: 'green', title: __('Status on WhatsApp: {0}. No problems found.', [__(record.value.status)]) }
    },
    __('Could not get the status from WhatsApp'),
  )
}

const sync = () =>
  run('sync', async () => (show(await post('sync_flow_from_whatsapp')), toast.success(__('Flow is as on WhatsApp'))), __('Could not get the flow from WhatsApp'))

const deprecate = () =>
  run('deprecate', async () => (show(await post('deprecate_flow_on_whatsapp')), toast.success(__('Flow deprecated'))), __('Could not deprecate the flow'))

async function openPreview() {
  // opened at the click: a browser blocks a tab opened after waiting
  const tab = window.open('', '_blank')
  const url = await run('preview', async () => (await post('get_flow_preview_url'))?.preview_url, __('Could not get the preview'))
  if (url && tab) {
    tab.opener = null
    tab.location.href = url
  } else tab?.close()
}

// WhatsApp takes a test at once, and says a moment later when it does not deliver it
const TEST_CHECKS = 10
const TEST_CHECK_MS = 2000
let testRun = 0

function clearTest() {
  testRun++
  testError.value = ''
  testNote.value = ''
}
onBeforeUnmount(clearTest)

async function followTest(phone, number) {
  const run = testRun
  testNote.value = __('WhatsApp took the test for {0}. Waiting for it to be delivered…', [number])
  for (let i = 0; i < TEST_CHECKS; i++) {
    await new Promise((resolve) => setTimeout(resolve, TEST_CHECK_MS))
    if (run !== testRun) return
    // No answer to one check: the next one asks again
    const result = await post('get_flow_test_result', { phone_number: phone }).catch(() => null)
    if (run !== testRun) return
    if (result?.state === 'failed') {
      testNote.value = ''
      testError.value = __('Not delivered to {0}. {1}', [number, result.reason])
      return
    }
    if (result?.state === 'delivered') {
      testNote.value = __('Test delivered to {0}.', [number])
      return
    }
  }
  testNote.value = __('WhatsApp took the test for {0}, but has not said that it was delivered. View Responses shows it if it fails.', [number])
}

async function sendTest() {
  clearTest()
  await run('test', async () => {
    const typed = testPhone.value.trim()
    try {
      const answer = await post('send_test_flow', { phone_number: typed })
      // The server adds the country code when it is missing
      const number = answer?.phone_number ? `+${answer.phone_number}` : typed
      followTest(answer?.phone_number || typed, number)
    } catch (err) {
      testError.value = reason(err, __('Could not send the test'))
    }
  })
}

const menu = computed(() => {
  if (!record.value) return []
  const onMeta = record.value.flow_id && perms.write
  return [
    { label: __('View Responses'), onClick: () => (showResponses.value = true) },
    onMeta && { label: __('Check Status'), onClick: checkStatus },
    onMeta && {
      label: __('Sync from WhatsApp'),
      onClick: () => ask(__('Sync from WhatsApp?'), __('The flow is replaced with the one on WhatsApp. Changes made only here are lost.'), __('Sync'), sync),
    },
    onMeta && record.value.status === 'Published' && {
      label: __('Deprecate'),
      onClick: () => ask(__('Deprecate {0}?', [record.value.flow_name]), __('It can no longer be sent or opened. This cannot be undone.'), __('Deprecate'), deprecate, 'red'),
    },
    perms.delete && { label: __('Delete'), theme: 'red', onClick: remove },
  ].filter(Boolean)
})

function remove() {
  confirmDeleteRecord({
    name: record.value.name,
    label: record.value.flow_name,
    method: `${API}.bulk_delete_flows`,
    note: 'It is deleted here, not on WhatsApp. Templates with a button that opens it need another flow. This cannot be undone.',
    onDeleted: () => {
      saved.value = JSON.stringify(flow)
      router.push({ name: 'WhatsApp Flows' })
    },
  })
}

function ask(title, message, action, work, theme) {
  $dialog({
    title,
    message,
    size: 'sm',
    actions: [
      { label: __('Cancel'), onClick: ({ close }) => close() },
      { label: action, variant: 'solid', ...(theme ? { theme } : {}), onClick: ({ close }) => (close(), work()) },
    ],
  })
}

async function load() {
  const getAccounts = call(`${API}.get_waba_accounts`).then((list) => (accounts.value = list || []))
  try {
    if (isNew) {
      await getAccounts
      saved.value = JSON.stringify(flow)
    } else {
      const [doc, permissions] = await Promise.all([
        call(`${API}.get_flow`, { name: props.docname }),
        call('frappe.client.get_doc_permissions', { doctype: DOCTYPE, docname: props.docname }),
        // a reader of flows may have no access to accounts: the flow shows its own
        getAccounts.catch(() => {}),
      ])
      perms.write = Boolean(permissions?.permissions?.write)
      perms.delete = Boolean(permissions?.permissions?.delete)
      show(doc)
    }
  } catch (err) {
    loadError.value = reason(err, __('Could not open the flow'))
  } finally {
    loading.value = false
  }
  error.value = failedPublish
  failedPublish = ''
}
load()
</script>

<script>
// Why a publish failed, for the page of the flow it was saved as
let failedPublish = ''
</script>

<style scoped>
.flow-builder {
  display: flex;
  flex: 1;
  min-height: 0;
}
.flow-canvas {
  flex: 1;
  min-width: 0;
  display: flex;
  overflow: auto;
  background-image: radial-gradient(circle, var(--outline-gray-2) 1px, transparent 1px);
  background-size: 24px 24px;
}
/* auto margins center it, and keep its start in reach when it is wider than the canvas */
.flow-nodes {
  display: flex;
  align-items: center;
  margin: auto;
  padding: 2.5rem;
}
.flow-node {
  width: 15rem;
  flex-shrink: 0;
}
.flow-line {
  position: relative;
  width: 3.5rem;
  height: 2px;
  flex-shrink: 0;
  background: var(--outline-gray-3);
}
.flow-line::after {
  content: '';
  position: absolute;
  right: 0;
  top: -4px;
  border-block: 5px solid transparent;
  border-left: 6px solid var(--outline-gray-3);
}
.flow-panel {
  display: flex;
  flex-direction: column;
  width: 21.25rem;
  flex-shrink: 0;
  border-left-width: 1px;
}
.flow-panel-body {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}
/* No room for both beside each other: the settings go below, and the page scrolls */
@media (max-width: 899px) {
  .flow-builder {
    flex-direction: column;
    overflow-y: auto;
  }
  .flow-canvas {
    flex: none;
  }
  .flow-nodes {
    padding: 1.5rem;
  }
  .flow-panel {
    width: 100%;
    border-left-width: 0;
    border-top-width: 1px;
  }
  .flow-panel-body {
    flex: none;
    overflow: visible;
  }
}
</style>
