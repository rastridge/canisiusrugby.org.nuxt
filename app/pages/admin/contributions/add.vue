<template>
	<div>
		<AdminHeader title="Add Contribution" />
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
				<label class="col-sm-3 col-form-label" for="pick">Member, Last Name first</label>
				<div class="col-sm-6">
					<AutoComplete dark :items="suggestions" @set-id="setAccountId($event)" />
					<span v-if="v$.account_id.required.$invalid" class="error">Member is required</span>
				</div>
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
				<label class="col-sm-3 col-form-label" for="amount">Amount:</label>
				<div class="col-sm-2">
					<input id="amount" v-model="form.amount" type="text" name="amount" class="form-control" />
					<span v-if="v$.amount.required.$invalid" class="error">Amount is required</span>
				</div>
			</div>

			<div class="mb-3">
				<div class="col-sm-offset-3 col-sm-9">
					<div class="checkbox">
						<label
							><input id="ShowName" v-model="form.showName" type="checkbox" name="ShowName" value="1" />
							Show Name</label
						>
					</div>
				</div>
			</div>

			<div class="mb-3">
				<div class="col-sm-offset-3 col-sm-9">
					<div class="checkbox">
						<label
							><input id="ShowAmount" v-model="form.showAmount" type="checkbox" name="ShowAmount" />
							Show Amount</label
						>
					</div>
				</div>
			</div>
			<div v-if="previous">
				<h3>Previous Donations</h3>
				<div class="mb-3">
					<div class="col-sm-4">
						<div class="table-responsive">
							<table class="table table-sm text-nowrap lightondark">
								<tbody>
									<tr v-for="(item, index) in previous" :key="index">
										<td>{{ item.name }}</td>
										<td>{{ item.contribution_amount }}</td>
										<td>
											{{ $moment(item.dt).format('MMM DD YYYY') }}
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="comment">Comment:</label>
				<div class="col-sm-9">
					<textarea id="comment" v-model="form.comment" name="comment" rows="10" cols="100" class="form-control">
					</textarea>
					<span v-if="v$.comment.required.$invalid" class="error"> Comment is required</span>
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
import { contributionService, accountService } from '~/services'

definePageMeta({ layout: 'admin' })

const form = reactive({
	account_id: '',
	contribution_date: moment().format('YYYY-MM-DD'),
	amount: '',
	showName: true,
	showAmount: true,
	comment: '',
})
const suggestions = ref([])
const previous = ref(null)
const error = ref('')
const submitStatus = ref('Ok')

const rules = {
	account_id: { required },
	contribution_date: { required },
	amount: { required },
	comment: { required },
}
const v$ = useVuelidate(rules, form)

accountService.getAll().then(
	(data) => {
		suggestions.value = data
	},
	(err) => {
		error.value = err
	}
)

function getPrevious(id) {
	contributionService.getPrevious(id).then(
		(data) => {
			previous.value = data
		},
		(err) => {
			error.value = err
		}
	)
}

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

function setAccountId(value) {
	form.account_id = value
	v$.value.account_id.$touch()
	getPrevious(value)
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { account_id, contribution_date, amount, showName, showAmount, comment } = form
	contributionService
		.addOne(account_id, contribution_date, amount, showName, showAmount, comment)
		.then((news) => {
			if (!news?.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = news.error
			}
		})
}
</script>
