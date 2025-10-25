<script setup>
    const props = defineProps({
        imgPath: {
            type: String
        },
        text: {
            type: String,
            default: 'Learn More'
        }
    })
</script>

<template>
    <button>
        {{ text }}
        <img :src="imgPath" alt="">
    </button>
</template>

<style scoped lang="scss">
    @import '../assets/scss/button.scss';
</style>