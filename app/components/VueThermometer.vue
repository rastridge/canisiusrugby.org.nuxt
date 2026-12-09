<!-- Replaces vuejs-thermometer: vertical fundraising thermometer. -->
<script setup>
const props = defineProps({
	value: { type: Number, default: 0 },
	min: { type: Number, default: 0 },
	max: { type: Number, default: 100 },
	scale: { type: String, default: '' },
	options: { type: Object, default: () => ({}) },
})
const pct = computed(() => {
	const span = props.max - props.min || 1
	return Math.min(100, Math.max(0, ((props.value - props.min) / span) * 100))
})
const color = computed(() => props.options?.thermo?.color || '#c00')
const height = computed(() => (props.options?.layout?.height || 200) + 'px')
const width = computed(() => (props.options?.layout?.width || 30) + 'px')
</script>

<template>
	<div class="thermo" :style="{ height, width }" :title="`${value}${scale}`">
		<div class="thermo-fill" :style="{ height: pct + '%', background: color }"></div>
		<div class="thermo-bulb" :style="{ background: color }"></div>
	</div>
</template>

<style scoped>
.thermo {
	position: relative;
	margin: 0 auto 20px;
	border: 2px solid #999;
	border-radius: 15px 15px 0 0;
	background: #fff;
}
.thermo-fill {
	position: absolute;
	bottom: 0;
	left: 0;
	right: 0;
	border-radius: 13px 13px 0 0;
	transition: height 0.5s;
}
.thermo-bulb {
	position: absolute;
	bottom: -22px;
	left: 50%;
	width: 40px;
	height: 40px;
	transform: translateX(-50%);
	border: 2px solid #999;
	border-radius: 50%;
}
</style>
