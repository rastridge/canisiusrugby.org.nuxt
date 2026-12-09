<template>
	<div>
		<CommonHeader title="Sponsors" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<!-- sponsor list -->
			<div class="row">
				<div class="col-sm-12">
					<JwPagination
						style="margin: 1em"
						class="paging text-center"
						:items="data"
						:page-size="20"
						@change-page="onChangePage"
					/>

					<p class="sub-headline">Click on the ad for complete information</p>
					<div class="news-frame">
						<ul class="list-group">
							<li
								v-for="item in pageOfData"
								:key="item.id"
								class="list-group-item list-group-item-action"
								href="#"
								@click.prevent="selectItem(item)"
							>
								<span class="sub-headline">{{ item.ad_client_contact }} {{ item.ad_client_name }}</span>
								<br />
								<img :src="item.ad_image_path" width="100%" />
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>

		<!-- modal -->
		<BModal v-model="showModal" size="sm" centered no-footer :title="item.ad_client_name">
			<div>
				<p>{{ item.ad_client_contact }}</p>
				<p>{{ item.ad_client_email }}</p>
				<p>{{ item.ad_client_phone }}</p>
				<p>
					<a :href="item.ad_client_website">{{ item.ad_client_website }}</a>
				</p>
			</div>
		</BModal>
	</div>
</template>

<script setup>
import { sponsorService } from '~/services'

useHead({ title: 'Sponsors' })

const item = ref({})
const data = ref(null)
const pageOfData = ref([])
const error = ref('')
const showModal = ref(false)

function onChangePage(pageOfItems) {
	pageOfData.value = pageOfItems
}

function getAllCurrent() {
	sponsorService.getAllCurrent().then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function getOne(id) {
	sponsorService.getOne(id).then(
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
	showModal.value = true
}

getAllCurrent()
</script>

<style lang="scss" scoped></style>
