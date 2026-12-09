<template>
	<div id="loginpage">
		<div class="container">
			<div class="row">
				<div class="col-sm-4 offset-sm-4">
					<div v-if="alert.message" :class="`alert ${alert.type}`">
						{{ alert.message }}
					</div>
				</div>
			</div>

			<div class="row">
				<div class="col-12 offset-sm-3 col-sm-6 offset-md-4 col-md-4">
					<div v-if="!isLoggedIn">
						<h3 class="headline">Login Admin User</h3>
						<form @submit.prevent="handleSubmit">
							<div class="mb-3">
								<label for="username">Username</label>
								<input
									v-model="username"
									type="text"
									name="username"
									class="form-control"
									:class="{ 'is-invalid': submitted && !username }"
								/>
								<span v-show="submitted && !username" class="error">Username is required</span>
							</div>
							<div class="mb-3">
								<label for="password">Password</label>
								<input
									v-model="password"
									type="password"
									name="password"
									class="form-control"
									:class="{ 'is-invalid': submitted && !password }"
								/>
								<span v-show="submitted && !password" class="error">Password is required</span>
							</div>
							<div class="mb-3">
								<button class="btn btn-primary" :disabled="loggingIn">Login</button>
							</div>
						</form>
						<NuxtLink to="/admin/resetpassword" active-class="active">Forgot password?</NuxtLink>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
const route = useRoute()
const auth = useAuthStore()
const alert = useAlertStore()

const username = ref('')
const password = ref('')
const submitted = ref(false)

const loggingIn = computed(() => auth.status.loggingIn)
const isLoggedIn = computed(() => !!auth.user)

// clear alert on location change
watch(
	() => route.fullPath,
	() => {
		alert.clear()
	}
)

function handleSubmit() {
	submitted.value = true
	if (username.value && password.value) {
		auth.login(username.value, password.value)
	}
}
</script>
