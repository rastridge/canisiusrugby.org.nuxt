<template>
	<div id="lookup">
		<form class="row row-cols-sm-auto g-2 align-items-center" @submit.prevent="lookupByEmail">
			<div class="col-12 mx-sm-3 mb-2 mt-2">
				<label class="col-form-label" for="account_email">Look up by Email:&nbsp;</label>
				<input id="account_email" v-model.trim="account_email" type="email" class="form-control form-control-sm" />
			</div>
			<div class="col-12">
				<button type="submit" class="btn btn-primary btn-sm mb-2 mt-2">Submit</button>
			</div>
		</form>
		<div v-show="!emailStatus">
			Account with email
			<span>{{ account_email }}</span> does not exist
		</div>
	</div>
</template>

<script setup>
import { accountService } from '~/services'

const account_email = ref('')
const emailStatus = ref(true)
const error = ref('')

function lookupByEmail() {
	accountService.lookupByEmail(account_email.value).then(
		(account) => {
			if (account?.account_email) {
				navigateTo(`/admin/accounts/men/${account.account_id}`)
			} else {
				emailStatus.value = false
				setTimeout(() => {
					emailStatus.value = true
					account_email.value = ''
				}, 5000)
			}
		},
		(err) => {
			error.value = err
		}
	)
}
</script>

<style lang="scss" scoped>
#lookup {
	height: 6rem;
	color: rgb(202, 202, 202);
}
</style>
