<!-- Quill 2 rich text editor (replaces the vendored vue2-editor).
     v-model is the HTML. With `use-custom-image-handler`, the toolbar image
     button emits `image-added(editor, cursorLocation)` so the page can upload
     an image and call editor.insertEmbed(cursorLocation, 'image', url). -->
<script setup>
import Quill from 'quill'
import 'quill/dist/quill.snow.css'

const model = defineModel({ type: String, default: '' })
const props = defineProps({
	useCustomImageHandler: { type: Boolean, default: false },
	placeholder: { type: String, default: '' },
})
const emit = defineEmits(['image-added', 'change'])

// inserted images are responsive
const ImageFormat = Quill.import('formats/image')
ImageFormat.className = 'img-fluid'
Quill.register(ImageFormat, true)

const container = ref(null)
let quill = null

const toolbar = [
	[{ header: [false, 1, 2, 3, 4, 5, 6] }],
	['bold', 'italic', 'underline', 'strike'],
	[{ align: '' }, { align: 'center' }, { align: 'right' }, { align: 'justify' }],
	['blockquote', 'code-block'],
	[{ list: 'ordered' }, { list: 'bullet' }, { list: 'check' }],
	[{ indent: '-1' }, { indent: '+1' }],
	[{ color: [] }, { background: [] }],
	['link', 'image', 'video'],
	['clean'],
]

function currentHtml() {
	const empty = !quill.getText().trim() && !quill.root.querySelector('img, iframe')
	return empty ? '' : quill.root.innerHTML
}

onMounted(() => {
	const handlers = {}
	if (props.useCustomImageHandler) {
		handlers.image = () => {
			const range = quill.getSelection(true)
			emit('image-added', quill, range ? range.index : quill.getLength())
		}
	}
	quill = new Quill(container.value, {
		theme: 'snow',
		placeholder: props.placeholder,
		modules: { toolbar: { container: toolbar, handlers } },
	})
	if (model.value) quill.clipboard.dangerouslyPasteHTML(model.value)
	quill.on('text-change', () => {
		const html = currentHtml()
		model.value = html
		emit('change', html)
	})
})

// keep the editor in sync when the parent loads content later
watch(model, (html) => {
	if (quill && (html || '') !== currentHtml()) {
		quill.clipboard.dangerouslyPasteHTML(html || '')
	}
})

onBeforeUnmount(() => {
	quill = null
})
</script>

<template>
	<div class="quillWrapper">
		<div ref="container"></div>
	</div>
</template>

<style scoped>
.quillWrapper {
	background-color: #fff;
	color: #000;
}
.quillWrapper :deep(.ql-editor) {
	min-height: 200px;
}
</style>
