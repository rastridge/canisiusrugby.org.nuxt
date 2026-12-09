<template>
	<div class="edit">
		<AdminHeader title="Edit archive" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">Please fill the form correctly.</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- archive name input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="archive_title">Document Source: </label>
				<div class="col-sm-4">
					<input
						id="archive_title"
						v-model.trim="form.archive_title"
						type="text"
						class="form-control"
						@input="v$.archive_title.$touch()"
					/>
					<span v-if="v$.archive_title.required.$invalid" class="error">Document Source is required</span>
				</div>
			</div>

			<!-- archive description input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="archive_description">Document Description: </label>
				<div class="col-sm-10">
					<textarea
						id="archive_description"
						v-model.trim="form.archive_description"
						type="text"
						rows="3"
						class="form-control"
						@input="v$.archive_description.$touch()"
					/>
					<span v-if="v$.archive_description.required.$invalid" class="error"
						>Document Description is required</span
					>
				</div>
			</div>

			<!-- doc file upload -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="filepath">Document file</label>
				<div class="col-sm-4">
					<input
						id="filepath"
						ref="file"
						class="form-control"
						name="filepath"
						type="file"
						@change="handleFileUpload()"
					/>
				</div>
			</div>

			<!-- doc file path -->
			<div class="mb-3">
				<div class="col-sm-4">
					<input id="archive_filepath" name="archive_filepath" type="hidden" />
					<span v-if="v$.archive_filepath.required.$invalid" class="error">Document file is required </span>
					<p>Current file {{ form.archive_filepath }}</p>
				</div>
			</div>

			<!-- doc date -->
			<div class="col-sm-4">
				<label for="example-input">Document date</label>
				<BInputGroup class="mb-3">
					<BFormInput
						id="archive_date"
						v-model="form.archive_date"
						type="text"
						placeholder="YYYY-MM-DD"
						autocomplete="off"
					/>
					<DateInput v-model="form.archive_date" @update:model-value="v$.archive_date.$touch()" />
				</BInputGroup>
				<p v-if="v$.archive_date.required.$invalid" class="error">Doc Date is required</p>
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
import { required } from '@vuelidate/validators'
import moment from 'moment'
import { archiveService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	archive_title: '',
	archive_description: '',
	archive_filepath: '',
	archive_date: '',
})
const file = ref(null)
const error = ref('')
const submitStatus = ref('Ok')

const rules = {
	archive_title: { required },
	archive_description: { required },
	archive_filepath: { required },
	archive_date: { required },
}
const v$ = useVuelidate(rules, form)

archiveService.getOne(id.value).then((u) => {
	form.archive_title = u.archive_title
	form.archive_description = u.archive_description
	form.archive_filepath = u.archive_filepath
	form.archive_date = moment(u.archive_date).format('YYYY-MM-DD')
})

function handleFileUpload() {
	archiveService.setDoc(file.value.files[0]).then(
		(url) => {
			form.archive_filepath = url.archive_filepath
		},
		(err) => {
			error.value = err
		}
	)
}

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function returnToList() {
	navigateTo('/admin/archive')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { archive_title, archive_description, archive_filepath, archive_date } = form
	archiveService
		.editOne(id.value, archive_title, archive_description, archive_filepath, archive_date)
		.then((archive) => {
			if (!archive.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = archive.error
			}
		})
}
</script>
