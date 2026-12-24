<template>
  <LayoutHeader>
    <template #left-header>
      <div class="flex items-center gap-2">
        <Breadcrumbs :items="breadcrumbs" />
        <Badge v-if="dirty" variant="subtle" theme="orange" :label="__('Not saved')" />
      </div>
    </template>
    <template v-if="record?.can_edit || record?.can_delete || record?.can_resubscribe" #right-header>
      <Button
        v-if="record.can_resubscribe && record.global_unsubscribe"
        :label="__('Re-subscribe')"
        :disabled="saving"
        @click="confirmResubscribe"
      />
      <Button
        v-if="record.can_delete"
        theme="red"
        :label="__('Delete')"
        :disabled="saving"
        @click="confirmDelete"
      />
      <Button
        v-if="record.can_edit"
        variant="solid"
        :label="__('Save')"
        :loading="saving"
        :disabled="!dirty || saving"
        @click="save"
      />
    </template>
  </LayoutHeader>

  <div class="min-h-0 flex-1 overflow-y-auto p-5">
    <div v-if="loading" class="flex justify-center py-16 text-ink-gray-5">
      <LoadingIndicator class="size-5" />
    </div>
    <ErrorMessage v-else-if="error && !record" :message="error" />
    <div v-else-if="record" class="flex max-w-2xl flex-col gap-4">
      <!-- the record's own fields: editable for those allowed to -->
      <div class="rounded-xl border border-outline-gray-2">
        <div class="border-b border-outline-gray-2 px-5 py-3.5">
          <span class="text-base font-semibold text-ink-gray-9">{{ record.email }}</span>
        </div>
        <div v-if="record.can_edit" class="flex flex-col gap-4 px-5 py-4">
          <FormControl v-model="form.email" :label="__('Email')" type="email" required />
          <Link
            v-model="form.reference_doctype"
            doctype="DocType"
            :label="__('Reference Document Type')"
            :placeholder="__('e.g. Broadcast')"
            @update:model-value="form.reference_name = ''"
          />
          <Link
            v-if="form.reference_doctype"
            :key="form.reference_doctype"
            v-model="form.reference_name"
            :doctype="form.reference_doctype"
            :label="__('Reference Name')"
          />
          <FormControl
            v-model="form.global_unsubscribe"
            type="checkbox"
            :label="__('Global Unsubscribe')"
          />
          <p class="-mt-2 text-sm text-ink-gray-5">
            {{
              __('Ticked: no broadcast emails go to this address. Unticked: only the reference document is covered, and broadcast emails reach the address again.')
            }}
          </p>
          <ErrorMessage v-if="error" :message="error" />
        </div>
        <dl v-else class="px-5 py-2">
          <div
            v-for="item in readOnlyItems"
            :key="item.label"
            class="flex items-baseline justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
          >
            <dt class="shrink-0 text-ink-gray-6">{{ item.label }}</dt>
            <dd class="min-w-0 truncate text-right text-ink-gray-9">
              <a
                v-if="item.broadcast"
                :href="broadcastHref(item.broadcast)"
                class="text-ink-blue-link hover:underline"
                @click="(event) => openBroadcast(event, item.broadcast)"
              >
                {{ item.value }}
              </a>
              <!-- read-only, like the rest of the record -->
              <label v-else-if="'checkbox' in item" class="inline-flex items-center gap-2">
                <span class="text-ink-gray-6">{{ item.value }}</span>
                <input type="checkbox" class="size-4 rounded" :checked="item.checkbox" disabled />
              </label>
              <template v-else>{{ item.value }}</template>
            </dd>
          </div>
        </dl>
      </div>

      <!-- set when the person unsubscribed; never edited -->
      <!-- the leads and deals with this address -->
      <div class="rounded-xl border border-outline-gray-2">
        <div class="border-b border-outline-gray-2 px-5 py-3.5">
          <span class="text-base font-semibold text-ink-gray-9">{{ __('Linked records') }}</span>
        </div>
        <p v-if="!record.linked_records?.length" class="px-5 py-3 text-base text-ink-gray-5">
          {{ __('No lead or deal has this email address.') }}
        </p>
        <dl v-else class="px-5 py-2">
          <div
            v-for="linked in record.linked_records"
            :key="`${linked.doctype}:${linked.name}`"
            class="flex items-baseline justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
          >
            <dt class="shrink-0 text-ink-gray-6">{{ __(linked.doctype === 'CRM Lead' ? 'Lead' : 'Deal') }}</dt>
            <dd class="min-w-0 truncate text-right">
              <router-link :to="recordRoute(linked)" class="text-ink-blue-link hover:underline">
                {{ linked.title }}
              </router-link>
            </dd>
          </div>
        </dl>
      </div>

      <div class="rounded-xl border border-outline-gray-2">
        <div class="border-b border-outline-gray-2 px-5 py-3.5">
          <span class="text-base font-semibold text-ink-gray-9">{{ __('MSuite') }}</span>
        </div>
        <dl class="px-5 py-2">
          <div
            v-for="item in msuiteItems"
            :key="item.label"
            class="flex items-baseline justify-between gap-4 border-b border-outline-gray-1 py-2.5 text-base last:border-b-0"
          >
            <dt class="shrink-0 text-ink-gray-6">{{ item.label }}</dt>
            <dd class="min-w-0 truncate text-right text-ink-gray-9">
              <a
                v-if="item.broadcast"
                :href="broadcastHref(item.broadcast)"
                class="text-ink-blue-link hover:underline"
                @click="(event) => openBroadcast(event, item.broadcast)"
              >
                {{ item.value }}
              </a>
              <template v-else>{{ item.value }}</template>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</template>

