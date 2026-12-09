<template>
	<div class="add">
		<CommonHeader :title="'Creating new password for ' + user" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>
		<form class="form">
			<!-- Password input-->
			<div class="mb-3">
				<label class="col-sm-6 col-md-8 col-form-label" for="pass">NEW Password: </label>
				<div class="col-sm-6 col-md-8">
					<input
						id="pass"
						v-model.trim="form.pass"
						type="password"
						class="form-control"
						@input="v$.pass.$touch()"
					/>
					<span v-if="v$.pass.required.$invalid" class="error">Field is required</span><br />
					<span v-if="v$.pass.minLength.$invalid" class="error"
						>Password must have at least {{ v$.pass.minLength.$params.min }} letters.</span
					>
				</div>
			</div>

			<!-- SameAs Password input-->
			<div class="mb-3">
				<label class="col-sm-6 col-md-8 col-form-label" for="repeatPass">Repeat Password: </label>
				<div class="col-sm-6 col-md-8">
					<input
						id="repeatPass"
						v-model.trim="form.repeatPass"
						type="password"
						class="form-control"
						@input="v$.repeatPass.$touch()"
					/>
					<span v-if="v$.repeatPass.required.$invalid" class="error">Field is required</span>
					<span v-if="v$.repeatPass.samePass.$invalid" class="error">Password do not match</span>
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
import { required, minLength, sameAs } from '@vuelidate/validators'
import { userService } from '~/services'

const route = useRoute()

const user = ref(route.params.username)
const form = reactive({
	pass: '',
	repeatPass: '',
})
const submitStatus = ref('Ok')
const error = ref('')

const rules = {
	pass: { required, minLength: minLength(8) },
	repeatPass: {
		required,
		samePass: sameAs(computed(() => form.pass)),
	},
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
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	userService.resetPassword(user.value, form.pass).then((u) => {
		if (!u?.error) {
			returnToList()
		} else {
			submitStatus.value = 'ERROR'
			error.value = u.error
		}
	})
}
</script>
