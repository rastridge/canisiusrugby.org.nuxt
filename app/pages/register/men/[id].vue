<template>
	<div class="add">
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">Please fill the form correctly.</p>
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- accountname input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_firstname">First name: </label>
				<div class="col-sm-5">
					<BFormInput
						id="member_firstname"
						v-model.trim="form.member_firstname"
						type="text"
						class="form-control"
						autofocus
						@update:model-value="v$.member_firstname.$touch()"
					/>
					<span v-if="v$.member_firstname.required.$invalid" class="error">First name Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_lastname">Last name: </label>
				<div class="col-sm-5">
					<input
						id="member_lastname"
						v-model.trim="form.member_lastname"
						type="text"
						class="form-control"
						@input="v$.member_lastname.$touch()"
					/>
					<span v-if="v$.member_lastname.required.$invalid" class="error">Last name Field is required</span>
				</div>
			</div>

			<!-- email input-->

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="account_email">Email: </label>
				<div class="col-sm-6">
					<input
						id="account_email"
						v-model.trim="form.account_email"
						type="email"
						class="form-control"
						@input="v$.account_email.$touch()"
					/>
					<span v-if="v$.account_email.email.$invalid" class="error">Invalid email</span>
					<span v-if="v$.account_email.required.$invalid" class="error">Email Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_year">Year Joined: </label>
				<div class="col-sm-4">
					<BFormSelect
						v-model="form.member_year"
						:options="years"
						disabled-field="notEnabled"
						@update:model-value="v$.member_year.$touch()"
					/>
					<span v-if="v$.member_year.required.$invalid" class="error">Year Joined Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_prev_club">Previous club(s): </label>
				<div class="col-sm-6">
					<input
						id="member_prev_club"
						v-model.trim="form.member_prev_club"
						type="text"
						class="form-control"
						@input="v$.member_prev_club.$touch()"
					/>
					<span v-if="v$.member_prev_club.required.$invalid" class="error">Previous clubs Field is required</span>
				</div>
			</div>

			<!-- street input -->

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="account_addr_street">Street: </label>
				<div class="col-sm-7">
					<input
						id="account_addr_street"
						v-model.trim="form.account_addr_street"
						type="text"
						class="form-control"
						@input="v$.account_addr_street.$touch()"
					/>
					<span v-if="v$.account_addr_street.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- street ext input -->

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="account_addr_street_ext">Street: </label>
				<div class="col-sm-7">
					<input
						id="account_addr_street_ext"
						v-model.trim="form.account_addr_street_ext"
						type="text"
						class="form-control"
					/>
				</div>
			</div>

			<!-- city input -->

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="account_addr_city">City: </label>
				<div class="col-sm-5">
					<input
						id="account_addr_city"
						v-model.trim="form.account_addr_city"
						type="text"
						class="form-control"
						@input="v$.account_addr_city.$touch()"
					/>
					<span v-if="v$.account_addr_city.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- country input -->

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="account_addr_country">Country: </label>
				<div class="col-sm-4">
					<CountrySelect
						id="account_addr_country"
						v-model="form.account_addr_country"
						top-country="US"
						@update:model-value="v$.account_addr_country.$touch()"
					/>
					<br />
					<span v-if="v$.account_addr_country.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- state / region input -->

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="account_addr_state">Region / State: </label>
				<div class="col-sm-4">
					<RegionSelect
						id="account_addr_state"
						v-model="form.account_addr_state"
						:country="form.account_addr_country"
						@update:model-value="v$.account_addr_state.$touch()"
					/>
					<br />
					<span v-if="v$.account_addr_state.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- postal input -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="account_addr_postal">Postal: </label>
				<div class="col-sm-4">
					<input
						id="account_addr_postal"
						v-model.trim="form.account_addr_postal"
						type="text"
						class="form-control"
						@input="v$.account_addr_postal.$touch()"
					/>
					<span v-if="v$.account_addr_postal.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="member_show_addr">Show address:</label>
				<div class="col-md-3">
					<select id="member_show_addr" v-model="form.member_show_addr" class="form-select">
						<option disabled value="">Yes or No</option>
						<option value="1">Yes</option>
						<option value="0">No</option>
					</select>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="account_addr_phone">Phone: </label>
				<div class="col-md-6">
					<PhoneInput
						:default-phone-number="form.account_addr_phone"
						default-country-code="US"
						@update="setAccount_addr_phone"
					/>
					<span v-if="v$.account_addr_phone.required.$invalid" class="error">Valid Phone Number is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="member_show_phone">Show phone:</label>
				<div class="col-md-3">
					<select id="member_show_phone" v-model="form.member_show_phone" class="form-select">
						<option disabled value="">Yes or No</option>
						<option value="1">Yes</option>
						<option value="0">No</option>
					</select>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="sms_recipient">Text recipient:</label>
				<div class="col-md-3">
					<select id="sms_recipient" v-model="form.sms_recipient" class="form-select">
						<option disabled value="">Yes or No</option>
						<option value="1">Yes</option>
						<option value="0">No</option>
					</select>
				</div>
			</div>

			<!-- Newsletter recipient input-->

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="newsletter_recipient"> Receive Newsletter:</label>
				<div class="col-sm-6">
					<select v-model="form.newsletter_recipient" class="form-select">
						<option disabled value="">Yes or No</option>
						<option value="1">Yes</option>
						<option value="0">No</option>
					</select>
				</div>
			</div>

			<!-- submit  -->
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>
		</form>
		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">Please fill the form correctly.</p>
		<p v-if="submitStatus === 'PENDING'">Submitted...</p>
	</div>
