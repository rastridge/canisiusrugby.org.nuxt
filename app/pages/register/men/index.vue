<template>
	<div class="add">
		<CommonHeader title="Register" />

		<!-- Modal -->
		<BModal v-model="showInfo" button-size="sm">
			<template #header>
				<h3>Thank you for considering the Canisius College Rugby Club</h3>
				<div class="w-100">
					<BButton variant="primary" size="sm" class="float-end" @click="showInfo = false"> Close </BButton>
				</div>
			</template>
			<p>
				Registering is an expression of interest in being informed of the club activities and does not imply any
				commitment financially or otherwise. Just come to practice and see if we're right for you.
			</p>

			<p>To be a full time member eligible to play in sanctioned USA Rugby competitions you will be required to:</p>
			<ul>
				<li>Become a member of USA Rugby $</li>
				<li>Practice 2 hours twice a week</li>
				<li>Have the ability to play on weekends to travel to away games</li>
			</ul>
			<p>We love our sport. We take our preparation seriously and play hard. Join us.</p>
			<p>
				<NuxtLink :to="'/schedule/'"> See current schedule </NuxtLink>
			</p>
			<template #footer>
				<div class="w-100">
					<BButton variant="primary" size="sm" class="float-end" @click="showInfo = false"> Close </BButton>
				</div>
			</template>
		</BModal>

		<p v-if="submitStatus === 'ERROR'" :class="{ error: submitStatus === 'ERROR' }">Please fill the form correctly.</p>
		<form class="form">
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- prove yur a human -->
			<div class="mb-3">
				<label class="col-form-label col-sm-6" for="human">Prove you are a human. How much is 3 x 5 ?</label>
				<div class="col-sm-3">
					<input id="human" v-model.trim="form.human" class="form-control" @input="v$.human.$touch()" />
					<span v-if="v$.human.required.$invalid" class="error">Field is required</span>
					<br />
					<span v-if="v$.human.between.$invalid" class="error">Bad math</span>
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
				<label class="col-sm-4 col-form-label" for="member_nickname">Nickname: </label>
				<div class="col-sm-5">
					<input id="member_nickname" v-model.trim="form.member_nickname" type="text" class="form-control" />
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_position">Position(s)?: </label>
				<div class="col-sm-5">
					<input id="member_position" v-model.trim="form.member_position" type="text" class="form-control" />
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_prev_club">Previous club(s)?: </label>
				<div class="col-sm-6">
					<input id="member_prev_club" v-model.trim="form.member_prev_club" type="text" class="form-control" />
					<!-- <span v-if="v$.member_prev_club.required.$invalid" class="error"
						>Previous clubs Field is required</span> -->
				</div>
			</div>

			<!-- street input -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="account_addr_street">Street: </label>
				<div class="col-sm-6">
					<input
						id="account_addr_street"
						v-model.trim="form.account_addr_street"
						type="text"
						class="form-control"
						@input="v$.account_addr_street.$touch()"
					/>
					<span v-if="v$.account_addr_street.required.$invalid" class="error">Street Field is required</span>
				</div>
			</div>

			<!-- street ext input -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="account_addr_street_ext">Street Extension: </label>
				<div class="col-sm-5">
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
				<div class="col-sm-6">
					<input
						id="account_addr_city"
						v-model.trim="form.account_addr_city"
						type="text"
						class="form-control"
						@input="v$.account_addr_city.$touch()"
					/>
					<span v-if="v$.account_addr_city.required.$invalid" class="error">Street Field is required</span>
				</div>
			</div>

			<!-- country input -->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="account_addr_country">Country: </label>
				<div class="col-sm-6">
					<CountrySelect
						id="account_addr_country"
						v-model="form.account_addr_country"
						top-country="US"
						@update:model-value="v$.account_addr_country.$touch()"
					/>
					<span v-if="v$.account_addr_country.required.$invalid" class="error">Country Field is required</span>
				</div>
			</div>

			<!-- state / region input -->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="account_addr_state">Region / State: </label>
				<div class="col-sm-6">
					<RegionSelect
						id="account_addr_state"
						v-model="form.account_addr_state"
						:country="form.account_addr_country"
						@update:model-value="v$.account_addr_state.$touch()"
					/>
					<span v-if="v$.account_addr_state.required.$invalid" class="error">Region / State Field is required</span>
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
					<span v-if="v$.account_addr_postal.minLength.$invalid" class="error"
						>Postal must have at least {{ v$.account_addr_postal.minLength.$params.min }} letters.</span
					>
				</div>
			</div>
			<!-- phone input -->
			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="account_addr_phone">Phone: </label>
				<div class="col-md-6">
					<PhoneInput default-phone-number="" default-country-code="US" @update="setAccount_addr_phone" />
					<span v-if="v$.account_addr_phone.required.$invalid" class="error">Valid Phone Number is required</span>
				</div>
			</div>

			<!-- show phone -->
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

			<!-- show address -->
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

			<!-- sms recip -->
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
				<label class="col-md-3 col-form-label" for="newsletter_recipient"> Receive Newsletter:</label>
				<div class="col-md-3">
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
import { useVuelidate } from '@vuelidate/core'
import { required, email, minLength, between } from '@vuelidate/validators'
import moment from 'moment'
import { accountService } from '~/services'

