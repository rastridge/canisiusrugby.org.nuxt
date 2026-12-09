<template>
	<div>
		<AdminHeader title="Edit Contribution" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>
		<p v-if="submitStatus === 'PENDING'">Submitted...</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label">
					<div class="frame">
						<span class="subheader">{{ contribution_name }}</span>
					</div></label
				>
			</div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="contribution_date">Contribution Date:</label>
				<div class="col-sm-4">
					<DateInput
						id="contribution_date"
						v-model="form.contribution_date"
						@update:model-value="v$.contribution_date.$touch()"
					/>
					<span v-if="v$.contribution_date.required.$invalid" class="error">Date is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="contribution_amount">Amount:</label>
				<div class="col-sm-2">
					<input
						id="contribution_amount"
						v-model="form.contribution_amount"
						type="text"
						name="contribution_amount"
						class="form-control"
					/>
					<span v-if="v$.contribution_amount.required.$invalid" class="error">Amount is required</span>
				</div>
			</div>

			<div class="mb-3">
				<div class="col-sm-offset-3 col-sm-9">
					<div class="checkbox">
						<label
							><input
								id="contribution_name"
								v-model="form.contribution_showName"
								type="checkbox"
								name="contribution_name"
								value="1"
							/>
							Show Name</label
						>
					</div>
				</div>
			</div>

			<div class="mb-3">
				<div class="col-sm-offset-3 col-sm-9">
					<div class="checkbox">
						<label
							><input
								id="contribution_showAmount"
								v-model="form.contribution_showAmount"
								type="checkbox"
								name="contribution_showAmount"
							/>
							Show Amount</label
						>
					</div>
				</div>
			</div>

			<div id="info"></div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="contribution_comment">Comment:</label>
				<div class="col-sm-9">
					<textarea
						id="contribution_comment"
						v-model="form.contribution_comment"
						name="contribution_comment"
						rows="10"
						cols="100"
						class="form-control"
					>
					</textarea>
					<span v-if="v$.contribution_comment.required.$invalid" class="error"> Comment is required</span>
				</div>
			</div>

			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>
		</form>
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>
		<p v-if="submitStatus === 'PENDING'">Submitted...</p>
	</div>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import moment from 'moment'
import { contributionService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const contribution_name = ref('')
const form = reactive({
	contribution_date: moment().format('YYYY-MM-DD'),
	contribution_amount: '',
	contribution_showName: true,
	contribution_showAmount: true,
	contribution_comment: '',
})
const error = ref('')
const submitStatus = ref('Ok')

const rules = {
	contribution_date: { required },
	contribution_amount: { required },
	contribution_comment: { required },
}
const v$ = useVuelidate(rules, form)

// get contribution info
contributionService.getOne(id.value).then((c) => {
	contribution_name.value = c.contribution_name
	form.contribution_date = c.contribution_date
	form.contribution_amount = c.contribution_amount
	form.contribution_showName = c.contribution_showName
	form.contribution_showAmount = c.contribution_showAmount
	form.contribution_comment = c.contribution_comment
})

function dispose(e) {
	if (e === 'submit') {
		handleSubmit()
	} else if (e === 'cancel') {
		returnToList()
	}
}

function returnToList() {
	navigateTo('/admin/contributions')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const {
		contribution_date,
		contribution_amount,
		contribution_showName,
		contribution_showAmount,
		contribution_comment,
	} = form
	console.log('id=', id.value)
	contributionService
		.editOne(
			contribution_date,
			contribution_amount,
			contribution_showName,
			contribution_showAmount,
			contribution_comment,
			id.value
		)
		.then((contribution) => {
			if (!contribution?.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = contribution.error
			}
		})
}
</script>
