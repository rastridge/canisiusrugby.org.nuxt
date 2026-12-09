<template>
	<div class="submitcancel">
		<div class="btn-group" role="group" aria-label="SubmitCancel">
			<button
				type="submit"
				class="btn btn-primary"
				:disabled="submitstatus === 'PENDING'"
				@click.prevent="emit('dispose', 'submit')"
			>
				Submit
			</button>
			&nbsp;
			<button class="btn btn-secondary" @click.prevent="emit('dispose', 'cancel')">Cancel</button>
		</div>
	</div>
</template>

<script setup>
defineProps({
	submitstatus: { type: String, required: true },
})
const emit = defineEmits(['dispose'])
</script>
