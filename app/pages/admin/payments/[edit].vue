<!-- eslint-disable vue/no-v-html -->
<template>
	<div class="edit">
		<AdminHeader title="Payments Edit" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- Page payment_title input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="payment_title">Payment Title: </label>
				<div class="col-sm-4">
					<input
						id="payment_title"
						v-model.trim="form.payment_title"
						type="text"
						class="form-control"
						@input="v$.payment_title.$touch()"
					/>
					<span v-if="v$.payment_title.required.$invalid" class="error">Payment Title Field is required</span>
				</div>
			</div>

			<!-- Page payment Desc input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="payment_description">Payment Description: </label>
				<div class="col-sm-6">
					<input
						id="payment_description"
						v-model.trim="form.payment_description"
						type="text"
						class="form-control"
						@input="v$.payment_description.$touch()"
					/>
					<span v-if="v$.payment_description.required.$invalid" class="error"
						>Payment Description Field is required</span
					>
				</div>
			</div>

			<!-- Page paypal button input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="payment_paypal_button">Paypal Code: </label>
				<div class="col-sm-12">
					<textarea
						id="payment_paypal_button"
						v-model.trim="form.payment_paypal_button"
						type="text"
						rows="16"
						class="form-control"
						@input="v$.payment_paypal_button.$touch()"
					/>
					<span v-if="v$.payment_paypal_button.required.$invalid" class="error"
						>Payment Description Field is required</span
					>
				</div>
			</div>

			<p>What it will look like</p>
			<div class="frame" style="color: black; width: 66%" v-html="form.payment_paypal_button"></div>
			<br />
			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="release_dt">Release Date:</label>
				<div class="col-sm-4">
					<DateInput id="release_dt" v-model="form.release_dt" @update:model-value="v$.release_dt.$touch()" />
					<span v-if="v$.release_dt.required.$invalid" class="error">Date is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="expire_dt">Expire Date:</label>
				<div class="col-sm-4">
					<DateInput id="expire_dt" v-model="form.expire_dt" @update:model-value="v$.expire_dt.$touch()" />
					<span v-if="v$.expire_dt.required.$invalid" class="error">Date is required</span>
				</div>
			</div>
			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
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
import { paymentsService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	payment_title: '',
	payment_description: '',
	payment_paypal_button: '',
	release_dt: '',
	expire_dt: '',
})
const error = ref('')
const submitStatus = ref('Ok')

const rules = {
	payment_title: { required },
	payment_description: { required },
	release_dt: { required },
	expire_dt: { required },
	payment_paypal_button: { required },
}
const v$ = useVuelidate(rules, form)

paymentsService.getOne(id.value).then((u) => {
	form.payment_title = u.payment_title
	form.payment_description = u.payment_description
	form.payment_paypal_button = u.payment_paypal_button
	form.release_dt = u.release_dt
	form.expire_dt = u.expire_dt
})

function dispose(e) {
	if (e === 'submit') {
		handleSubmit()
	} else if (e === 'cancel') {
		returnToList()
	}
}

function returnToList() {
	navigateTo('/admin/payments')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { payment_title, payment_description, payment_paypal_button, release_dt, expire_dt } = form
	paymentsService
		.editOne(id.value, payment_title, payment_description, payment_paypal_button, release_dt, expire_dt)
		.then((content) => {
			if (!content?.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = content.error
			}
		})
}
</script>
