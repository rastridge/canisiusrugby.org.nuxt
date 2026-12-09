<template>
	<div>
		<BCard style="width: 100%" class="mb-2 news-frame">
			<template #header>
				<h6 class="mb-0">
					<span class="subheader">{{ direction }} Matches</span>
				</h6>
			</template>
			<BCardText>
				<div v-if="stats.length" class="table-responsive">
					<table class="table table-condensed text-nowrap">
						<tbody>
							<tr v-for="(game, i) in stats.slice(0, 2)" :key="i">
								<td>{{ game.opponent }}</td>
								<td>{{ game.game_level }}</td>
								<td>{{ $moment(game.dt).format('ddd, MMM Do') }}</td>
								<td v-if="direction === 'last'">{{ game.ptsFor }} - {{ game.ptsAgn }}</td>
								<td v-else>{{ AmPm(game.KO_time) }}</td>
								<td>{{ game.venue }}</td>
							</tr>
						</tbody>
					</table>
				</div>
			</BCardText>
		</BCard>
	</div>
</template>

<script setup>
import { statsService } from '~/services'
import { AmPm } from '~/helpers'

const props = defineProps({
	direction: { type: String, default: 'next', required: true },
})

const stats = ref([])
statsService.getAdjacent(props.direction).then((data) => {
	stats.value = data
})
</script>
