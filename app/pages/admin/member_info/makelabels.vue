<template>
	<div style="min-height: 600px">
		<AdminHeader :title="app" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<em v-if="!memberTypes">Loading ...</em>
		<div v-else>
			<div class="col-sm-4">
				<BFormSelect
					v-model="member_type_id"
					:options="memberTypes"
					class="mb-3"
					value-field="member_type_id"
					text-field="member_type"
					disabled-field="notEnabled"
				/>
			</div>
			<br />
			<br />
			<div class="info-frame" style="width: 240px">
				Select member type of labels. Members must be marked Mail Recipient YES for a label to be created.
			</div>
			<br />
			<br />
			<button type="button" class="btn btn-primary btn-xs" @click="makeLabels2($event, '5160', member_type_id)">
				Make 5160 labels
			</button>
			<br />
			<br />
			<br />
			<br />
			<button type="button" class="btn btn-primary btn-xs" @click="makeLabels2($event, '5164', member_type_id)">
				Make 5164 labels
			</button>
		</div>
	</div>
</template>

<script setup>
import { memberinfoService, accountService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'member_info'
const error = ref('')
const member_type_id = ref(3)
const memberTypes = ref(null)

accountService.getMemberTypes().then((membertypes) => {
	memberTypes.value = membertypes
})

function makeLabels2(e, labelType, typeId) {
	memberinfoService.makeLabels2(labelType, typeId).then(
		(data) => {
			window.open(`${data}`, '_blank')
		},
		(err) => {
			error.value = err
		}
	)
}
</script>
