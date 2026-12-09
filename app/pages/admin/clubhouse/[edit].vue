<template>
	<div class="edit">
		<AdminHeader title="Clubhouse Edit" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">Please fill the form correctly.</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- Page name input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="clubhouse_title">Clubhouse_title: </label>
				<div class="col-sm-4">
					<input
						id="clubhouse_title"
						v-model.trim="form.clubhouse_title"
						type="text"
						class="form-control"
						@input="v$.clubhouse_title.$touch()"
					/>
					<span v-if="v$.clubhouse_title.required.$invalid" class="error">Page Name Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="clubhouse_description">Description: </label>
				<div class="col-sm-10">
					<textarea
						id="clubhouse_description"
						v-model.trim="form.clubhouse_description"
						type="text"
						rows="3"
						class="form-control"
						@input="v$.clubhouse_description.$touch()"
					/>
					<span v-if="v$.clubhouse_description.required.$invalid" class="error">HTML is required</span>
				</div>
			</div>

			<!-- Category Input-->
			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="clubhouse_category">Category:</label>
				<div class="col-sm-3">
					<select v-model="form.clubhouse_category" class="form-select" @change="v$.clubhouse_category.$touch()">
						<option value="" disabled>Pick a category</option>
						<option v-for="cat in categories" :key="cat.text" :value="cat.value">
							{{ cat.text }}
						</option>
					</select>
					<span v-if="v$.clubhouse_category.required.$invalid" class="error">Category is required </span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="clubhouse_owner">Held by: </label>
				<div class="col-sm-10">
					<input
						id="clubhouse_owner"
						v-model.trim="form.clubhouse_owner"
						type="text"
						class="form-control"
						@input="v$.clubhouse_owner.$touch()"
					/>
					<span v-if="v$.clubhouse_owner.required.$invalid" class="error">Held by required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="clubhouse_category">Category: </label>
				<div class="col-sm-10">
					<!-- original called setClubhouseDescription here, copying this value into the description; kept as is -->
					<input
						id="clubhouse_category"
						v-model.trim="form.clubhouse_category"
						type="text"
						class="form-control"
						@input="setClubhouseDescription($event.target.value)"
					/>
					<span v-if="v$.clubhouse_category.required.$invalid" class="error">Category is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="clubhouse_date">Year: </label>
				<div class="col-sm-4">
					<select v-model="form.clubhouse_date" class="form-select" @change="v$.clubhouse_date.$touch()">
						<option disabled value="">Select a year</option>
						<option v-for="yr in years" :key="yr">
							{{ yr }}
						</option>
					</select>
					<span v-if="v$.clubhouse_date.required.$invalid" class="error">Year is required</span>
				</div>
			</div>

			<!-- image file upload -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="filepath">Image file</label>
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

			<!-- image file  -->
			<div class="mb-3">
				<div class="col-sm-4">
					<input id="clubhouse_filepath" name="clubhouse_filepath" type="hidden" />
					<span v-if="v$.clubhouse_filepath.required.$invalid" class="error">Image file is required </span>
					<p>
						Current file {{ form.clubhouse_filepath }}
						<img :src="form.clubhouse_filepath" />
					</p>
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
import { required } from '@vuelidate/validators'
import moment from 'moment'
import { clubhouseService, imageService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	clubhouse_title: '',
	clubhouse_description: '',
	clubhouse_filepath: '',
	clubhouse_category: '',
	clubhouse_owner: '',
	clubhouse_date: '',
})
const categories = [
	{ text: 'Trophy', value: 'trophy' },
	{ text: 'Ball', value: 'ball' },
	{ text: 'Plaque', value: 'plaque' },
	{ text: 'Jersey', value: 'jersey' },
]
const file = ref(null)
const error = ref('')
const submitStatus = ref('Ok')

const years = []
const thisyear = parseInt(moment().format('YYYY'))
for (let y = 1966; y <= thisyear; y++) years.push(y)

const rules = {
	clubhouse_title: { required },
	clubhouse_description: { required },
	clubhouse_category: { required },
	clubhouse_owner: { required },
	clubhouse_date: { required },
	clubhouse_filepath: { required },
}
const v$ = useVuelidate(rules, form)

clubhouseService.getOne(id.value).then((u) => {
	form.clubhouse_title = u.clubhouse_title
	form.clubhouse_description = u.clubhouse_description
	form.clubhouse_category = u.clubhouse_category
	form.clubhouse_owner = u.clubhouse_owner
	form.clubhouse_date = u.clubhouse_date
	form.clubhouse_filepath = u.clubhouse_filepath
})

function setClubhouseDescription(value) {
	form.clubhouse_description = value
	v$.value.clubhouse_description.$touch()
}

function handleFileUpload() {
	imageService.setClubImage(file.value.files[0]).then(
		(url) => {
			form.clubhouse_filepath = url.imageUrl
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
	navigateTo('/admin/clubhouse')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const {
		clubhouse_title,
		clubhouse_description,
		clubhouse_filepath,
		clubhouse_category,
		clubhouse_owner,
		clubhouse_date,
	} = form
	clubhouseService
		.editOne(
			id.value,
			clubhouse_title,
			clubhouse_description,
			clubhouse_filepath,
			clubhouse_category,
			clubhouse_owner,
			clubhouse_date
		)
		.then((clubhouse) => {
			if (!clubhouse.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = clubhouse.error
			}
		})
}
</script>