</template>

<script setup>
import moment from 'moment'
import { useVuelidate } from '@vuelidate/core'
import { required, email } from '@vuelidate/validators'
import { accountService } from '~/services'

const route = useRoute()

const id = route.params.id
const form = reactive({
	account_email: '',
	member_firstname: '',
	member_lastname: '',
	account_addr_street: '',
	account_addr_street_ext: '',
	account_addr_city: '',
	account_addr_state: '',
	account_addr_country: '',
	account_addr_postal: '',
	account_addr_phone: '',
	newsletter_recipient: '',
	sms_recipient: '',
	member_year: '',
	member_prev_club: '',
	member_show_addr: '',
	member_show_phone: '',
})
const submitStatus = ref('Ok')
const error = ref('')

const rules = {
	account_email: {
		required,
		email,
	},
	member_firstname: {
		required,
	},
	member_lastname: {
		required,
	},
	account_addr_street: {
		required,
	},
	account_addr_city: {
		required,
	},
	account_addr_state: {
		required,
	},
	account_addr_country: {
		required,
	},
	member_year: {
		required,
	},
	member_prev_club: {
		required,
	},
	account_addr_phone: {
		required,
	},
	account_addr_postal: {
		required,
	},
}
const v$ = useVuelidate(rules, form)

const years = []
const thisyear = parseInt(moment().format('YYYY'))
for (let year = 1966; year <= thisyear; year++) {
	years.push(year)
}

accountService.getOne(id).then((account) => {
	setInfo(account)
})

function dispose(e) {
	if (e === 'submit') {
		handleSubmit()
	} else if (e === 'cancel') {
		returnToList()
	}
}

function setInfo(u) {
	form.account_email = u.account_email
	form.member_firstname = u.member_firstname
	form.member_lastname = u.member_lastname
	form.account_addr_street = u.account_addr_street
	form.account_addr_street_ext = u.account_addr_street_ext
	form.account_addr_city = u.account_addr_city
	form.account_addr_state = u.account_addr_state
	form.account_addr_country = u.account_addr_country
	form.account_addr_postal = u.account_addr_postal
	form.account_addr_phone = u.account_addr_phone
	form.member_year = u.member_year
	form.member_prev_club = u.member_prev_club
	form.member_show_addr = u.member_show_addr
	form.member_show_phone = u.member_show_phone
	form.newsletter_recipient = u.newsletter_recipient
	form.sms_recipient = u.sms_recipient
}

function returnToList() {
	navigateTo('/register/men/thankyou')
}

function setAccount_addr_phone(value) {
	if (value.isValid) {
		form.account_addr_phone = value.e164
	} else {
		form.account_addr_phone = ''
	}
	v$.value.account_addr_phone.$touch()
}

async function handleSubmit() {
	submitStatus.value = ''
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	// do your submit logic here
	submitStatus.value = 'PENDING'

	const {
		account_email,
		member_firstname,
		member_lastname,
		account_addr_street,
		account_addr_street_ext,

		account_addr_city,
		account_addr_state,
		account_addr_country,
		account_addr_postal,
		account_addr_phone,

		member_year,
		member_prev_club,
		member_show_addr,
		member_show_phone,
		newsletter_recipient,

		sms_recipient,
	} = form
	accountService
		.editByMember(
			id,
			account_email,
			member_firstname,
			member_lastname,
			account_addr_street,
			account_addr_street_ext,

			account_addr_city,
			account_addr_state,
			account_addr_country,
			account_addr_postal,
			account_addr_phone,

			member_year,
			member_prev_club,
			member_show_addr,
			member_show_phone,
			newsletter_recipient,

			sms_recipient
		)
		.then((account) => {
			if (!account.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = account.error
			}
		})
}
</script>
