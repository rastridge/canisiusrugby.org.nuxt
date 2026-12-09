<template>
	<div class="add">
		<AdminHeader title="Accounts / Men Edit" />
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
						class="mb-3"
						value-field="yr"
						text-field="yr"
						disabled-field="notEnabled"
					/>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_nickname">Nickname: </label>
				<div class="col-sm-5">
					<input id="member_nickname" v-model.trim="form.member_nickname" type="text" class="form-control" />
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_position">Position(s): </label>
				<div class="col-sm-5">
					<input id="member_position" v-model.trim="form.member_position" type="text" class="form-control" />
				</div>
			</div>

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_prev_club">Previous club(s): </label>
				<div class="col-sm-6">
					<input id="member_prev_club" v-model.trim="form.member_prev_club" type="text" class="form-control" />
				</div>
			</div>

			<!-- reset password -->

			<div class="form-check">
				<div class="col-sm-4">
					<input id="reset" v-model="reset" type="checkbox" class="form-check-input" />
					<label class="form-check-label" for="reset">Change password</label>
				</div>
			</div>
			<br />

			<!-- Password input-->
			<div v-if="reset">
				<div class="mb-3">
					<label class="col-sm-4 col-form-label" for="account_remind">Password: </label>
					<div class="col-sm-4">
						<input
							id="account_remind"
							v-model.trim="form.account_remind"
							type="password"
							class="form-control"
							@input="v$.account_remind.$touch()"
						/>
						<span v-if="v$.account_remind.requiredIf.$invalid" class="error">Field is required</span>
						<br />
						<span v-if="v$.account_remind.minLength.$invalid" class="error"
							>Password must have at least {{ v$.account_remind.minLength.$params.min }} letters.</span
						>
					</div>
				</div>

				<!-- SameAs Password input-->
				<div class="mb-3">
					<label class="col-sm-4 col-form-label" for="repeatPass">Repeat Password: </label>
					<div class="col-sm-4">
						<input
							id="repeatPass"
							v-model.trim="form.repeatPass"
							type="password"
							class="form-control"
							@input="v$.repeatPass.$touch()"
						/>
						<span v-if="v$.repeatPass.samePass.$invalid" class="error">Passwords do not match</span>
					</div>
				</div>
			</div>

			<!-- Member type input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_type_id"> Member type:</label>
				<div class="col-sm-4">
					<BFormSelect
						v-model="form.member_type_id"
						:options="memberTypes"
						class="mb-3"
						value-field="member_type_id"
						text-field="member_type"
						disabled-field="notEnabled"
						@update:model-value="v$.member_type_id.$touch()"
					/>
					<span v-if="v$.member_type_id.required.$invalid" class="error">Field is required</span>
				</div>
			</div>

			<!-- Member type2 input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_type2_id"> Member type 2:</label>
				<div class="col-sm-4">
					<BFormSelect
						v-model="form.member_type2_id"
						:options="memberTypes"
						class="mb-3"
						value-field="member_type_id"
						text-field="member_type"
						disabled-field="notEnabled"
					/>
				</div>
			</div>

			<!-- Member admin type input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_admin_type_id"> Admin Role:</label>
				<div class="col-sm-4">
					<BFormSelect
						v-model="form.member_admin_type_id"
						:options="memberAdminTypes"
						value-field="member_admin_type_id"
						text-field="member_admin_type"
						disabled-field="notEnabled"
					/>
				</div>
			</div>

			<!-- Member admin type2 input-->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_admin_type2_id"> 2nd Admin Role:</label>
				<div class="col-sm-4">
					<BFormSelect
						v-model="form.member_admin_type2_id"
						:options="memberAdminTypes"
						value-field="member_admin_type_id"
						text-field="member_admin_type"
						disabled-field="notEnabled"
					/>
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
				<label class="col-sm-4 col-form-label" for="account_addr_street_ext">Street Ext: </label>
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

			<!-- phone input -->
			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="account_addr_phone">Phone: </label>
				<div class="col-md-6">
					<PhoneInput :default-phone-number="form.account_addr_phone" @update="setAccount_addr_phone" />
					<span v-if="v$.account_addr_phone.required.$invalid" class="error">Valid Phone Number is required</span>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="member_show_phone">Show phone:</label>
				<div class="col-md-3">
					<select id="member_show_phone" v-model="form.member_show_phone" class="form-select">
						<option value="1">Yes</option>
						<option value="0">No</option>
					</select>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="member_show_addr">Show address:</label>
				<div class="col-md-3">
					<select id="member_show_addr" v-model="form.member_show_addr" class="form-select">
						<option value="1">Yes</option>
						<option value="0">No</option>
					</select>
				</div>
			</div>

			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="sms_recipient">Text recipient:</label>
				<div class="col-md-3">
					<select id="sms_recipient" v-model="form.sms_recipient" class="form-select">
						<option value="1">Yes</option>
						<option value="0">No</option>
					</select>
				</div>
			</div>

			<div class="col-sm-4">
				<div class="info-frame">
					Last Text Delivered:
					{{ $moment(account_textmsg_opening).format('YYYY-MM-DD h:mm a') }}
				</div>
			</div>

			<!-- Newsletter recipient input-->
			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="newsletter_recipient"> Receive Newsletter:</label>
				<div class="col-md-3">
					<select v-model="form.newsletter_recipient" class="form-select">
						<option value="1">Yes</option>
						<option value="0">No</option>
					</select>
				</div>
			</div>

			<div class="col-sm-4">
				<div class="info-frame">
					Last Newsletter Opening:
					{{ $moment(account_email_opening).format('YYYY-MM-DD h:mm a') }}
				</div>
			</div>

			<!-- Mail recipient input-->
			<div class="mb-3">
				<label class="col-md-3 col-form-label" for="mail_recipient"> Receive mail:</label>
				<div class="col-md-3">
					<select v-model="form.mail_recipient" class="form-select">
						<option value="1">Yes</option>
						<option value="0">No</option>
					</select>
				</div>
			</div>

			<!-- wall of fame year -->

			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="member_wall_of_fame_year">Wall of Fame Year: </label>
				<div class="col-sm-4">
					<BFormSelect
						id="member_wall_of_fame_year"
						v-model="form.member_wall_of_fame_year"
						:options="years"
						disabled-field="notEnabled"
					/>
				</div>
			</div>

			<!-- image file upload -->
			<div class="mb-3">
				<label class="col-sm-4 col-form-label" for="filepath">Image file (not required)</label>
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
					<input id="member_pic_path" name="member_pic_path" type="hidden" />
					<p>
						Current file {{ form.member_pic_path }}
						<img :src="form.member_pic_path" />
					</p>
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
import { required, email, minLength, sameAs, requiredIf } from '@vuelidate/validators'
import moment from 'moment'
import { accountService, imageService } from '~/services'

