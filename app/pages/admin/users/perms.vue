<template>
	<div id="userpermissions">
		<div class="row">
			<div class="col-sm-12">
				<form class="form">
					<table>
						<tbody>
						<tr>
							<td><div class="formlabel">User Name:</div></td>
							<td>
								<input v-model="username" type="text" name="user" class="textfield" />
							</td>
						</tr>
						<tr>
							<td><div class="formlabel">Email:</div></td>
							<td>
								<input v-model="email" type="text" name="email" class="textfield" />
							</td>
						</tr>
						</tbody>
					</table>

					<div v-if="apps" class="table-responsive table-box">
						<table class="table table-sm text-nowrap">
							<tbody>
								<tr v-for="(item, index) in apps" :key="item.admin_app_id">
									<td>{{ item.admin_app_name }}</td>
									<td v-if="apps">
										<input type="radio" />
										&nbsp;Manage {{ index }}&nbsp;
									</td>
									<td>
										<input type="radio" />
										&nbsp;Create&nbsp;
									</td>
									<td>
										<input type="radio" />
										&nbsp;View&nbsp;
									</td>
									<td>
										<input type="radio" />
										&nbsp;No Access&nbsp;
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</form>
				<button
					type="submit"
					class="btn btn-primary"
					:disabled="submitStatus === 'PENDING'"
					@click.prevent="handleSubmit"
				>
					Submit
				</button>
				<button class="btn btn-secondary" @click.prevent="returnToList">Cancel</button>
			</div>
		</div>
	</div>
</template>

<script setup>
import { userService } from '~/services'

definePageMeta({ layout: 'admin' })

const auth = useAuthStore()

const apps = ref([])
const userdata = ref([])
const perms = ref([])
const username = ref('')
const email = ref('')
const permissons = ref('')
const submitStatus = ref('Ok')

const id = computed(() => auth.user.admin_user_id)

userService
	.getOne(id.value) // not using the store !
	.then((user) => {
		userdata.value = user
		username.value = user.admin_user_name
		email.value = user.admin_user_email
		perms.value = user.perms
		permissons.value = user.admin_user_perms
	})
userService
	.getApps() // not using the store !
	.then((a) => {
		apps.value = a
	})

function returnToList() {
	navigateTo('/admin/users')
}

// Unfinished page: the Nuxt 2 handleSubmit called this.$v.$touch() but the page
// never defined any validations, so Submit always threw before reaching
// userService.editOne(id, user, pass, email, admin_user_perm, perms) (where
// user/pass/admin_user_perm were undefined). Kept as a no-op so it cannot
// overwrite the admin user with undefined values.
function handleSubmit() {}
</script>
