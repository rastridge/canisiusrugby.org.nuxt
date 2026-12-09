<template>
	<div class="edit">
		<AdminHeader title="Edit vote" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			Please fill the form correctly.
		</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<div class="mb-3">
				<div class="offset-sm-1 col-sm-4">
					<div class="info-frame">Voted on {{ vote_vote_cnt }} times</div>
				</div>
			</div>

			<!-- vote name input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="vote_question">Question: </label>
				<div class="col-sm-8">
					<input
						id="vote_question"
						v-model.trim="form.vote_question"
						type="text"
						class="form-control"
						@input="v$.vote_question.$touch()"
					/>
					<span v-if="v$.vote_question.required.$invalid" class="error">Vote Question Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<div class="offset-sm-1 col-sm-4">
					<div class="info-frame">Enter choices consecutively. Leave un-used choices blank</div>
				</div>
			</div>

			<!-- vote choice input-->
			<div v-for="(item, index) in choices" :key="index" class="mb-3">
				<label class="offset-sm-1 col-sm-4" control-label
					>Choice: {{ index + 1 }} &nbsp;&nbsp;&nbsp;Selected {{ choices[index].vote_choice_cnt }} times
				</label>
				<div class="offset-sm-1 col-sm-6">
					<input v-model.trim="choices[index].vote_choice" type="text" class="form-control" />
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
import { votesService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	vote_question: '',
})
const vote_vote_cnt = ref('')
const choices = ref([])
const error = ref('')
const submitStatus = ref('Ok')

const rules = {
	vote_question: { required },
}
const v$ = useVuelidate(rules, form)

votesService.getOne(id.value).then((vote) => {
	form.vote_question = vote.vote_question
	vote_vote_cnt.value = vote.vote_vote_cnt
})
votesService.getAllChoices(id.value).then((c) => {
	choices.value = c
})

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function returnToList() {
	navigateTo('/admin/votes')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	votesService.editOne(id.value, form.vote_question, choices.value).then((vote) => {
		if (!vote?.error) {
			submitStatus.value = 'ERROR'
			returnToList()
		} else {
			error.value = vote.error
		}
	})
}
</script>