<script setup>
// One unsubscribe record: the address, what it covers, when it opted out and
// where from. Users allowed to change Email Unsubscribe records edit the
// record's own fields here; everyone else sees them read-only.
import LayoutHeader from '@/components/LayoutHeader.vue'
import Link from '@/components/Controls/Link.vue'
import { globalStore } from '@/stores/global'
import { Badge, Breadcrumbs, LoadingIndicator, call, dayjs, toast } from 'frappe-ui'
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({ docname: { type: String, required: true } })

const API = 'msuite_campaigns.broadcast.api.v1.unsubscribes.get_unsubscribe'
const SAVE_API = 'msuite_campaigns.broadcast.api.v1.unsubscribes.save_unsubscribe'
const EDITABLE = ['email', 'reference_doctype', 'reference_name', 'global_unsubscribe']

const router = useRouter()
const { $dialog } = globalStore()
const record = ref(null)
const form = reactive({})
const loading = ref(true)
const saving = ref(false)
const error = ref('')

const breadcrumbs = computed(() => [
  { label: __('Unsubscribes'), route: { name: 'Unsubscribes' } },
  { label: record.value?.email || props.docname, route: { name: 'Unsubscribe', params: { docname: props.docname } } },
])

// what the form holds, as the record stores it
function formValues() {
  return {
    email: (form.email || '').trim(),
    reference_doctype: form.reference_doctype || '',
    reference_name: form.reference_name || '',
    global_unsubscribe: form.global_unsubscribe ? 1 : 0,
  }
}

const dirty = computed(() => {
  if (!record.value?.can_edit) return false
  const now = formValues()
  return EDITABLE.some((key) => String(now[key]) !== String(record.value[key] ?? (key === 'global_unsubscribe' ? 0 : '')))
})

const readOnlyItems = computed(() => {
  const r = record.value
  if (!r) return []
  return [
    { label: __('Email'), value: r.email },
    {
      label: __('Global Unsubscribe'),
      checkbox: Boolean(r.global_unsubscribe),
      value: r.global_unsubscribe ? __('All broadcast emails') : __('Only this document'),
    },
    { label: __('Reference Document Type'), value: r.reference_doctype || '—' },
    {
      label: __('Reference Name'),
      value: r.reference_name || '—',
      broadcast: r.reference_doctype === 'Broadcast' ? r.reference_name : null,
    },
  ]
})

const msuiteItems = computed(() => {
  const r = record.value
  if (!r) return []
  const broadcastLabel = r.broadcast_title ? `${r.broadcast_title} (${r.source_broadcast})` : r.source_broadcast
  const list = [
    { label: __('Unsubscribed At'), value: r.unsubscribed_at ? dayjs(r.unsubscribed_at).format('D MMM YYYY, h:mm a') : '—' },
    { label: __('Source Broadcast'), value: broadcastLabel || '—', broadcast: r.source_broadcast },
  ]
  if (r.source_campaign) list.push({ label: __('Source Campaign'), value: r.source_campaign })
  return list
})

