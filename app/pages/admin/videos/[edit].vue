<template>
	<div class="edit">
		<AdminHeader title="Edit Video" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- Video name input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="video_title">Video Title: </label>
				<div class="col-sm-4">
					<input
						id="video_title"
						v-model.trim="form.video_title"
						type="text"
						class="form-control"
						@input="v$.video_title.$touch()"
					/>
					<span v-if="v$.video_title.required.$invalid" class="error">Video Title Field is required</span>
				</div>
			</div>

			<!-- Video description input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="video_synop">Description: </label>
				<div class="col-sm-10">
					<textarea
						id="video_synop"
						v-model.trim="form.video_synop"
						type="text"
						rows="3"
						class="form-control"
						@input="v$.video_synop.$touch()"
					></textarea>
					<span v-if="v$.video_synop.required.$invalid" class="error">Description is required</span>
				</div>
			</div>

			<!-- Video URL input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="video_url">URL: </label>
				<div class="col-sm-10">
					<textarea
						id="video_url"
						v-model.trim="form.video_url"
						type="text"
						rows="3"
						class="form-control"
						@input="v$.video_url.$touch()"
					></textarea>
					<span v-if="v$.video_url.required.$invalid" class="error">URL is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="video_event_dt">Event Date:</label>
				<div class="col-sm-4">
					<DateInput
						id="video_event_dt"
						v-model="form.video_event_dt"
						@update:model-value="v$.video_event_dt.$touch()"
					/>
					<span v-if="v$.video_event_dt.required.$invalid" class="error">Event Date is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="video_release_dt">Release Date:</label>
				<div class="col-sm-4">
					<DateInput
						id="video_release_dt"
						v-model="form.video_release_dt"
						@update:model-value="v$.video_release_dt.$touch()"
					/>
					<span v-if="v$.video_release_dt.required.$invalid" class="error">Release Date is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-3 col-form-label" for="video_expire_dt">Expire Date:</label>
				<div class="col-sm-4">
					<DateInput
						id="video_expire_dt"
						v-model="form.video_expire_dt"
						@update:model-value="v$.video_expire_dt.$touch()"
					/>
					<span v-if="v$.video_expire_dt.required.$invalid" class="error">Expire Date is required</span>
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
import { required } from '@vuelidate/validators'
import { videoService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	video_title: '',
	video_synop: '',
	video_url: '',
	video_event_dt: '',
	video_release_dt: '',
	video_expire_dt: '',
})
const error = ref('')
const submitStatus = ref('Ok')

const rules = {
	video_title: { required },
	video_synop: { required },
	video_url: { required },
	video_release_dt: { required },
	video_expire_dt: { required },
	video_event_dt: { required },
}
const v$ = useVuelidate(rules, form)

videoService.getOne(id.value).then((u) => {
	form.video_title = u.video_title
	form.video_synop = u.video_synop
	form.video_url = u.video_url
	form.video_release_dt = u.video_release_dt
	form.video_expire_dt = u.video_expire_dt
	form.video_event_dt = u.video_event_dt
})

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function returnToList() {
	navigateTo('/admin/videos')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	const { video_title, video_synop, video_url, video_release_dt, video_event_dt, video_expire_dt } = form
	videoService
		.editOne(id.value, video_title, video_synop, video_url, video_release_dt, video_event_dt, video_expire_dt)
		.then((video) => {
			if (!video?.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = video.error
			}
		})
}
</script>