useHead({ title: 'Registration' })

const form = reactive({
	account_email: '',
	account_remind: '',
	repeatPass: '',
	member_firstname: '',
	member_lastname: '',
	member_nickname: '',

	member_position: '',
	member_prev_club: '',
	member_year: moment().format('YYYY'),
	account_addr_street: '',
	account_addr_street_ext: '',

	account_addr_city: '',
	account_addr_state: '',
	account_addr_country: '',
	account_addr_postal: '',
	account_addr_phone: '',

	member_show_phone: '1',
	member_show_addr: '1',
	newsletter_recipient: '1',
	mail_recipient: '0',
	sms_recipient: '1',
	member_pic_path: '',

	member_wall_of_fame_year: '',
	member_type_id: '9',
	member_type2_id: '',
	member_admin_type_id: '0',
	member_admin_type2_id: '0',

	human: '',
})
const submitStatus = ref('')
const error = ref('')
const showInfo = ref(false)

const rules = {
	human: {
		required,
		between: between(14, 16),
	},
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
	account_addr_phone: {
		required,
	},
	account_addr_postal: {
		required,
		minLength: minLength(5),
	},
}
const v$ = useVuelidate(rules, form)

onMounted(() => {
	showInfo.value = true
})

function dispose(e) {
	if (e === 'submit') {
		handleSubmit()
	} else if (e === 'cancel') {
		navigateTo('/news')
	}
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
	if (!(await v$.value.$validate())) {
		submitStatus.value = 'ERROR'
		return
	}
	// do your submit logic here
	submitStatus.value = 'PENDING'
	const {
		account_email,
		account_remind,
		member_firstname,
		member_lastname,
		member_nickname,
		member_position,
		member_prev_club,
		member_year,
		account_addr_street,
		account_addr_street_ext,
		account_addr_city,
		account_addr_state,
		account_addr_country,
		account_addr_postal,
		account_addr_phone,

		member_show_phone,
		member_show_addr,
		newsletter_recipient,
		mail_recipient,
		sms_recipient,
		member_pic_path,

		member_wall_of_fame_year,
		member_type_id,
		member_type2_id,
		member_admin_type_id,
		member_admin_type2_id,
	} = form
	accountService
		.addOneByRegister(
			account_email,
			account_remind,
			member_firstname,
			member_lastname,
			member_nickname,

			member_position,
			member_prev_club,
			member_year,
			account_addr_street,
			account_addr_street_ext,

			account_addr_city,
			account_addr_state,
			account_addr_country,
			account_addr_postal,
			account_addr_phone,

			member_show_phone,
			member_show_addr,
			newsletter_recipient,
			mail_recipient,
			sms_recipient,
			member_pic_path,

			member_wall_of_fame_year,
			member_type_id,
			member_type2_id,
			member_admin_type_id,
			member_admin_type2_id
		)
		.then((account) => {
			if (!account.error) {
				submitStatus.value = 'OK'
				navigateTo('/register/ack')
			} else {
				submitStatus.value = 'ERROR'
				error.value = account.error
				navigateTo('/register/men')
			}
		})
}
</script>