async function load() {
  try {
    record.value = await call(API, { name: props.docname })
    Object.assign(form, {
      email: record.value.email || '',
      reference_doctype: record.value.reference_doctype || '',
      reference_name: record.value.reference_name || '',
      global_unsubscribe: Boolean(record.value.global_unsubscribe),
    })
  } catch (err) {
    error.value = err.messages?.[0] || __('Could not load this record')
  } finally {
    loading.value = false
  }
}
load()

function save() {
  error.value = ''
  const values = formValues()
  if (!values.email) {
    error.value = __('Email is required.')
    return
  }
  if (record.value.global_unsubscribe && !values.global_unsubscribe) {
    $dialog({
      title: __('Resubscribe {0}?', [values.email]),
      message: __(
        'Broadcast emails will reach this address again. The unsubscribe stays only for {0} {1}, and the email opt-out on their CRM Contact is cleared.',
        [values.reference_doctype || '—', values.reference_name || '—'],
      ),
      size: 'sm',
      actions: [
        { label: __('Keep unsubscribed'), onClick: ({ close }) => close() },
        {
          label: __('Resubscribe'),
          variant: 'solid',
          onClick: ({ close }) => {
            close()
            send(values)
          },
        },
      ],
    })
    return
  }
  send(values)
}

async function send(values) {
  saving.value = true
  try {
    const res = await call(SAVE_API, { name: props.docname, values })
    toast.success(__('Saved'))
    // unticking replaces the record with a new one
    if (res?.name && res.name !== props.docname) {
      router.replace({ name: 'Unsubscribe', params: { docname: res.name } })
      return
    }
    await load()
  } catch (err) {
    error.value = err.messages?.[0] || __('Could not save')
  } finally {
    saving.value = false
  }
}

// Frappe allows no other way back from a global unsubscribe
function recordRoute(linked) {
  return linked.doctype === 'CRM Lead'
    ? { name: 'Lead', params: { leadId: linked.name } }
    : { name: 'Deal', params: { dealId: linked.name } }
}

function confirmResubscribe() {
  $dialog({
    title: __('Re-subscribe {0}?', [record.value.email]),
    message: __('Broadcast emails will reach this address again, and its leads and contacts are no longer marked unsubscribed.'),
    size: 'sm',
    actions: [
      { label: __('Cancel'), onClick: ({ close }) => close() },
      {
        label: __('Re-subscribe'),
        variant: 'solid',
        onClick: async ({ close }) => {
          close()
          saving.value = true
          try {
            await call('msuite_campaigns.broadcast.api.v1.unsubscribes.resubscribe', { name: props.docname })
            toast.success(__('{0} is subscribed again', [record.value.email]))
            router.push({ name: 'Unsubscribes' })
          } catch (err) {
            error.value = err.messages?.[0] || __('Could not re-subscribe')
          } finally {
            saving.value = false
          }
        },
      },
    ],
  })
}

function confirmDelete() {
  $dialog({
    title: __('Delete this unsubscribe?'),
    message: __(
      'Broadcast emails will reach {0} again: their email opt-outs on CRM Contacts and recipient lists are cleared too. This cannot be undone.',
      [record.value.email],
    ),
    size: 'sm',
    actions: [
      { label: __('Keep it'), onClick: ({ close }) => close() },
      {
        label: __('Delete'),
        variant: 'solid',
        theme: 'red',
        onClick: async ({ close }) => {
          close()
          try {
            const res = await call('msuite_campaigns.broadcast.api.v1.unsubscribes.delete_unsubscribes', {
              names: JSON.stringify([props.docname]),
            })
            if (res?.failed?.length) {
              error.value = res.failed[0].reason || __('Could not delete')
              return
            }
            toast.success(__('Deleted'))
            router.push({ name: 'Unsubscribes' })
          } catch (err) {
            error.value = err.messages?.[0] || __('Could not delete')
          }
        },
      },
    ],
  })
}

function broadcastRoute(name) {
  return { name: 'Broadcast', params: { docname: name } }
}

function broadcastHref(name) {
  return router.resolve(broadcastRoute(name)).href
}

function openBroadcast(event, name) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  router.push(broadcastRoute(name))
}
</script>
