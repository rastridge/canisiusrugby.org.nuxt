<template>
	<div>
		<CommonHeader title="Videos" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<!-- video list -->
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
								@click.prevent="selectItem(item)"
							>
								{{ $moment(item.video_event_dt).format('MMM DD YYYY') }} -
								<span class="sub-headline">{{ item.video_title }}</span>
								<br />
								&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{ item.video_synop }}
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
		<!-- modal -->
		<BModal v-model="showVideo" size="xl" centered no-footer lazy unmount-lazy :title="item.video_title">
			<div>
				<!-- YoutubeEmbed renders its own ratio ratio-16x9 wrapper -->
				<YoutubeEmbed :player-vars="{ autoplay: 1 }" :video-id="video_url" />
			</div>
		</BModal>
	</div>
</template>

<script setup>
import { videoService } from '~/services'

useHead({ title: 'Videos' })

const item = ref({})
const data = ref(null)
const pageOfData = ref([])
const error = ref('')
const video_url = ref('')
const showVideo = ref(false)

function onChangePage(pageOfItems) {
	pageOfData.value = pageOfItems
}

videoService.getAll().then(
	(d) => {
		data.value = d
	},
	(err) => {
		error.value = err
	}
)

function getOne(id) {
	videoService.getOne(id).then(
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
	video_url.value = getIdFromURL(selected.video_url)
	showVideo.value = true
}
</script>

<style lang="scss" scoped></style>
