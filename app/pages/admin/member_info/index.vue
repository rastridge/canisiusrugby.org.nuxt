<template>
	<div>
		<AdminHeader :title="app" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<button type="button" class="btn btn-primary btn-xs" @click="makeLabels">Make labels</button>
			<br />
			<br />
			<h1>Filter by:</h1>
			<BForm>
				<BFormGroup>
					<BFormRadioGroup v-model="yes_email" @update:model-value="setTable">
						Good Email
						<BFormRadio :value="1">Yes </BFormRadio>
						<BFormRadio :value="0">No </BFormRadio>
						<BFormRadio :value="2">NA </BFormRadio>
					</BFormRadioGroup>
				</BFormGroup>

				<BFormGroup>
					<BFormRadioGroup v-model="yes_marked_for_email" @update:model-value="setTable">
						Marked for emailing
						<BFormRadio :value="1">Yes </BFormRadio>
						<BFormRadio :value="0">No </BFormRadio>
						<BFormRadio :value="2">NA </BFormRadio>
					</BFormRadioGroup>
				</BFormGroup>

				<BFormGroup>
					<BFormRadioGroup v-model="yes_email_opened" @update:model-value="setTable">
						Email Opened in last 90 days
						<BFormRadio :value="1">Yes </BFormRadio>
						<BFormRadio :value="0">No </BFormRadio>
						<BFormRadio :value="2">NA </BFormRadio>
					</BFormRadioGroup>
				</BFormGroup>

				<BFormGroup>
					<BFormRadioGroup v-model="yes_address" @update:model-value="setTable">
						Good Address
						<BFormRadio :value="1">Yes </BFormRadio>
						<BFormRadio :value="0">No </BFormRadio>
						<BFormRadio :value="2">NA </BFormRadio>
					</BFormRadioGroup>
				</BFormGroup>

				<BFormGroup>
					<BFormRadioGroup v-model="yes_marked_for_mail" @update:model-value="setTable">
						Marked for mailing
						<BFormRadio :value="1">Yes </BFormRadio>
						<BFormRadio :value="0">No </BFormRadio>
						<BFormRadio :value="2">NA </BFormRadio>
					</BFormRadioGroup>
				</BFormGroup>

				<BFormGroup>
					<BFormRadioGroup v-model="yes_donated" @update:model-value="setTable">
						Donated
						<BFormRadio :value="1">Yes </BFormRadio>
						<BFormRadio :value="0">No </BFormRadio>
						<BFormRadio :value="2">NA </BFormRadio>
					</BFormRadioGroup>
				</BFormGroup>
			</BForm>
			Alumni only - member_type_id = '3'<br />
			Data count = {{ data.length }}<br />
			<br />

			<BTable striped hover small responsive dark :items="filteredData" :fields="fields" caption-top>
				<template #table-caption
					><h1 class="text-center">{{ filteredData.length }} with selected criteria</h1></template
				>
			</BTable>
		</div>
	</div>
</template>
<script setup>
import moment from 'moment'
import { memberinfoService } from '~/services'

definePageMeta({ layout: 'admin' })

const app = 'member_info'

const data = ref(null)
const filteredData = ref([])
const fields = [
	{
		key: 'name',
		label: '',
	},
	{
		key: 'dt',
		label: 'Modified',
		formatter: (value) => {
			return moment(value).format('YYYY MMM D')
		},
	},
	{
		key: 'account_addr_phone',
		label: 'Phone',
	},
	{
		key: 'account_email',
		label: 'Email',
	},
	{
		key: 'account_email_opening',
		label: 'Email Opened',
		formatter: (value) => {
			return moment(value).format('YYYY MMM D h:mm a')
		},
	},
	{
		key: 'newsletter_recipient',
		label: 'Newsltr',
		formatter: (value) => {
			return value ? 'Y' : 'N'
		},
	},
	{
		key: 'account_addr_street',
		label: 'Street',
	},
	{
		key: 'mail_recipient',
		label: 'US Email',
		formatter: (value) => {
			return value ? 'Y' : 'N'
		},
	},
]
const yes_email = ref('2')
const yes_marked_for_email = ref('2')
const yes_address = ref('2')
const yes_email_opened = ref('2')
const yes_donated = ref('2')
const yes_marked_for_mail = ref('2')
const member_type_id = '3'
const error = ref('')

function makeLabels() {
	navigateTo('/admin/member_info/makelabels')
}

