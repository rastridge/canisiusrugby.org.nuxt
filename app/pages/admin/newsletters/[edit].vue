<template>
	<div>
		<AdminHeader title="Edit Newsletter" />
		<p v-if="submitStatus === 'ERROR'" class="error">
			{{ error || "Please fill the form correctly." }}
		</p>
		<p v-if="submitStatus === 'PENDING'">Submitted...</p>

		<!-- facebook -->
		<div class="mb-3">
			<div class="col-sm-6 col-md-8">
				<button class="btn btn-warning">
					<ShareNetwork
						network="facebook"
						title="Buffalo Rugby on Facebook"
						:url="newsletterUrl"
						:quote="form.subject"
					>
						<i class="fab fah fa-lg fa-facebook"></i>
						<span>Share on Facebook</span>
					</ShareNetwork>
				</button>
			</div>
		</div>

		<!-- Info -->
		<div class="mb-3">
			<div class="col-sm-offset-2 col-sm-4">
				<div class="info-frame">
					Sent Time {{ $moment(sent).format("MMM DD YYYY HH:mm a") }}<br />
					Sent Count {{ recp_cnt }}<br />
					Opened Count {{ opened_cnt }}<br />
				</div>
			</div>
		</div>

		<!-- submit -->
		<form class="form-horizontal">
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>

			<!-- Recipient type input-->
			<div class="mb-3">
				<label
					class="col-sm-2 col-form-label"
					for="newsletter_recipient_type_id"
				>
					Recipient type:</label
				>
				<div class="col-sm-6">
					<BFormSelect
						v-model="form.newsletter_recipient_type_id"
						:options="recipientTypes"
						class="mb-3"
						value-field="newsletter_recipient_type_id"
						text-field="newsletter_recipient_type"
						disabled-field="notEnabled"
						@update:model-value="v$.newsletter_recipient_type_id.$touch()"
					/>

					<p>
						<span
							v-if="v$.newsletter_recipient_type_id.required.$invalid"
							class="error"
							>Field is required</span
						>
					</p>
				</div>
			</div>

			<!-- Newsletter subject input-->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="subject">Subject: </label>
				<div class="col-sm-8">
					<input
						id="subject"
						v-model.trim="form.subject"
						type="text"
						class="form-control"
						@input="v$.subject.$touch()"
					/>
					<span v-if="v$.subject.required.$invalid" class="error"
						>Field is required</span
					>
				</div>
			</div>

			<!-- Newsletter body_html input with Quill -->
			<div class="mb-3">
				<label class="col-sm-2 col-form-label" for="body_html"
					>Newsletter Body:
				</label>
				<div class="col-sm-10">
					<ImageInstructions />
					<RichEditor
						v-model="form.body_html"
						use-custom-image-handler
						@image-added="handleImageAdded"
						@change="v$.body_html.$touch()"
					/>
					<span v-if="v$.body_html.required.$invalid" class="error"
						>Field is required</span
					>
				</div>
			</div>

			<!-- Newsletter body_html inspect-->
			<div class="mb-3">
				<label class="col-sm- col-form-label">Inspect Body HTML: </label>
				<div class="col-sm-8">
					<textarea
						v-model="form.body_html"
						class="form-control"
						rows="5"
						disabled
					></textarea>
				</div>
			</div>

			<!-- Submit -->
			<div class="mb-3">
				<div class="col-sm-6 col-md-8">
					<SubmitCancel :submitstatus="submitStatus" @dispose="dispose" />
				</div>
			</div>
		</form>

		<p v-if="submitStatus === 'ERROR'" class="error">
			{{ error || "Please fill the form correctly." }}
		</p>
		<p v-if="submitStatus === 'PENDING'">Submitted...</p>

		<!-- upload progress -->
		<BModal
			v-model="showProgress"
			size="sm"
			centered
			no-footer
			title="File processing"
		>
			<BProgress
				:value="uploadPercentage"
				:max="100"
				show-progress
				variant="warning"
			/>
		</BModal>

		<!-- local file -->
		<BModal v-model="showLocalFile" size="xl" centered>
			<template #header>
				<h5>Select file from your computer</h5>
			</template>
			<div class="card border-0">
				<input
					id="filepath"
					ref="fileInput"
					class="form-control"
					name="filepath"
					type="file"
					@change="handleLocalFile"
				/>
			</div>
			<template #footer>
				<BButton variant="primary" size="sm" @click="showLocalFile = false"
					>Done</BButton
				>
				<BButton variant="secondary" size="sm" @click="showLocalFile = false"
					>Cancel</BButton
				>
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
				<BButton variant="primary" size="sm" @click="showImageUrl = false"
					>Done</BButton
				>
				<BButton variant="secondary" size="sm" @click="showImageUrl = false"
					>Cancel</BButton
				>
			</template>
		</BModal>
	</div>
