<template>
	<div class="add">
		<AdminHeader title="Admin User Add" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>

		<form class="form">
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- Username input-->
			<div class="mb-3">
				<label class="col-sm-6 col-md-8 col-form-label" for="user">Username: </label>
				<div class="col-sm-6 col-md-8">
					<input id="user" v-model.trim="form.user" type="text" class="form-control" @input="v$.user.$touch()" />
					<span v-if="v$.user.required.$invalid" class="error">User Field is required</span>
				</div>
			</div>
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

			<!-- Password input-->
			<div class="mb-3">
				<label class="col-sm-6 col-md-8 col-form-label" for="pass">Password: </label>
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
import { required, email, minLength, sameAs } from '@vuelidate/validators'
import { userService } from '~/services'

definePageMeta({ layout: 'admin' })

const form = reactive({
	email: '',
	user: '',
	pass: '',
	repeatPass: '',
})
const submitStatus = ref('Ok')
const error = ref('')

const rules = {
	email: { required, email },
	user: { required },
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
	navigateTo('/admin/users')
}

async function handleSubmit() {
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { user, pass, email } = form
	userService.addOne(user, pass, email).then((u) => {
		if (!u?.error) {
			returnToList()
		} else {
			submitStatus.value = 'ERROR'
			error.value = u.error
		}
	})
}
</script>
