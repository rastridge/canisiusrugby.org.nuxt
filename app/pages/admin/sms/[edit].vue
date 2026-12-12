<template>
	<div class="smsedit">
		<AdminHeader title="SMS Edit" />
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">
			{{ error || 'Please fill the form correctly.' }}
		</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<div class="col-sm-offset-2 col-sm-4">
				<div class="info-frame">
					Last sent {{ $moment(sms_sent).format('MMM DD YYYY HH:mm a') }}<br />
					Recipient Count {{ sms_recp_cnt }}
				</div>
			</div>

			<!-- Member type input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="sms_member_type_id"> Recipient Member type:</label>
				<div class="col-sm-4">
					<BFormSelect
						v-model="form.sms_member_type_id"
						:options="memberTypes"
						class="mb-3"
						value-field="member_type_id"
						text-field="member_type"
						disabled-field="notEnabled"
						@update:model-value="v$.sms_member_type_id.$touch()"
					/>
					<span v-if="v$.sms_member_type_id.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- sms_subject input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="sms_subject">Text subject: </label>
				<div class="col-sm-4">
					<input
						id="sms_subject"
						v-model.trim="form.sms_subject"
						type="text"
						class="form-control"
						@input="v$.sms_subject.$touch()"
					/>
					<span v-if="v$.sms_subject.required.$invalid" class="error">Text subject Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="sms_body_text">Message: </label>
				<div class="col-sm-10">
					<textarea
						id="sms_body_text"
						v-model.trim="form.sms_body_text"
						type="text"
						rows="3"
						class="form-control"
						@input="v$.sms_body_text.$touch()"
					></textarea>
					<span v-if="v$.sms_body_text.required.$invalid" class="error">Message is required</span>
				</div>
			</div>

			<div class="mb-3">
				<div class="col-sm-offset-2 col-sm-4">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>
		</form>
	</div>
</template>

<script setup>
import { useVuelidate } from '@vuelidate/core'
import { required } from '@vuelidate/validators'
import { smsService, accountService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()
const dialog = useDialog()

const id = ref(route.params.edit)
const form = reactive({
	sms_member_type_id: '',
	sms_subject: '',
	sms_body_text: '',
})
const sms_recp_cnt = ref('')
const sms_sent = ref('')
const memberTypes = ref([])
const accounts = ref([])
const error = ref('')
const submitStatus = ref('Ok')

const rules = {
	sms_subject: { required },
	sms_body_text: { required },
	sms_member_type_id: { required },
}
const v$ = useVuelidate(rules, form)

smsService.getOne(id.value).then((u) => {
	form.sms_member_type_id = u.sms_member_type_id
	form.sms_body_text = u.sms_body_text
	form.sms_subject = u.sms_subject
	sms_recp_cnt.value = u.sms_recp_cnt
	sms_sent.value = u.sms_sent
})
accountService.getMemberTypes().then((membertypes) => {
	memberTypes.value = membertypes
})
getAllAccounts()

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function getAllAccounts() {
	accountService.getAll().then(
		(accts) => {
			accounts.value = accts
		},
		(err) => {
			error.value = err
		}
	)
}

function returnToList() {
	navigateTo('/admin/sms')
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	submitStatus.value = 'PENDING'
	openModal()
}

function openModal() {
	dialog.show({
		title: 'Do you want to send now or later?',
		text: '',
		buttons: [
			{
				title: 'Save and Send Now',
				handler: () => {
					dialog.hide()
					editSMS('sendNow')
				},
			},
			{
				title: 'Save and Send Later',
				default: true, // Will be triggered by default if 'Enter' pressed.
				handler: () => {
					dialog.hide()
					editSMS('sendLater')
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

function editSMS(send) {
	const { sms_member_type_id, sms_subject, sms_body_text } = form
	smsService.editOne(id.value, sms_member_type_id, sms_subject, sms_body_text).then((sms) => {
		if (!sms?.error) {
			if (send === 'sendNow') {
				sendSMS()
			} else {
				returnToList()
			}
		} else {
			submitStatus.value = 'ERROR'
			error.value = sms.error
		}
	}).catch((err) => {
		submitStatus.value = 'ERROR'
		error.value = err?.message ?? err
	})
}

function sendSMS() {
	/* function  filterItems - only send email to Status = 1 Deleted = 0 member_type_id */
	function filterItems(accounts, member_type_id) {
		return accounts.filter(function (e) {
			return e.status && e.sms_recipient && e.member_type_id == member_type_id
		})
	}

	const filteredAccounts = filterItems(accounts.value, form.sms_member_type_id)

	dialog.show({
		title: 'Sending text messages…',
		text: `<p>Sending to ${filteredAccounts.length} recipients. Please wait.</p>`,
		buttons: [],
	})

	smsService
		.sendSMS(id.value, form.sms_body_text, filteredAccounts)
		.then((sms) => {
			dialog.show({
				title: sms.failed?.length ? 'Text messages sent, with errors' : 'Text messages sent',
				text: smsResultHtml(sms),
				buttons: [
					{
						title: 'OK',
						default: true,
						handler: () => {
							dialog.hide()
							returnToList()
						},
					},
				],
			})
		})
		.catch((err) => {
			submitStatus.value = 'ERROR'
			error.value = err?.message ?? err
			dialog.show({
				title: 'Text messages not sent',
				text: smsErrorHtml(err),
				buttons: [{ title: 'OK', default: true, handler: () => dialog.hide() }],
			})
		})
}
</script>