</template>

<script setup>
import { useVuelidate } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import { newsletterService, accountService, imageService } from "~/services";

definePageMeta({ layout: "admin" });

const route = useRoute();
const dialog = useDialog();
const auth = useAuthStore();

const id = ref(route.params.edit);
// SITE_URL from config.json is no longer available client-side; use this site's origin
const newsletterUrl =
	`${useRuntimeConfig().public.siteUrl}/archive/newsletters/page/` +
	route.params.edit;
const accounts = ref(null);
const form = reactive({
	newsletter_recipient_type_id: "",
	subject: "",
	body_html: "",
});
const admin_user_id = ref("");
const body_text = "plain text";
const sent = ref("");
const send_complete = "";
const send_status = "";
const recp_cnt = ref(0);
const opened_cnt = ref(0);
const recipientTypes = ref(null);
const submitStatus = ref("Ok");
const error = ref("");

const rules = {
	subject: { required },
	body_html: { required },
	newsletter_recipient_type_id: { required },
};
const v$ = useVuelidate(rules, form);

newsletterService.getRecipientTypes().then((recipienttypes) => {
	recipientTypes.value = recipienttypes;
});
newsletterService.getOne(id.value).then((newsletter) => {
	setNewsletterInfo(newsletter);
});
getAllAccounts();
admin_user_id.value = auth.user.admin_user_id;

function dispose(e) {
	if (e === "submit") handleSubmit();
	else if (e === "cancel") returnToList();
}

function getAllAccounts() {
	accountService.getAll().then(
		(accts) => {
			accounts.value = accts;
		},
		(err) => {
			error.value = err;
		},
	);
}

function setNewsletterInfo(u) {
	id.value = u.newsletter_id;
	form.newsletter_recipient_type_id = u.newsletter_recipient_type_id;
	admin_user_id.value = u.admin_user_id;
	form.subject = u.newsletter_subject;
	form.body_html = u.newsletter_body_html;
	sent.value = u.newsletter_sent;
	recp_cnt.value = u.newsletter_recp_cnt;
	opened_cnt.value = u.newsletter_opened_cnt;
}

function returnToList() {
	navigateTo("/admin/newsletters");
}

// ---- image insertion into the editor ----
const showProgress = ref(false);
const showLocalFile = ref(false);
const showImageUrl = ref(false);
const uploadPercentage = ref(0);
const imageurl = ref("");
const fileInput = ref(null);
let editor = null;
let cursorLocation = 0;

function handleImageAdded(quill, cursor) {
	editor = quill;
	cursorLocation = cursor;
	dialog.show({
		title: "Where will the image come from?",
		buttons: [
			{
				title: "My Computer",
				handler: () => {
					dialog.hide();
					showLocalFile.value = true;
				},
			},
			{
				title: "The Web",
				default: true,
				handler: () => {
					dialog.hide();
					showImageUrl.value = true;
				},
			},
			{
				title: "Cancel",
				handler: () => {
					submitStatus.value = "";
					dialog.hide();
				},
			},
		],
	});
}

function handleLocalFile() {
	showLocalFile.value = false;
	const file = fileInput.value.files[0];
	if (!file) return;
	uploadPercentage.value = 0;
	showProgress.value = true;
	imageService
		.setNewsImage(file)
		.then((result) => {
			editor.insertEmbed(cursorLocation, "image", result.imageUrl);
		})
		.catch((err) => {
			error.value = err;
		})
		.finally(() => {
			uploadPercentage.value = 100;
			showProgress.value = false;
		});
}

