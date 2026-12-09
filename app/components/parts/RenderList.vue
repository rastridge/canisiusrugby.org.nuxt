<template>
	<div id="render">
		<div v-if="viewable" class="renderlist">
			<BButton v-if="addable" size="md" variant="primary" class="mt-1" @click="emit('addItem')">
				Add New
			</BButton>

			<div v-if="items.length > 0">
				<div class="row">
					<div class="col-sm-12 col-md-8 text-center">
						<div style="padding: 1rem">
							<JwPagination :items="items" :page-size="15" @change-page="onChangePage" />
						</div>
					</div>
					<div class="col-sm-12 col-md-4">
						<div style="padding: 1rem">
							<h1 class="sub-header">{{ items.length }} Records</h1>
						</div>
					</div>
				</div>

				<div class="table-responsive table-box">
					<table class="table table-sm text-nowrap lightondark">
						<thead>
							<tr>
								<th v-if="statusable">Status</th>
								<th>Name</th>
								<th>Modified</th>
								<th v-if="editable || deleteable" colspan="2">Actions</th>
							</tr>
						</thead>
						<tbody id="tbl">
							<tr v-for="item in pageOfData" :key="item.id">
								<td v-if="statusable" class="h6">
									<a href="#" @click.prevent="changeStatus(item)">
										<i
											class="bi"
											:class="item.status ? 'bi-shift text-primary' : 'bi-arrow-down'"
										></i>
									</a>
								</td>
								<td>{{ item.title }}</td>
								<td>{{ $moment(item.dt).format('MMM D YYYY h:mm a') }}</td>
								<td v-if="editable">
									<NuxtLink :to="'/admin/' + app + '/' + item.id">
										<i class="bi bi-pencil-square"></i>
									</NuxtLink>
								</td>
								<td v-if="deleteable">
									<a href="#" @click.prevent="deleteItem(item.id)">
										<i class="bi bi-trash"></i>
									</a>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>
			<div v-if="items.length < 1">No Records</div>
		</div>
	</div>
</template>

<script setup>
const props = defineProps({
	data: { type: Array, required: true },
	app: { type: String, default: '', required: true },
	statusable: { type: Boolean, default: false },
	editable: { type: Boolean, default: false },
	deleteable: { type: Boolean, default: false },
	viewable: { type: Boolean, default: false },
	addable: { type: Boolean, default: false },
})
const emit = defineEmits(['addItem', 'changeStatus', 'deleteItem'])

// local copy so deletes can be reflected without mutating the prop
const items = ref([...props.data])
watch(
	() => props.data,
	(d) => {
		items.value = [...d]
	}
)

const pageOfData = ref([])
function onChangePage(pageOfItems) {
	pageOfData.value = pageOfItems
}

function changeStatus(item) {
	const status = item.status
	item.status = !item.status
	// change DB
	emit('changeStatus', { id: item.id, status })
}

function deleteItem(id) {
	if (confirm('Are you sure you want to permanently delete this item?')) {
		items.value = items.value.filter((u) => u.id !== id)
		// change DB
		emit('deleteItem', id)
	}
}
</script>

<style lang="scss" scoped>
@import '~/assets/scss/admin.scss';
</style>
