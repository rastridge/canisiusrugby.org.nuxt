<!-- eslint-disable vue/no-v-html -->
<template>
	<div>
		<CommonHeader title="Newsletter Archive" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<!-- Archive list -->
			<div class="row">
				<div class="col-sm-12">
					<JwPagination
						style="margin: 1em"
						class="paging text-center"
						:items="data"
						:page-size="20"
						@change-page="onChangePage"
					/>

					<div class="news-frame">
						<ul class="list-group">
							<li
								v-for="item in pageOfData"
								:key="item.id"
								class="list-group-item list-group-item-action"
								href="#"
								@click.prevent="selectItem(item.id); showModal = true"
							>
								{{ $moment(item.dt).format('YYYY MMM DD') }} -
								<span class="sub-headline">{{ item.title }}</span> &nbsp;&nbsp;
								<span style="font-size: 7px">{{ item.id }}</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>

		<!-- modal -->
		<BModal v-model="showModal" size="xl" centered>
			<template #header>
				<h5>{{ item.newsletter_subject }}</h5>
				<div class="w-50">
					<BButton variant="primary" size="sm" class="float-end" @click="showModal = false">
						Return to Newsletters
					</BButton>
				</div>
			</template>
			<div class="card my-card">
				<h4>{{ $moment(item.newsletter_sent).format('MMM DD YYYY') }}</h4>
				<p v-html="item.newsletter_body_html"></p>
			</div>
			<template #footer>
				<div class="w-100">
					<BButton variant="primary" size="sm" class="float-start" @click="showModal = false">
						Return to Newsletters
					</BButton>
				</div>
			</template>
		</BModal>
	</div>
</template>

<script setup>
import { newsletterService } from '~/services'

useHead({ title: 'Newsletters Archive' })

const item = ref({})
const data = ref(null)
const pageOfData = ref([])
const error = ref('')
const showModal = ref(false)

function onChangePage(pageOfItems) {
	pageOfData.value = pageOfItems
}

function getAll() {
	newsletterService.getAll().then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function getOne(id) {
	newsletterService.getOne(id).then(
		(d) => {
			item.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function selectItem(id) {
	getOne(id)
}

getAll()
</script>
