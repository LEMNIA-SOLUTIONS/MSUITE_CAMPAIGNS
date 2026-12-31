<template>
  <div class="flex flex-col gap-3">
    <div
      v-if="!disabled"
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
        :error="errors.email || undefined"
        @update:modelValue="errors.email = ''"
        @keydown.enter.prevent="addPerson"
      />
      <FormControl
        v-model="newPerson.phone"
        type="tel"
        :placeholder="__('Phone number')"
        :aria-label="__('Phone number')"
        :error="errors.phone || undefined"
        @update:modelValue="errors.phone = ''"
        @keydown.enter.prevent="addPerson"
      />
      <Button :label="__('Add')" :loading="adding" @click="addPerson" />
    </div>
    <div v-if="rows.length" class="divide-y divide-outline-gray-1 rounded-lg border border-outline-gray-2">
      <div
        v-for="person in people"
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
          v-if="!disabled"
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
</template>

<script setup>
// The people added by hand to a broadcast: a row for each address, as each gets its own message.
import LucideX from '~icons/lucide/x'
import { FormControl } from 'frappe-ui'
import { computed, reactive, ref } from 'vue'
import { checkPhone } from '@/utils/phoneCheck'

const rows = defineModel('rows', { type: Array, required: true })
const props = defineProps({
  // the broadcast's channels, to tell which addresses get no message
  channels: { type: Array, default: () => [] },
  disabled: { type: Boolean, default: false },
})

const newPerson = reactive({ name: '', email: '', phone: '' })
const errors = reactive({ email: '', phone: '' })
const adding = ref(false)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const isEmailAddress = (address) => address.includes('@')

function isAdded(address) {
  return rows.value.some((p) => p.address.toLowerCase() === address.toLowerCase())
}

// The rows as people, for the list: an email address and a phone number of one person share a line.
// They belong together when they were added together (`person`). Rows without that number, such as
// those of an older draft or a copied broadcast, are joined when only these two have the name.
const people = computed(() => {
  const all = rows.value
  const partner = (row) => {
    const others = all.filter((other) => other !== row && (row.person ? other.person === row.person : !other.person && row.recipient_name && other.recipient_name === row.recipient_name))
    return others.length === 1 && isEmailAddress(others[0].address) !== isEmailAddress(row.address) ? others[0] : null
  }
  const people = []
  const seen = new Set()
  for (const row of all) {
    if (seen.has(row)) continue
    const pair = [row, partner(row)].filter(Boolean).sort((a, b) => isEmailAddress(b.address) - isEmailAddress(a.address))
    pair.forEach((r) => seen.add(r))
    people.push({ name: row.recipient_name || '', addresses: pair.map((r) => r.address), rows: pair })
  }
  return people
})

function removePerson(person) {
  rows.value = rows.value.filter((row) => !person.rows.includes(row))
}

// Each address is a row of its own, because each gets its own message.
async function addPerson() {
  if (adding.value) return
  const email = newPerson.email.trim()
  const phone = newPerson.phone.trim()
  errors.email = ''
  errors.phone = ''
  if (!email && !phone) {
    errors.email = __('Enter an email address or a phone number')
    return
  }
  if (email && !EMAIL_PATTERN.test(email)) errors.email = __('Enter a valid email address')
  else if (email && isAdded(email)) errors.email = __('{0} is already added.', [email])
  if (phone) {
    adding.value = true
    errors.phone = (await checkPhone(phone)).error
    adding.value = false
  }
  if (phone && !errors.phone && isAdded(phone)) errors.phone = __('{0} is already added.', [phone])
  if (errors.email || errors.phone) return
  const person = Math.max(0, ...rows.value.map((row) => row.person || 0)) + 1
  const added = [email, phone].filter(Boolean).map((address) => ({ recipient_name: newPerson.name.trim(), address, person }))
  rows.value = [...rows.value, ...added]
  Object.assign(newPerson, { name: '', email: '', phone: '' })
}

// Added addresses that no picked channel sends to
const unusedAddresses = computed(() => {
  const { channels } = props
  if (props.disabled || !channels.length) return ''
  const hasEmail = rows.value.some((p) => isEmailAddress(p.address))
  const hasPhone = rows.value.some((p) => !isEmailAddress(p.address))
  if (hasPhone && channels.every((c) => c === 'Email'))
    return __('Phone numbers get no message: only Email is picked under Channels.')
  if (hasEmail && !channels.includes('Email'))
    return __('Email addresses get no message: Email is not picked under Channels.')
  return ''
})
</script>
