<template>
	<div class="Officers">
		<CommonHeader title="Officers" />
		<span v-if="error" class="text-danger">ERROR: {{ error }}</span>
		<Loading v-if="!data" />
		<div v-else>
			<div class="row">
				<div class="col-sm-12 offset-lg-2 col-lg-8">
					<div v-if="data" class="news-frame">
						<div class="table-responsive">
							<table class="table table-sm text-nowrap">
								<thead>
									<tr>
										<th></th>
										<th>Office1</th>
										<th>Office2</th>
										<th class="w-25">&nbsp;</th>
									</tr>
								</thead>
								<tbody>
									<tr v-for="item in data" :key="item.id">
										<td>
											{{ item.title }}
										</td>
										<td>
											{{ item.office }}
										</td>
										<td>
											{{ item.office2 }}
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
			</div>
		</div>
	</div>
</template>

<script setup>
import { accountService } from '~/services'

useHead({ title: 'Officers of the Club' })

const data = ref(null)
const error = ref('')

accountService.getOfficers().then(
	(d) => {
		data.value = d
	},
	(err) => {
		error.value = err
	}
)
</script>
