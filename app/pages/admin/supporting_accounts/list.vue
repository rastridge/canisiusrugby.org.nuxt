<template>
	<div class="Supporting Accounts">
		<AdminHeader :title="app" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<BButton size="md" variant="primary" class="mb-4" @click="returnToList">
				Return to Supporting Accounts Management
			</BButton>

			<div class="row">
				<div class="col-sm-12">
					<div v-if="data">
						<BTable hover striped dark outlined small responsive text-nowrap :fields="fields" :items="data">
							<!-- A custom formatted column -->
							<template #cell(supportingApp_url)="row">
								<a :href="row.value" target="_blank">{{ row.value }}</a>
							</template></BTable
						>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { supportingaccountsService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'supporting_accounts'
const data = ref(null)
const error = ref('')
const fields = [
	{
		key: 'title',
		label: 'Title',
		sortable: true,
		sortDirection: 'desc',
	},
	{
		key: 'supportingApp_description',
		label: 'Description',
	},
	{
		key: 'supportingApp_url',
		label: 'URL',
	},
	{
		key: 'supportingApp_owner',
		label: 'Owner',
	},
	{
		key: 'supportingApp_username',
		label: 'Username',
	},
	{
		key: 'supportingApp_password',
		label: 'Password',
	},
]

supportingaccountsService.getAllCurrent().then(
	(d) => {
		data.value = d
	},
	(err) => {
		error.value = err
	}
)

function returnToList() {
	navigateTo('/admin/supporting_accounts/')
}
</script>
