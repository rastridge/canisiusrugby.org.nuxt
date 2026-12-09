<!-- eslint-disable vue/no-v-html -->
<template>
	<div>
		<CommonHeader title="News Archive" />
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
								@click.prevent="selectItem(item); showModal = true"
							>
								{{ $moment(item.dt).format('YYYY MMM DD') }} -
								<span class="sub-headline">{{ item.title }}</span>
								<br />
								&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{ item.news_synop }} &nbsp;&nbsp;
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
				<h5>{{ item.news_title }}</h5>
				<div class="w-50">
					<BButton variant="primary" size="sm" class="float-end" @click="showModal = false">
						Return to News
					</BButton>
				</div>
			</template>
			<div class="card border-0">
				<h4>
					{{ $moment(item.news_dt).format('MMM DD YYYY') }} -
					{{ item.news_synop }}
				</h4>
				<p v-html="item.news_article"></p>
			</div>
			<template #footer>
				<div class="w-100">
					<BButton variant="primary" size="sm" class="float-start" @click="showModal = false">
						Return to News
					</BButton>
				</div>
			</template>
		</BModal>
	</div>
</template>

<script setup>
import { newsService } from '~/services'

useHead({ title: 'News Archive' })

const item = ref({})
const data = ref(null)
const pageOfData = ref([])
const error = ref('')
const showModal = ref(false)

function onChangePage(pageOfItems) {
	pageOfData.value = pageOfItems
}

function getAll() {
	newsService.getAll().then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function getOne(id) {
	newsService.getOne(id).then(
		(d) => {
			item.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function selectItem(selected) {
	getOne(selected.id)
}

getAll()
</script>

<style lang="scss" scoped>
.my-card {
	border: none;
}
</style>
