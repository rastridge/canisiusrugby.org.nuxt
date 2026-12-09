<template>
	<div>
		<CommonHeader title="Team Record" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<div class="row">
				<div class="col-sm-12">
					<div class="news-frame">
						<BTableSimple hover small responsive text-nowrap>
							<BThead>
								<BTr>
									<BTh>Season</BTh>
									<BTh>Games</BTh>
									<BTh>Wins</BTh>
									<BTh>Loses</BTh>
									<BTh>Ties</BTh>
									<BTh>?</BTh>
								</BTr>
								<BTr>
									<BTh>All time</BTh>
									<BTh>{{ total.game_count }}</BTh>
									<BTh>{{ total.wins }}</BTh>
									<BTh>{{ total.losses }}</BTh>
									<BTh>{{ total.ties }}</BTh>
									<BTh>{{ total.unknown }}</BTh>
								</BTr>
							</BThead>
							<BTbody>
								<BTr v-for="(item, index) in data" :key="index">
									<BTd>
										<NuxtLink :to="'/schedule/' + item.season"
											><a>
												{{ item.season }}
											</a>
										</NuxtLink>
									</BTd>

									<BTd>{{ item.game_count }}</BTd>
									<BTd>{{ item.wins }}</BTd>
									<BTd>{{ item.losses }}</BTd>
									<BTd>{{ item.ties }}</BTd>
									<BTd>{{ item.unknown }}</BTd>
								</BTr>
							</BTbody>
						</BTableSimple>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { statsService } from '~/services'

useHead({ title: 'Team Record' })

const error = ref('')
const data = ref(null)
const total = ref({})

statsService.getTeamStats().then((stats) => {
	data.value = stats
})
statsService.getTeamStatsTotal().then((stats) => {
	total.value = stats
})
</script>

<style lang="scss" scoped>
.frame {
	padding: 1rem;
	padding-top: 0;
	margin-top: 1rem;
	background-color: rgb(255, 255, 255);
}
</style>
