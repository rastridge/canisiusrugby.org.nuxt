<template>
	<div class="start">
		<table>
			<tbody>
			<tr>
				<td>
					<div>
						To vote, please enter your Buffalo Rugby Membership email address below. You will receive an
						email shortly with further instructions
					</div>
				</td>
			</tr>
			<tr>
				<td>
					<div>
						If you do not receive the email within 10 minutes email
						<a href="mailto:secretary@buffalorugby.org">secretary@buffalorugby.org</a>
						for help
					</div>
				</td>
			</tr>
			</tbody>
		</table>

		<br />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>

		<form class="form">
			<div class="mb-3">
				<label class="col-sm-6 col-md-8 col-form-label" for="email">Email: </label>
				<div class="col-sm-6 col-md-8">
					<input
						id="email"
						v-model.trim="form.email"
						type="text"
						class="form-control"
						@input="v$.email.$touch()"
					/>
					<span v-if="v$.email.email.$invalid" class="error">Invalid email</span><br />
					<span v-if="v$.email.required.$invalid" class="error">Email Field is required</span>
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
import { required, email } from '@vuelidate/validators'
import { votesService } from '~/services'

// public ballot page: 'default' layout

const form = reactive({
	email: '',
})
const submitStatus = ref('Ok')
const error = ref('')

const rules = {
	email: { required, email },
}
const v$ = useVuelidate(rules, form)

function dispose(e) {
	if (e === 'submit') handleSubmit()
	// the Nuxt 2 page called a non-existent this.returnToList() on cancel; cancel does nothing
}

function confirmation() {
	navigateTo('/admin/votes/confirm')
}

async function handleSubmit() {
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	votesService.sendBallot(form.email).then((user) => {
		if (!user?.error) {
			confirmation()
		} else {
			submitStatus.value = 'ERROR'
			error.value = user.error
		}
	})
}
</script>
