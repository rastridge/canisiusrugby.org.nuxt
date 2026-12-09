<template>
	<div class="add">
		<AdminHeader title="Sponsors Edit" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- client_name input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="client_name">Sponsor Title: </label>
				<div class="col-sm-5">
					<BFormInput
						id="client_name"
						v-model.trim="form.client_name"
						type="text"
						class="form-control"
						autofocus
						@update:model-value="v$.client_name.$touch()"
					/>
					<span v-if="v$.client_name.required.$invalid" class="error">Sponsor Title Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="client_contact">Contact name: </label>
				<div class="col-sm-5">
					<input
						id="client_contact"
						v-model.trim="form.client_contact"
						type="text"
						class="form-control"
						@input="v$.client_contact.$touch()"
					/>
					<span v-if="v$.client_contact.required.$invalid" class="error">Last name Field is required</span>
				</div>
			</div>
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="client_website">Website: </label>
				<div class="col-sm-6">
					<input
						id="client_website"
						v-model.trim="form.client_website"
						type="text"
						class="form-control"
						@input="v$.client_website.$touch()"
					/>
					<span v-if="v$.client_website.required.$invalid" class="error">Website Field is required</span>
				</div>
			</div>

			<!-- email input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="client_email">Email: </label>
				<div class="col-sm-6">
					<input
						id="client_email"
						v-model.trim="form.client_email"
						type="email"
						class="form-control"
						@input="v$.client_email.$touch()"
					/>
					<span v-if="v$.client_email.email.$invalid" class="error">Invalid email</span>
					<span v-if="v$.client_email.required.$invalid" class="error">Email Field is required</span>
				</div>
			</div>

			<!-- phone input  -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="client_phone">Phone: </label>
				<div class="col-sm-4">
					<input
						id="client_phone"
						v-model.trim="form.client_phone"
						type="text"
						class="form-control"
						placeholder="### ### ####"
						@change="setclient_phone($event.target.value)"
					/>
					<span v-if="v$.client_phone.required.$invalid" class="error">Phone Field is required</span>
				</div>
			</div>

			<!-- ad image file upload -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="ad_image">Ad image file</label>
				<div class="col-sm-4">
					<input
						id="ad_image"
						ref="file"
						class="form-control"
						name="ad_image"
						type="file"
						@change="handleFileUpload()"
					/>
				</div>
			</div>

			<!-- image file  -->
			<div class="mb-3">
				<div class="col-sm-4">
					<input id="ad_image_path" name="ad_image_path" type="hidden" />
					<span v-if="v$.ad_image_path.required.$invalid" class="error">Ad image is required</span>
					<p>750w 125h 72dpi</p>
					<p>
						<img :src="form.ad_image_path" width="100%" />
					</p>
				</div>
			</div>

			<!-- submit  -->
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
import { parsePhoneNumberFromString } from 'libphonenumber-js'
import { sponsorService, imageService } from '~/services'

definePageMeta({ layout: 'admin' })

// stands in for the old `phone` package: phone(value)[0] was the E.164 number, or undefined if invalid
function phone(value) {
	const p = parsePhoneNumberFromString(String(value ?? ''), 'US')
	return [p?.isValid() ? p.number : undefined]
}

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	client_name: '',
	client_contact: '',
	client_email: '',
	client_phone: '',
	client_website: '',
	ad_image_path: '',
})
const file = ref(null)
const submitStatus = ref('Ok')
const error = ref('')

const rules = {
	client_website: { required },
	client_email: { required, email },
	client_name: { required },
	client_contact: { required },
	client_phone: { required },
	ad_image_path: { required },
}
const v$ = useVuelidate(rules, form)

sponsorService.getOne(id.value).then((u) => {
	form.client_name = u.ad_client_name
	form.client_contact = u.ad_client_contact
	form.client_email = u.ad_client_email
	form.client_website = u.ad_client_website
	form.ad_image_path = u.ad_image_path
	form.client_phone = phone(u.ad_client_phone)[0] // convert
})

function handleFileUpload() {
	imageService.setAdImage(file.value.files[0]).then(
		(url) => {
			form.ad_image_path = url.imageUrl
		},
		(err) => {
			error.value = err
		}
	)
}

function dispose(e) {
	if (e === 'submit') {
		handleSubmit()
	} else if (e === 'cancel') {
		returnToList()
	}
}

function returnToList() {
	navigateTo('/admin/sponsors')
}

function setclient_phone(value) {
	form.client_phone = phone(value)[0]
	v$.value.client_phone.$touch()
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { client_name, client_contact, client_email, client_phone, client_website, ad_image_path } = form
	sponsorService
		.editOne(client_name, client_contact, client_email, client_phone, client_website, ad_image_path, id.value)
		.then((sponsor) => {
			if (!sponsor?.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = sponsor.error
			}
		})
}
</script>