function handleExternalFile() {
	editor.insertEmbed(cursorLocation, "image", imageurl.value);
}

async function handleSubmit() {
	submitStatus.value = "";
	if (!(await v$.value.$validate())) {
		submitStatus.value = "ERROR";
		return;
	}
	submitStatus.value = "PENDING";
	openSendModal();
}

function openSendModal() {
	dialog.show({
		title: "Do you want to send now or later?",
		buttons: [
			{
				title: "Save and Send Now",
				handler: () => {
					dialog.hide();
					editNewsletter("sendNow");
				},
			},
			{
				title: "Save and Send Later",
				default: true,
				handler: () => {
					dialog.hide();
					editNewsletter("sendLater");
				},
			},
			{
				title: "Cancel",
				handler: () => {
					submitStatus.value = "";
					dialog.hide();
				},
			},
		],
	});
}

function editNewsletter(send) {
	const { newsletter_recipient_type_id, subject, body_html } = form;
	newsletterService
		.editOne(
			id.value,
			newsletter_recipient_type_id,
			admin_user_id.value,
			subject,
			body_text,
			body_html,
			sent.value,
			send,
			send_complete,
			send_status,
		)
		.then((newsletter) => {
			if (!newsletter.error) {
				if (send === "sendNow") {
					sendNewsletter();
				} else {
					returnToList();
				}
			} else {
				submitStatus.value = "ERROR";
				error.value = newsletter.error;
			}
		})
		.catch((err) => {
			submitStatus.value = "ERROR";
			error.value = err?.message ?? err;
		});
}

function sendNewsletter() {
	/* function  filterItems - only send newsletter to Status = 1 Deleted = 0 recipient = 1 and ingroup */
	function filterItems(accounts, recipient_type_id) {
		function newsletterMembertypeSet(id) {
			id = parseInt(id);
			let set = [];
			if (id === 1) {
				// All
				set = [2, 3, 5, 6];
			} else if (id === 2) {
				// active
				set = [2];
			} else if (id === 3) {
				// alumni
				set = [3];
			} else if (id === 4) {
				// sponsor
				set = [4];
			} else if (id === 5) {
				// special
				set = [5];
			} else if (id === 6) {
				// development
				set = [6];
			} else if (id === 7) {
				// locals in zipcode 14???
				set = [7];
				// const filter = " in (3,6) AND account_addr_postal like '14%' "
			} else if (id === 9) {
				// pending
				set = [9];
			} else if (id === 10) {
				// other
				set = [10];
			} else if (id === 11) {
				// flag
				set = [11];
			} else if (id === 13) {
				// testing
				set = [13];
			}
			return set;
		}

		let in_member_type_set = false;
		const memberset = newsletterMembertypeSet(recipient_type_id);
		const temp1 = accounts.filter(function (el) {
			in_member_type_set = memberset.includes(el.member_type_id);
			return el.status && el.newsletter_recipient && in_member_type_set;
		});

		// member_type2_id 4 is sponsor
		let temp2 = [];
		// eslint-disable-next-line eqeqeq
		if (recipient_type_id == "4") {
			temp2 = accounts.filter(function (el) {
				return (
					// eslint-disable-next-line eqeqeq
					el.status && el.newsletter_recipient && el.member_type2_id == "4"
				);
			});
		}
		return temp1.concat(temp2);
	}
	const filteredAccounts = filterItems(
		accounts.value,
		form.newsletter_recipient_type_id,
	);

	const { subject, body_html } = form;
	newsletterService
		.sendNewsletter(id.value, subject, body_html, filteredAccounts)
		.then((newsletter) => {
			if (!newsletter.error) {
				returnToList();
			} else {
				submitStatus.value = "ERROR";
				error.value = newsletter.error;
			}
		})
		.catch((err) => {
			submitStatus.value = "ERROR";
			error.value = err?.message ?? err;
		});
}
</script>

<style lang="scss" scoped>
.quillWrapper {
	background-color: rgb(255, 255, 255);
	color: rgb(0, 0, 0);
}
</style>
