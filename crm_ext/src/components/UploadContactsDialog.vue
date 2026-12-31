<template>
  <Dialog v-model:open="open" :title="__('Upload CSV')" size="2xl">
    <template #default>
      <div class="flex flex-col gap-4">
        <p class="text-base text-ink-gray-7">
          {{ __('The contacts are saved as a new recipient list, and this broadcast goes to that list.') }}
          <template v-if="people.length">{{ __('The people you added by hand are included.') }}</template>
        </p>
        <FileContacts :label="__('Add contacts')" :loading="adding" :disabled="adding" @add="add" />
      </div>
    </template>
  </Dialog>
</template>

<script setup>
// The recipients of a draft broadcast from a file.
import FileContacts from '@/components/FileContacts.vue'
import { tellAdded } from '@/utils/tellAdded'
import { Dialog, call, toast } from 'frappe-ui'
import { ref } from 'vue'

const props = defineProps({
  // people added by hand, as contacts of a recipient list
  people: { type: Array, default: () => [] },
  // (contacts) => makes the list and gives it to the broadcast
  save: { type: Function, required: true },
})

const API = 'msuite_campaigns.audience.api.v1.recipient_list'
const open = defineModel('open', { type: Boolean, default: false })
const adding = ref(false)

async function add(picked) {
  adding.value = true
  try {
    const { contacts = [], skipped = 0 } = await call(`${API}.preview_file_import`, {
      doc: JSON.stringify({ doctype: 'Recipient List', source: 'CSV Upload', contacts: [] }),
      ...picked,
    })
    if (contacts.length) {
      // someone added by hand who is in the file too is taken from the file, with its columns
      const inFile = new Set(contacts.flatMap((c) => [c.raw_email?.toLowerCase(), c.raw_phone, c.phone_e164]).filter(Boolean))
      const others = props.people.filter(
        (p) => ![p.raw_email?.toLowerCase(), p.raw_phone].filter(Boolean).every((address) => inFile.has(address)),
      )
      await props.save([...others, ...contacts])
      open.value = false
    }
    tellAdded(contacts, skipped)
  } catch (err) {
    toast.error(err.messages?.[0] || __('Could not import contacts'))
  } finally {
    adding.value = false
  }
}
</script>