definePageMeta({ layout: 'admin' })

const route = useRoute()

const id = ref(route.params.edit)
const form = reactive({
	account_email: '',
	account_remind: '',
	repeatPass: '',
	member_firstname: '',
	member_lastname: '',
	member_nickname: '',
	member_position: '',
	member_prev_club: '',
	member_year: '',
	account_addr_street: '',
	account_addr_street_ext: '',
	account_addr_city: '',
	account_addr_state: '',
	account_addr_country: '',
	account_addr_postal: '',
	account_addr_phone: '',
	member_show_phone: '',
	member_show_addr: '',
	newsletter_recipient: '',
	mail_recipient: '',
	sms_recipient: '',
	member_wall_of_fame_year: '',
	member_pic_path: '',
	member_type_id: '',
	member_type2_id: '',
	member_admin_type_id: '',
	member_admin_type2_id: '',
})
const account_email_opening = ref('')
const account_textmsg_opening = ref('')

const file = ref(null)
const years = ref([])
const memberTypes = ref([])
const memberAdminTypes = ref([])
const reset = ref(false)
const submitStatus = ref('Ok')
const error = ref('')

const rules = {
	account_email: { required, email },
	member_firstname: { required },
	member_lastname: { required },
	account_addr_street: { required },
	account_addr_city: { required },
	account_addr_state: { required },
	account_addr_country: { required },
	account_addr_phone: { required },
	account_addr_postal: { required },
	account_remind: {
		requiredIf: requiredIf(() => reset.value),
		minLength: minLength(8),
	},
	repeatPass: {
		samePass: sameAs(computed(() => form.account_remind)),
	},
	newsletter_recipient: { required },
	mail_recipient: { required },
	member_type_id: { required },
}
const v$ = useVuelidate(rules, form)

