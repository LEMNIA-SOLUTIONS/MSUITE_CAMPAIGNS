// Building blocks of the step-by-step forms (BroadcastForm, RecipientListForm).
import { defineComponent, h, ref } from 'vue'

// One numbered section of the form.
export const Card = defineComponent({
  props: { step: Number, title: String, subtitle: String },
  setup(p, { slots }) {
    return () =>
      h('div', { class: 'rounded-xl border border-outline-gray-2 px-4 py-3.5' }, [
        h('div', { class: 'mb-3 flex items-start gap-3' }, [
          h(
            'span',
            {
              class:
                'flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-gray-7 text-sm font-medium text-ink-white',
            },
            String(p.step),
          ),
          h('div', [
            h('div', { class: 'text-lg font-semibold text-ink-gray-9' }, p.title),
            p.subtitle && h('div', { class: 'text-sm text-ink-gray-6' }, p.subtitle),
          ]),
        ]),
        h('div', { class: 'flex flex-col gap-4' }, slots.default?.()),
      ])
  },
})

// A collapsed group of less used fields.
export const Section = defineComponent({
  props: { title: String },
  setup(p, { slots }) {
    const open = ref(false)
    return () =>
      h('div', { class: 'rounded-lg border border-outline-gray-2' }, [
        h(
          'button',
          {
            type: 'button',
            class: 'flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-ink-gray-7',
            onClick: () => (open.value = !open.value),
          },
          [
            p.title,
            h('span', {
              class: ['lucide-chevron-down size-4 transition-transform', open.value && 'rotate-180'],
            }),
          ],
        ),
        open.value &&
          h('div', { class: 'border-t border-outline-gray-2 px-3 py-3' }, slots.default?.()),
      ])
  },
})

// A label and a number or text, for results.
export const Stat = defineComponent({
  props: { label: String, value: [String, Number], small: Boolean },
  setup(p) {
    return () =>
      h('div', { class: 'rounded-lg bg-surface-gray-2 px-3 py-2' }, [
        h('div', { class: 'text-xs text-ink-gray-6' }, p.label),
        h(
          'div',
          { class: [p.small ? 'text-base' : 'text-lg', 'font-semibold text-ink-gray-9'] },
          p.value === '' || p.value == null ? '—' : String(p.value),
        ),
      ])
  },
})


// A section with a header bar: optional step number, title, subtitle and
// something on the right (slot "aside"), then its body below a divider.
export const Panel = defineComponent({
  props: { step: Number, title: String, subtitle: String, flush: Boolean },
  setup(p, { slots }) {
    return () =>
      h('div', { class: 'rounded-xl border border-outline-gray-2' }, [
        h(
          'div',
          { class: 'flex items-center gap-3 border-b border-outline-gray-2 px-5 py-3.5' },
          [
            p.step &&
              h(
                'span',
                {
                  class:
                    'flex size-7 shrink-0 items-center justify-center rounded-full border border-outline-gray-4 text-sm font-medium text-ink-gray-8',
                },
                String(p.step),
              ),
            h('div', { class: 'min-w-0 flex-1' }, [
              h('div', { class: 'text-lg font-semibold text-ink-gray-9' }, [
                p.title,
                slots.badge?.(),
              ]),
              p.subtitle && h('div', { class: 'text-sm text-ink-gray-6' }, p.subtitle),
            ]),
            slots.aside?.(),
          ],
        ),
        h(
          'div',
          { class: p.flush ? '' : 'flex flex-col gap-4 px-5 py-4' },
          slots.default?.(),
        ),
      ])
  },
})
