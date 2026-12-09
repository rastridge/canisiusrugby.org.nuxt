<!-- eslint-disable vue/no-v-html -->
<template>
	<div>
		<CommonHeader title="Payments" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<div class="news-frame">
				<div v-for="item in data" :key="item.id" class="card my-card">
					<span class="sub-headline">{{ item.payment_title }}</span>
					<br />
					<p v-html="item.payment_paypal_button"></p>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { paymentsService } from '~/services'

useHead({ title: 'Payments' })

const data = ref([])
const error = ref('')

function getCurrent() {
	paymentsService.getCurrent().then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

getCurrent()
</script>

<style lang="scss" scoped>
.my-card {
	background-color: #eee;
	margin: 1rem;
	padding: 1rem;
	display: inline-block;
	max-width: 30rem;
}
</style>
