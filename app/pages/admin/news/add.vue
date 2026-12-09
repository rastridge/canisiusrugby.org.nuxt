<template>
	<div>
		<AdminHeader title="Add News" />
		<p v-if="submitStatus === 'ERROR'" class="error">Please fill the form correctly.</p>
		<p v-if="submitStatus === 'PENDING'">Submitted...</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- News title input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="title">Title: </label>
				<div class="col-sm-8">
					<input id="title" v-model.trim="form.title" type="text" class="form-control" @input="v$.title.$touch()" />
					<span v-if="v$.title.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- News synop input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="synop">Synopsis: </label>
				<div class="col-sm-8">
					<textarea
						id="synop"
						v-model.trim="form.synop"
						class="form-control"
						rows="2"
						@input="v$.synop.$touch()"
					></textarea>
					<span v-if="v$.synop.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- News article-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="article">Story: </label>
				<div class="col-sm-8">
					<ImageInstructions />
					<RichEditor
						v-model="form.article"
						use-custom-image-handler
						@image-added="handleImageAdded"
						@change="v$.article.$touch()"
					/>
					<span v-if="v$.article.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- News event date input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="event_dt">Event Date: </label>
				<div class="col-sm-4">
					<DateInput id="event_dt" v-model="form.event_dt" @update:model-value="v$.event_dt.$touch()" />
					<span v-if="v$.event_dt.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- News rel dt input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="release_dt">Release Date: </label>
				<div class="col-sm-4">
					<DateInput id="release_dt" v-model="form.release_dt" @update:model-value="v$.release_dt.$touch()" />
					<span v-if="v$.release_dt.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- News Expire date input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="expire_dt">Expire Date: </label>
				<div class="col-sm-4">
					<DateInput id="expire_dt" v-model="form.expire_dt" @update:model-value="v$.expire_dt.$touch()" />
					<span v-if="v$.expire_dt.required.$invalid" class="error">Field is required</span><br />
					<span v-if="v$.expire_dt.isAfterReleaseDate.$invalid" class="error">Must be after release date</span
					><br />
					<span v-if="v$.expire_dt.isAfterEventDate.$invalid" class="error">Must be after event date</span>
				</div>
			</div>

			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>
		</form>
		<p v-if="submitStatus === 'ERROR'" class="error">Please fill the form correctly.</p>
		<p v-if="submitStatus === 'PENDING'">Submitted...</p>

		<!-- upload progress -->
		<BModal v-model="showProgress" size="sm" centered no-footer title="File processing">
			<BProgress :value="uploadPercentage" :max="100" show-progress variant="warning" />
		</BModal>

		<!-- local file -->
		<BModal v-model="showLocalFile" size="xl" centered>
			<template #header>
				<h5>Select file from your computer</h5>
			</template>
			<div class="card border-0">
				<input id="filepath" ref="fileInput" class="form-control" name="filepath" type="file" @change="handleLocalFile" />
			</div>
			<template #footer>
				<BButton variant="primary" size="sm" @click="showLocalFile = false">Done</BButton>
				<BButton variant="secondary" size="sm" @click="showLocalFile = false">Cancel</BButton>
			</template>
		</BModal>

		<!-- image url -->
		<BModal v-model="showImageUrl" size="xl" centered>
			<template #header>
				<h5>Copy/Paste, Type image location</h5>
				<p>for example: 'https://www.google.com/images/logo.jpg'</p>
			</template>
			<div class="card border-0">
				<input
					id="imageurl"
					v-model="imageurl"
					class="form-control"
					name="imageurl"
					type="text"
					@change="handleExternalFile"
				/>
			</div>
			<template #footer>
				<BButton variant="primary" size="sm" @click="showImageUrl = false">Done</BButton>
				<BButton variant="secondary" size="sm" @click="showImageUrl = false">Cancel</BButton>
			</template>
		</BModal>
	</div>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { required, helpers } from '@vuelidate/validators'
import moment from 'moment'
import { newsService, imageService } from '~/services'

definePageMeta({ layout: 'admin' })

const dialog = useDialog()

const form = reactive({
	title: '',
	synop: '',
	article: '',
	event_dt: '',
	release_dt: '',
	expire_dt: '',
})
const error = ref('')
const submitStatus = ref('Ok')

// expire date must be after the given sibling date
const isAfter = (key) => helpers.withParams({ type: 'isAfter', after: key }, (value) => moment(form[key]).isBefore(value))

const rules = {
	title: { required },
	synop: { required },
	article: { required },
	event_dt: { required },
	release_dt: { required },
	expire_dt: {
		required,
		isAfterEventDate: isAfter('event_dt'),
		isAfterReleaseDate: isAfter('release_dt'),
	},
}
const v$ = useVuelidate(rules, form)

function initDates() {
	const today = new Date()
	form.release_dt = today
	const e = new Date()
	e.setDate(today.getDate() + 7)
	form.event_dt = e
	const ex = new Date()
	ex.setDate(today.getDate() + 60)
	form.expire_dt = ex
}
initDates()

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function returnToList() {
	navigateTo('/admin/news')
}

// ---- image insertion into the editor ----
const showProgress = ref(false)
const showLocalFile = ref(false)
const showImageUrl = ref(false)
const uploadPercentage = ref(0)
const imageurl = ref('')
const fileInput = ref(null)
let editor = null
let cursorLocation = 0

function handleImageAdded(quill, cursor) {
	editor = quill
	cursorLocation = cursor
	dialog.show({
		title: 'Where will the image come from?',
		buttons: [
			{
				title: 'My Computer',
				handler: () => {
					dialog.hide()
					showLocalFile.value = true
				},
			},
			{
				title: 'The Web',
				default: true,
				handler: () => {
					dialog.hide()
					showImageUrl.value = true
				},
			},
			{
				title: 'Cancel',
				handler: () => {
					submitStatus.value = ''
					dialog.hide()
				},
			},
		],
	})
}

function handleLocalFile() {
	showLocalFile.value = false
	const file = fileInput.value.files[0]
	if (!file) return
	uploadPercentage.value = 0
	showProgress.value = true
	imageService
		.setNewsImage(file)
		.then((result) => {
			editor.insertEmbed(cursorLocation, 'image', result.imageUrl)
		})
		.catch((err) => {
			error.value = err
		})
		.finally(() => {
			uploadPercentage.value = 100
			showProgress.value = false
		})
}

function handleExternalFile() {
	editor.insertEmbed(cursorLocation, 'image', imageurl.value)
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { title, synop, article, event_dt, release_dt, expire_dt } = form
	newsService.addOne(title, synop, article, event_dt, release_dt, expire_dt).then((news) => {
		if (!news?.error) {
			returnToList()
		} else {
			submitStatus.value = 'ERROR'
			error.value = news.error
		}
	})
}
</script>

<style lang="scss" scoped>
.quillWrapper {
	background-color: rgb(255, 255, 255);
	color: rgb(0, 0, 0);
}
</style>
