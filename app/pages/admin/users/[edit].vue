<template>
	<div class="edit">
		<AdminHeader title="Admin User Edit" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>
		<form v-if="form.user" class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- Username input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="user">Username: </label>
				<div class="col-sm-4">
					<input id="user" v-model.trim="form.user" type="text" class="form-control" @input="v$.user.$touch()" />
					<span v-if="v$.user.required.$invalid" class="error">User Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="email">Email: </label>
				<div class="col-sm-7">
					<input
						id="email"
						v-model.trim="form.email"
						type="text"
						class="form-control"
						@input="v$.email.$touch()"
					/>
					<span v-if="v$.email.email.$invalid" class="error">Invalid email</span>
					<span v-if="v$.email.required.$invalid" class="error">Email Field is required</span>
				</div>
			</div>

			<!-- reset password -->
			<div class="form-check">
				<div class="col-sm-4">
					<input id="reset" v-model="reset" type="checkbox" class="form-check-input" @input="resetPassword()" />
					<label class="form-check-label" for="exampleCheck1"
						><span class="sub-headline">Change password</span></label
					>
				</div>
			</div>
			<br />

			<!-- Password input-->
			<div v-if="reset">
				<div class="mb-3">
					<label class="col-sm-4 col-form-label" for="pass">Password: </label>
					<div class="col-sm-4">
						<input
							id="pass"
							v-model.trim="form.pass"
							type="password"
							class="form-control"
							@input="v$.pass.$touch()"
						/>
						<span v-if="v$.pass.requiredIf.$invalid" class="error">Field is required</span>
						<br />
						<span v-if="v$.pass.minLength.$invalid" class="error"
							>Password must have at least {{ v$.pass.minLength.$params.min }} letters.</span
						>
					</div>
				</div>

				<!-- SameAs Password input-->
				<div class="mb-3">
					<label class="col-sm-4 col-form-label" for="repeatPass">Repeat Password: </label>
					<div class="col-sm-4">
						<input id="repeatPass" v-model.trim="form.repeatPass" type="password" class="form-control" />
					</div>
					<span v-if="v$.repeatPass.samePass.$invalid" class="error">Passwords do not match</span>
				</div>
			</div>

			<!-- permissions -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="repeatPass">Settings: </label>
				<div class="col-sm-8">
					<div class="table-responsive">
						<table id="roster-table" class="table table-sm text-nowrap">
							<tbody v-if="perms" id="roster-tbody">
								<tr v-for="(item, index) in apps" :key="item.admin_app_id">
									<td class="text-end">{{ item.admin_app_name }}:</td>
									<td>
										<input v-model="perms[index].admin_app_id" type="hidden" />
										<input
											v-model="perms[index].admin_perm"
											type="radio"
											value="3"
											:checked="perms[index].admin_perm > 2"
										/>
										&nbsp;Manage
									</td>
									<td>
										<input v-model="perms[index].admin_perm" type="radio" value="2" />
										&nbsp;Create&nbsp;
									</td>
									<td>
										<input v-model="perms[index].admin_perm" type="radio" value="1" />
										&nbsp;View&nbsp;
									</td>
									<td>
										<input v-model="perms[index].admin_perm" type="radio" value="0" />
										&nbsp;No Access&nbsp;
									</td>
								</tr>
							</tbody>
						</table>
					</div>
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
import { required, email, minLength, sameAs, requiredIf } from '@vuelidate/validators'
import { userService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	email: '',
	user: '',
	pass: '',
	repeatPass: '',
})
const hold_pass = ref('')
const hold_repeatPass = ref('')
const reset = ref(false)
const apps = ref([])
const perms = ref([])
const error = ref('')
const submitStatus = ref('Ok')

const rules = {
	email: { required, email },
	user: { required },
	pass: {
		requiredIf: requiredIf(() => reset.value),
		minLength: minLength(8),
	},
	repeatPass: {
		samePass: sameAs(computed(() => form.pass)),
	},
}
const v$ = useVuelidate(rules, form)

userService.getOne(id.value).then((u) => {
	id.value = u.admin_user_id
	form.user = u.admin_user_name
	form.pass = u.admin_user_remind
	form.repeatPass = u.admin_user_remind
	form.email = u.admin_user_email
	perms.value = u.perms
})
userService.getApps().then((a) => {
	apps.value = a
})

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function returnToList() {
	navigateTo('/admin/users')
}

function resetPassword() {
	reset.value = !reset.value
	if (reset.value) {
		form.pass = ''
		hold_pass.value = form.pass
		form.repeatPass = ''
		hold_repeatPass.value = form.repeatPass
	} else {
		form.pass = hold_pass.value
		form.repeatPass = hold_repeatPass.value
	}
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { user, pass, email } = form
	userService.editOne(id.value, user, pass, email, perms.value).then((u) => {
		if (!u?.error) {
			returnToList()
		} else {
			submitStatus.value = 'ERROR'
			error.value = u.error
		}
	})
}
</script>

<style lang="scss" scoped>
#roster-table {
	color: rgb(206, 206, 206);
}
#roster-tbody {
	background-color: rgb(240, 239, 239);
	color: rgb(71, 71, 71);
}
</style>