accountService.getOne(id.value).then((account) => {
	setInfo(account)
})
accountService.getMemberTypes().then((membertypes) => {
	memberTypes.value = membertypes
})
accountService.getMemberAdminTypes().then((memberadmintypes) => {
	memberAdminTypes.value = memberadmintypes
})
createYears()

function handleFileUpload() {
	const f = file.value.files[0]
	imageService.getWofImage(f).then(
		(url) => {
			form.member_pic_path = url.imageUrl
		},
		(err) => {
			error.value = err
		}
	)
}

function createYears() {
	const list = []
	const thisyear = parseInt(moment().format('YYYY'))
	for (let year = 1966; year <= thisyear; year++) {
		list.push(year)
	}
	years.value = list
}

function dispose(e) {
	if (e === 'submit') handleSubmit()
	else if (e === 'cancel') returnToList()
}

function setInfo(u) {
	form.member_firstname = u.member_firstname
	form.member_lastname = u.member_lastname
	form.account_email = u.account_email
	account_email_opening.value = u.account_email_opening
	account_textmsg_opening.value = u.account_textmsg_opening
	form.member_year = u.member_year
	form.member_nickname = u.member_nickname
	form.member_position = u.member_position
	form.member_prev_club = u.member_prev_club
	form.account_addr_street = u.account_addr_street
	form.account_addr_street_ext = u.account_addr_street_ext
	form.account_addr_city = u.account_addr_city
	form.account_addr_state = u.account_addr_state
	form.account_addr_country = u.account_addr_country
	form.account_addr_postal = u.account_addr_postal
	form.account_addr_phone = u.account_addr_phone
	form.member_show_phone = u.member_show_phone
	form.member_show_addr = u.member_show_addr
	form.newsletter_recipient = u.newsletter_recipient
	form.mail_recipient = u.mail_recipient
	form.sms_recipient = u.sms_recipient
	form.member_pic_path = u.member_pic_path
	form.member_wall_of_fame_year = u.member_wall_of_fame_year

	form.member_type_id = u.member_type_id
	form.member_type2_id = u.member_type2_id
	form.member_admin_type_id = u.member_admin_type_id
	form.member_admin_type2_id = u.member_admin_type2_id
}

function returnToList() {
	navigateTo('/admin/accounts/men')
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
	submitStatus.value = 'PENDING'
	const {
		account_email,
		account_remind,
		member_firstname,
		member_lastname,
		member_year,
		member_nickname,
		member_position,
		member_prev_club,
		account_addr_street,
		account_addr_street_ext,
		account_addr_city,
		account_addr_state,
		account_addr_country,
		account_addr_postal,
		account_addr_phone,
		member_show_addr,
		member_show_phone,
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
		.editOne(
			account_email,
			account_remind,
			member_firstname,
			member_lastname,
			member_year,
			member_nickname,
			member_position,
			member_prev_club,
			account_addr_street,
			account_addr_street_ext,
			account_addr_city,
			account_addr_state,
			account_addr_country,
			account_addr_postal,
			account_addr_phone,
			member_show_addr,
			member_show_phone,
			newsletter_recipient,
			mail_recipient,
			sms_recipient,
			member_pic_path,
			member_wall_of_fame_year,
			member_type_id,
			member_type2_id,
			member_admin_type_id,
			member_admin_type2_id,
			id.value
		)
		.then((account) => {
			if (!account?.error) {
				returnToList()
			} else {
				submitStatus.value = 'ERROR'
				error.value = account.error
			}
		})
}
</script>
