<script setup>
    const { dataObject } = defineProps({
        dataObject: {
            type: Object,
            required: true,
        }
    })
</script>

<template>
    <section>
        <span v-html="dataObject.span"></span>
        <h3 v-html="dataObject.title"></h3>
        <p v-html="dataObject.paragraph"></p>
        <a href="">Explore Items</a>
        <button>Shop Now</button>
    </section>
</template>

<style scoped lang="scss">
    @import url('../assets/scss/banner.scss')
</style>