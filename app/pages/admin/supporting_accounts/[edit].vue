<template>
	<div class="add">
		<AdminHeader title="Supporting Accounts Edit" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- supportingApp_name input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="supportingApp_name">Account name: </label>
				<div class="col-sm-5">
					<BFormInput
						id="supportingApp_name"
						v-model.trim="form.supportingApp_name"
						type="text"
						class="form-control"
						autofocus
						@update:model-value="v$.supportingApp_name.$touch()"
					/>
					<span v-if="v$.supportingApp_name.required.$invalid" class="error"
						>Account Name Field is required</span
					>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="supportingApp_description">Description: </label>
				<div class="col-sm-5">
					<textarea
						id="supportingApp_description"
						v-model.trim="form.supportingApp_description"
						type="text"
						rows="3"
						class="form-control"
						@input="v$.supportingApp_description.$touch()"
					/>
					<span v-if="v$.supportingApp_description.required.$invalid" class="error"
						>Account Descrption is required</span
					>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="supportingApp_url">Website: </label>
				<div class="col-sm-6">
					<input
						id="supportingApp_url"
						v-model.trim="form.supportingApp_url"
						type="text"
						class="form-control"
						@input="v$.supportingApp_url.$touch()"
					/>
					<span v-if="v$.supportingApp_url.required.$invalid" class="error">Website Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="supportingApp_owner">Owner: </label>
				<div class="col-sm-6">
					<input
						id="supportingApp_owner"
						v-model.trim="form.supportingApp_owner"
						type="text"
						class="form-control"
						@input="v$.supportingApp_owner.$touch()"
					/>
					<span v-if="v$.supportingApp_owner.required.$invalid" class="error">Owner Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="supportingApp_username">Username: </label>
				<div class="col-sm-6">
					<input
						id="supportingApp_username"
						v-model.trim="form.supportingApp_username"
						type="text"
						class="form-control"
						@input="v$.supportingApp_username.$touch()"
					/>
					<span v-if="v$.supportingApp_username.required.$invalid" class="error">Username is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="supportingApp_password">Password: </label>
				<div class="col-sm-6">
					<input
						id="supportingApp_password"
						v-model.trim="form.supportingApp_password"
						type="text"
						class="form-control"
						@input="v$.supportingApp_password.$touch()"
					/>
					<span v-if="v$.supportingApp_password.required.$invalid" class="error">Password is required</span>
				</div>
			</div>

			<!-- submit  -->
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
import { supportingaccountsService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	supportingApp_name: '',
	supportingApp_description: '',
	supportingApp_url: '',
	supportingApp_owner: '',
	supportingApp_username: '',
	supportingApp_password: '',
})
const submitStatus = ref('Ok')
const error = ref('')

const rules = {
	supportingApp_name: { required },
	supportingApp_description: { required },
	supportingApp_url: { required },
	supportingApp_owner: { required },
	supportingApp_username: { required },
	supportingApp_password: { required },
}
const v$ = useVuelidate(rules, form)

supportingaccountsService.getOne(id.value).then((u) => {
	form.supportingApp_name = u.supportingApp_name
	form.supportingApp_description = u.supportingApp_description
	form.supportingApp_owner = u.supportingApp_owner
	form.supportingApp_url = u.supportingApp_url
	form.supportingApp_username = u.supportingApp_username
	form.supportingApp_password = u.supportingApp_password
})

function dispose(e) {
	if (e === 'submit') {
		handleSubmit()
	} else if (e === 'cancel') {
		returnToList()
	}
}

function returnToList() {
	navigateTo('/admin/supporting_accounts')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const {
		supportingApp_name,
		supportingApp_description,
		supportingApp_url,
		supportingApp_owner,
		supportingApp_username,
		supportingApp_password,
	} = form
	supportingaccountsService
		.editOne(
			id.value,
			supportingApp_name,
			supportingApp_description,
			supportingApp_url,
			supportingApp_owner,
			supportingApp_username,
			supportingApp_password
		)
		.then((supportingaccounts) => {
			if (!supportingaccounts?.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = supportingaccounts.error
			}
		})
}
</script>
