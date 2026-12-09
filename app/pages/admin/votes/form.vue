<template>
	<div class="edit">
		<template v-if="haveQuestions">
			<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
				Please fill the form correctly.
			</p>
			<form class="form-horizontal">
				<div class="mb-3">
					<div class="col-sm-4">
						<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
					</div>
				</div>

				<!-- vote question-->
				<div v-for="(i, ix) in questions" :key="i.vote_id" class="frame">
					<BFormGroup>
						<label class="col-sm-10 col-form-label" for="vote_question">{{ i.vote_question }} </label>
						<BFormRadioGroup v-model="answers[ix].vote_answer_id">
							<!-- selecting choice affects same choice in other qestions -->
							<div v-for="(item, index) in i.choices" :key="index">
								<BFormRadio :value="item.vote_choice_id">{{ item.vote_choice }} </BFormRadio>
							</div>
						</BFormRadioGroup>
					</BFormGroup>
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
		</template>
		<template v-else>
			<h1 class="headline">You have no unanswered questions</h1>
		</template>
	</div>
</template>

<script setup>
import { votesService } from '~/services'

// public ballot page: 'default' layout

const route = useRoute()

const account_email = route.query.account_email
const questions = ref([])
const answers = ref([])
const haveQuestions = ref(0)
const error = ref('')
const submitStatus = ref('Ok')

votesService.getQuestions(account_email).then((qsIn) => {
	let qs = []
	qs = qsIn // get questions

	votesService.getUsedChoices().then((choices) => {
		const cs = choices // get choices
		qs.forEach((q) => {
			q.choices = [] // make choices arry in each question
		})

		qs.forEach((q) => {
			cs.forEach((c) => {
				if (c.vote_id === q.vote_id) {
					q.choices.push(c) // fill choices array
				}
			})
		})

		// answers first: the template reads answers[ix] as soon as questions render
		initAnswers(qs) // initialize answers
		questions.value = qs
		haveQuestions.value = questions.value.length
	})
})

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function initAnswers(qs) {
	qs.forEach((q) => {
		answers.value.push({ vote_id: q.vote_id, vote_answer_id: '0' })
	})
}

function returnToList() {
	navigateTo('/admin/votes/thankyou')
}

function handleSubmit() {
	submitStatus.value = 'PENDING'
	votesService.registerBallot(account_email, answers.value).then((vote) => {
		if (!vote?.error) {
			submitStatus.value = 'OK'
			returnToList()
		} else {
			submitStatus.value = 'ERROR'
			error.value = vote.error
		}
	})
}
</script>

<style lang="scss" scoped>
.headline {
	font-size: 1.5rem;
	text-align: center;
}
</style>
