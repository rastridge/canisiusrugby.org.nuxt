<template>
	<div>
		<CommonHeader title="Virtual Clubhouse" />

		<div class="text-center">
			<p>Click on a item</p>
			<p>
				<BButton @click="returnToList()"> Return to Main Room </BButton>
			</p>
		</div>

		<div class="bg">
			<div v-for="item in filteredData" :key="item.id" class="card my-card">
				<a
					href="#"
					@click.prevent="selectItem(item); showModal = true"
				>
					<img :src="item.clubhouse_filepath" class="card-img-top" alt="..." />
					<div class="card-body">
						<h5 class="card-title caption">{{ item.clubhouse_title }}</h5>
					</div>
				</a>
			</div>
		</div>

		<!--  modal template -->
		<BModal id="modal-1" v-model="showModal" size="lg" centered no-footer :title="selectedItem.clubhouse_title">
			<div style="text-align: center">
				<h5 class="my-4">Held by {{ selectedItem.clubhouse_owner }}</h5>
				<img :src="selectedItem.clubhouse_filepath" alt="" width="100%" />
				<h5 class="my-4">{{ selectedItem.clubhouse_description }}</h5>
			</div>
		</BModal>

		<!--  modal template -->
	</div>
</template>

<script setup>
import { clubhouseService } from '~/services'

useHead({ title: 'Virtual Clubhouse' })

const route = useRoute()
const clubhouse_category = route.params.rooms
const data = ref(null)
const selectedItem = ref({})
const error = ref('')
const showModal = ref(false)

// data is null until the service resolves; render nothing until then
const filteredData = computed(() => (data.value || []).filter((d) => d.clubhouse_category === clubhouse_category))

function returnToList() {
	navigateTo('/clubhouse')
}

function getAll() {
	clubhouseService.getAll().then(
		(d) => {
			data.value = d
		},
		(err) => {
			error.value = err
		}
	)
}

function selectItem(item) {
	selectedItem.value = item
}

getAll()
</script>

<style lang="scss" scoped>
.my-card {
	background: transparent;
	margin: 1rem;
	display: inline-block;
	max-width: 20rem;
}
.bg {
	background-image: url('/_img/_backgrounds/wood_clubhouse.jpg');
	/* Center and scale the image nicely */
	background-position: center;
	background-repeat: no-repeat;
	background-size: cover;
	padding: 2em;
}
.caption {
	background-image: url('/_img/_backgrounds/bronze.jpg');
	/* Center and scale the image nicely */
	background-position: center;
	background-repeat: no-repeat;
	background-size: cover;
	text-align: center;
	padding: 0.5em;
	box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19);
	font-size: small;
}

[id='modal-1'] {
	background-color: gray;
	text-align: center;
}
</style>
