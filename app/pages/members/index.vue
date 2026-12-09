<template>
	<div class="Members">
		<CommonHeader title="Members" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<div class="row">
				<div class="col-sm-3">
					<div class="card my-card">
						<a href="#" @click.prevent="selectType(2)"
							><span class="sub-headline">Actives<br /></span
						></a>
					</div>
				</div>
				<div class="col-sm-3">
					<div class="card my-card">
						<a href="#" @click.prevent="selectType(3)"
							><span class="sub-headline">Alumni</span><br
						/></a>
					</div>
				</div>
				<div class="col-sm-3">
					<div class="card my-card">
						<a href="#" @click.prevent="selectType(8)"
							><span class="sub-headline">Ad Astra</span><br
						/></a>
					</div>
				</div>
				<div class="col-sm-3">
					<div class="card my-card">
						<p class="sub-headline">Individual Member Lookup</p>
						<AutoComplete :items="data" @set-id="setAccountId($event)" />
					</div>
				</div>
			</div>

			<div class="row">
				<div class="col-sm-12">
					<!-- actives -->
					<div v-if="output1" class="output">
						<JwPagination
							style="margin: 1em"
							class="paging text-center"
							:items="filteredData"
							:page-size="20"
							@change-page="onChangePage"
						></JwPagination>
						<div class="news-frame">
							<h1 class="sub-headline">Active Players</h1>
							<div class="table-responsive">
								<table class="table table-sm table-hover text-nowrap">
									<thead>
										<tr>
											<th>&nbsp;</th>
											<th>Year Joined</th>
											<th>Position</th>
											<th>Previous Club</th>
											<th class="w-25">Email</th>
										</tr>
									</thead>
									<tbody>
										<tr v-for="item in pageOfData" :key="item.id">
											<td>
												{{ item.title }}
											</td>
											<td>
												{{ item.member_year }}
											</td>
											<td>
												{{ item.member_position }}
											</td>
											<td>
												{{ item.member_prev_club }}
											</td>
											<td class="w-25">
												<ExposeEmail :email="item.account_email" />
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>

					<!-- alumni -->
					<div v-if="output2" class="output">
						<JwPagination
							style="margin: 1em"
							class="paging text-center"
							:items="filteredData"
							:page-size="20"
							@change-page="onChangePage"
						></JwPagination>
						<div class="news-frame">
							<h1 class="sub-headline">Alumni Members</h1>
							<div class="table-responsive">
								<table class="table table-sm table-hover text-nowrap">
									<thead>
										<tr>
											<th>&nbsp;</th>
											<th>Year Joined</th>
											<th>Position</th>
											<th>Previous Club</th>
											<th class="w-25">Email</th>
										</tr>
									</thead>
									<tbody>
										<tr v-for="item in pageOfData" :key="item.id">
											<td>
												{{ item.title }}
											</td>
											<td>
												{{ item.member_year }}
											</td>
											<td>
												{{ item.member_position }}
											</td>
											<td>
												{{ item.member_prev_club }}
											</td>
											<td class="w-25">
												<ExposeEmail :email="item.account_email" />
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>

					<!-- ad astra -->
					<div v-if="output3" class="output">
						<JwPagination
							style="margin: 1em"
							class="paging text-center"
							:items="filteredData"
							:page-size="20"
							@change-page="onChangePage"
						></JwPagination>

						<div class="news-frame">
							<h1 class="sub-headline">Ad Astra</h1>
							<div class="table-responsive">
								<table class="table table-sm table-hover text-nowrap">
									<thead>
										<tr>
											<th>&nbsp;</th>
											<th>Joined</th>
											<th>Position</th>
											<th>Previous Club</th>
										</tr>
									</thead>
									<tbody>
										<tr v-for="item in pageOfData" :key="item.id">
											<td>
												{{ item.title }}
											</td>
											<td>
												{{ item.member_year }}
											</td>
											<td>
												{{ item.member_position }}
											</td>
											<td>
												{{ item.member_prev_club }}
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div class="row">
				<div class="col-sm-12 offset-lg-1 col-lg-10">
					<div v-if="output4" class="output news-frame">
						<div class="table-responsive">
							<table class="table table-sm table-hover text-nowrap">
								<thead>
									<tr>
										<th>&nbsp;</th>
										<th>Joined</th>
										<th>Position</th>
										<th>Previous Club</th>
										<th>City</th>
										<th>State Country</th>
										<th class="w-25">Email</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<td>
											{{ account.title }}
										</td>
										<td>
											{{ account.member_year }}
										</td>
										<td>
											{{ account.member_position }}
										</td>
										<td>
											{{ account.member_prev_club }}
										</td>
										<td>
											{{ account.account_addr_city }}
										</td>
										<td>
											{{ account.account_addr_state }}
											{{ account.account_addr_country }}
										</td>
										<td class="w-25">
											<ExposeEmail :email="account.account_email" />
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { accountService } from '~/services'

useHead({ title: 'Our Members' })

const account = ref({})
const output1 = ref(false)
const output2 = ref(false)
const output3 = ref(false)
const output4 = ref(false)
const data = ref(null)
const filteredData = ref(null)
const pageOfData = ref([])
const error = ref('')

accountService.getAll().then(
	(d) => {
		data.value = d
	},
	(err) => {
		error.value = err
	}
)

function onChangePage(pageOfItems) {
	pageOfData.value = pageOfItems
}

function selectType(type) {
	getMembersOfType(type)
	if (type === 2) {
		output1.value = true
		output2.value = false
		output3.value = false
		output4.value = false
	} else if (type === 3) {
		output1.value = false
		output2.value = true
		output3.value = false
		output4.value = false
	} else if (type === 8) {
		output1.value = false
		output2.value = false
		output3.value = true
		output4.value = false
	}
}

function getMembersOfType(type) {
	// eslint-disable-next-line eqeqeq
	filteredData.value = data.value.filter((d) => d.member_type_id == type)
}

function setAccountId(id) {
	getOne(id)
	output1.value = false
	output2.value = false
	output3.value = false
	output4.value = true
}

function getOne(id) {
	accountService.getOne(id).then(
		(d) => {
			account.value = d
		},
		(err) => {
			error.value = err
		}
	)
}
</script>

<style lang="scss" scoped>
.modal-header {
	background-color: #eeeeee;
}
.output {
	background-color: whitesmoke;
	margin-top: 1rem;
	padding: 2rem;
}
.my-card {
	text-align: center;
	padding: 1rem;
}
</style>
