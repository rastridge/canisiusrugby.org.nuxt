<template>
	<div class="edit">
		<AdminHeader title="Custom Pages Edit" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">Please fill the form correctly.</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- Page content_name input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="content_name">Page Name: </label>
				<div class="col-sm-4">
					<input
						id="content_name"
						v-model.trim="form.content_name"
						type="text"
						class="form-control"
						@input="v$.content_name.$touch()"
					/>
					<span v-if="v$.content_name.required.$invalid" class="error">Page Name Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="content_body">HTML: </label>
				<div class="col-sm-10">
					<textarea
						id="content_body"
						v-model.trim="form.content_body"
						type="text"
						rows="30"
						class="form-control"
						@input="v$.content_body.$touch()"
					/>
					<span v-if="v$.content_body.required.$invalid" class="error">HTML is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="content_release_dt">Release Date:</label>
				<div class="col-sm-4">
					<DateInput
						id="content_release_dt"
						v-model="form.content_release_dt"
						@update:model-value="v$.content_release_dt.$touch()"
					/>
					<span v-if="v$.content_release_dt.required.$invalid" class="error">Date is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="content_expire_dt">Expire Date:</label>
				<div class="col-sm-4">
					<DateInput
						id="content_expire_dt"
						v-model="form.content_expire_dt"
						@update:model-value="v$.content_expire_dt.$touch()"
					/>
					<span v-if="v$.content_expire_dt.required.$invalid" class="error">Date is required</span>
				</div>
			</div>
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="content_order">Menu Placement: </label>
				<div class="col-sm-2">
					<input
						id="content_order"
						v-model.trim="form.content_order"
						type="text"
						class="form-control"
						@input="v$.content_order.$touch()"
					/>
					<p>Zero = Not in Menu</p>
					<span v-if="v$.content_order.required.$invalid" class="error">Menu order is required</span>
					<span v-if="v$.content_order.integer.$invalid" class="error">Integer is required</span>
					<p v-if="error" class="text-danger">ERROR: {{ error }}</p>
				</div>
			</div>

			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>
		</form>
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">Please fill the form correctly.</p>
		<p v-if="submitStatus === 'PENDING'">Submitted...</p>
	</div>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { required, integer } from '@vuelidate/validators'
import { contentService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	content_name: '',
	content_body: '',
	content_order: '',
	content_release_dt: '',
	content_expire_dt: '',
})
const error = ref('')
const submitStatus = ref('Ok')

const rules = {
	content_name: { required },
	content_body: { required },
	content_release_dt: { required },
	content_expire_dt: { required },
	content_order: { required, integer },
}
const v$ = useVuelidate(rules, form)

contentService.getOne(id.value).then((u) => {
	id.value = u.id
	form.content_name = u.content_name
	form.content_body = u.content_body
	form.content_order = u.content_order
	form.content_release_dt = u.content_release_dt
	form.content_expire_dt = u.content_expire_dt
})

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function returnToList() {
	navigateTo('/admin/content')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { content_name, content_body, content_order, content_release_dt, content_expire_dt } = form
	contentService
		.editOne(id.value, content_name, content_body, content_order, content_release_dt, content_expire_dt)
		.then((content) => {
			if (!content.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = content.error
			}
		})
}
</script>
