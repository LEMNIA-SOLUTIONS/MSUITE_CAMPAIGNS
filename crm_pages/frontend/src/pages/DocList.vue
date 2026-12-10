<template>
  <LayoutHeader>
    <template #left-header>
      <ViewBreadcrumbs v-model="viewControls" :routeName="routeName" />
    </template>
    <template #right-header>
      <CustomActions
        v-if="docListView?.customListActions"
        :actions="docListView.customListActions"
      />
      <Button
        variant="solid"
        :label="__('Create')"
        iconLeft="lucide-plus"
        @click="createDoc"
      />
    </template>
  </LayoutHeader>
  <ViewControls
    :key="doctype"
    ref="viewControls"
    v-model="docs"
    v-model:loadMore="loadMore"
    v-model:resizeColumn="triggerResize"
    v-model:updatedPageCount="updatedPageCount"
    :doctype="doctype"
  />
  <DocListView
    v-if="docs.data && rows.length"
    ref="docListView"
    v-model="docs.data.page_length_count"
    v-model:list="docs"
    :doctype="doctype"
    :rows="rows"
    :columns="columns"
    :options="{
      showTooltip: false,
      resizeColumn: true,
      rowCount: docs.data.row_count,
      totalCount: docs.data.total_count,
    }"
    @openDoc="editDoc"
    @loadMore="() => loadMore++"
    @columnWidthUpdated="() => triggerResize++"
    @updatePageCount="(count) => (updatedPageCount = count)"
    @applyFilter="(data) => viewControls?.applyFilter(data)"
    @applyLikeFilter="() => viewControls?.applyLikeFilter()"
    @likeDoc="(data) => viewControls?.likeDoc(data)"
    @selectionsChanged="
      (selections) => viewControls?.updateSelections(selections)
    "
  />
  <EmptyState
    v-else-if="docs.data && !rows.length"
    :name="routeName"
    :icon="icon"
    :filtered="!!Object.keys(docs.params?.filters || {}).length"
    @create="createDoc"
  />
</template>

<script setup lang="ts">
// A list page for a doctype from another app (Recipient List, Broadcast).
// The list, filters and views are CRM's own, and Create or a row opens the
// document on its own page in CRM (DocPage.vue).
import ViewBreadcrumbs from '@/components/ViewBreadcrumbs.vue'
import CustomActions from '@/components/CustomActions.vue'
import LayoutHeader from '@/components/LayoutHeader.vue'
import ViewControls from '@/components/ViewControls.vue'
import DocListView from '@/components/ListViews/DocListView.vue'
import EmptyState from '@/components/ListViews/EmptyState.vue'
import {
  getDocRow,
  type DocList,
  type ListColumn,
} from '@/utils/docList'
import { computed, ref, type Component } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps<{
  doctype: string
  routeName: string
  pageRoute: string
  icon?: Component | string
}>()

const docListView = ref<InstanceType<typeof DocListView> | null>(null)

// docs data is loaded in the ViewControls component
const docs = ref<DocList>({})
const loadMore = ref(1)
const triggerResize = ref(1)
const updatedPageCount = ref(20)
const viewControls = ref<InstanceType<typeof ViewControls> | null>(null)

const rows = computed(() => {
  const list = docs.value?.data
  if (!list?.data || !['list', 'group_by'].includes(list.view_type)) return []
  return list.data.map((doc) => {
    let _rows: Record<string, unknown> = {}
    list.rows.forEach((row) => {
      _rows[row] = getDocRow(row, doc)
    })
    return _rows
  })
})

const columns = computed(() => {
  const _columns: ListColumn[] = docs.value?.data?.columns || []
  // Set align right for last column
  return _columns.map((col, index) =>
    index === _columns.length - 1 ? { ...col, align: 'right' } : col,
  )
})

const router = useRouter()

function createDoc() {
  router.push({ name: props.pageRoute, params: { docname: 'new' } })
}

function editDoc(name: string) {
  router.push({ name: props.pageRoute, params: { docname: name } })
}
</script>