function setTable() {
	filteredData.value = []
	// data has not loaded yet (the original threw here when called from created())
	if (!data.value) return
	let temp = data.value
	temp = temp.filter((d) => memberType(d.member_type_id))
	/* **********  yes email ************* */
	if (yes_email.value !== '2') {
		// eslint-disable-next-line eqeqeq
		if (yes_email.value == '1') {
			temp = temp.filter((d) => yesEmail(d.account_email))
			// eslint-disable-next-line eqeqeq
		} else if (yes_email.value == '0') {
			temp = temp.filter((d) => noEmail(d.account_email))
		}
	}

	/* **********  marked_for_email ************* */
	if (yes_marked_for_email.value !== '2') {
		// eslint-disable-next-line eqeqeq
		if (yes_marked_for_email.value == '1') {
			temp = temp.filter((d) => yesMarkedforemail(d.newsletter_recipient))
			// eslint-disable-next-line eqeqeq
		} else if (yes_marked_for_email.value == '0') {
			temp = temp.filter((d) => noMarkedforemail(d.newsletter_recipient))
		}
	}

	/* **********  yes address ************* */
	if (yes_address.value !== '2') {
		// eslint-disable-next-line eqeqeq
		if (yes_address.value == '1') {
			temp = temp.filter((d) => yesAddress(d.account_addr_street))
			// eslint-disable-next-line eqeqeq
		} else if (yes_address.value == '0') {
			temp = temp.filter((d) => noAddress(d.account_addr_street))
		}
	}

	/* **********  marked_for_Mail ************* */
	if (yes_marked_for_mail.value !== '2') {
		// eslint-disable-next-line eqeqeq
		if (yes_marked_for_mail.value == '1') {
			temp = temp.filter((d) => yesMarkedformail(d.mail_recipient))
			// eslint-disable-next-line eqeqeq
		} else if (yes_marked_for_mail.value == '0') {
			temp = temp.filter((d) => noMarkedformail(d.mail_recipient))
		}
	}

	/* **********  yes_email_opened ************* */
	if (yes_email_opened.value !== '2') {
		// eslint-disable-next-line eqeqeq
		if (yes_email_opened.value == '1') {
			temp = temp.filter((d) => yesEmailopenedlately(d.account_email_opening))
			// eslint-disable-next-line eqeqeq
		} else if (yes_email_opened.value == '0') {
			temp = temp.filter((d) => noEmailopenedlately(d.account_email_opening))
		}
	}

	/* **********  yes_donated ************* */
	if (yes_donated.value !== '2') {
		// eslint-disable-next-line eqeqeq
		if (yes_donated.value == '1') {
			temp = temp.filter((d) => yesDonated(d.donation_cnt))
			// eslint-disable-next-line eqeqeq
		} else if (yes_donated.value == '0') {
			temp = temp.filter((d) => noDonated(d.donation_cnt))
		}
	}
	filteredData.value = temp
}

function memberType(id) {
	// eslint-disable-next-line eqeqeq
	return id == member_type_id
}
function yesEmail(account_email) {
	return !(
		/\bnon/i.test(account_email) ||
		/\non./i.test(account_email) ||
		/\bbad/i.test(account_email) ||
		/local/i.test(account_email) ||
		!/[@]/i.test(account_email) ||
		account_email === ''
	)
}
function noEmail(account_email) {
	return (
		/\bnon/i.test(account_email) ||
		/\non./i.test(account_email) ||
		/\bbad/i.test(account_email) ||
		/local/i.test(account_email) ||
		!/[@]/i.test(account_email) ||
		account_email === ''
	)
}
function yesAddress(account_addr_street) {
	// `account_addr_street` NOT LIKE 'bad%' and `account_addr_street` NOT LIKE ''
	return !(/\bbad/i.test(account_addr_street) || account_addr_street === '')
}
function noAddress(account_addr_street) {
	return /\bbad/i.test(account_addr_street) || account_addr_street === ''
}
function yesMarkedformail(mail_recipient) {
	// eslint-disable-next-line eqeqeq
	return mail_recipient == 1
}
function noMarkedformail(mail_recipient) {
	// eslint-disable-next-line eqeqeq
	return mail_recipient == 0
}
function yesMarkedforemail(newsletter_recipient) {
	// eslint-disable-next-line eqeqeq
	return newsletter_recipient == 1
}
function noMarkedforemail(newsletter_recipient) {
	// eslint-disable-next-line eqeqeq
	return newsletter_recipient == 0
}
function yesDonated(donation_cnt) {
	return donation_cnt > 0
}
function noDonated(donation_cnt) {
	// eslint-disable-next-line eqeqeq
	return donation_cnt == 0
}
function yesEmailopenedlately(account_email_opening) {
	const days = moment().diff(moment(account_email_opening), 'days')
	return days < 90
}
function noEmailopenedlately(account_email_opening) {
	const days = moment().diff(moment(account_email_opening), 'days')
	return days >= 90
}

function getAll() {
	memberinfoService.getAll().then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

getAll()
setTable()
</script>
