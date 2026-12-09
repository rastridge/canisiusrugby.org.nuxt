<template>
	<div class="row">
		<div class="col-sm-6 col-sm-offset-3">
			<h3 class="sub-headline">Admin User Request Password Reset</h3>
			<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
				Please fill the form correctly.
			</p>
			<form class="form-horizontal">
				<div class="mb-3">
					<label for="username">Username</label>
					<input
						v-model="form.username"
						type="text"
						name="username"
						class="form-control"
						@input="v$.username.$touch()"
					/>
					<span v-if="v$.username.required.$invalid" class="error">Username is required</span>
				</div>
				<h3 class="info-frame">
					In a few moments instructions to reset your password will be sent to you at the email address
					associated with this username
				</h3>
				<div class="mb-3">
					<div class="col-sm-offset-2 col-sm-4">
						<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
					</div>
				</div>
			</form>
		</div>
	</div>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import { userService } from '~/services'

const form = reactive({
	username: '',
})
const error = ref('')
const submitStatus = ref('OK')

const rules = {
	username: { required },
}
const v$ = useVuelidate(rules, form)

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function returnToList() {
	navigateTo('/admin/loginpage')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	userService.resetRequest(form.username).then((username) => {
		if (!username?.error) {
			returnToList()
		} else {
			submitStatus.value = 'ERROR'
			error.value = username.error
		}
	})
}
</script>
