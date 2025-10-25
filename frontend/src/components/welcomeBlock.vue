<script setup>
    import Banner from './banner.vue';

    const dataPropsOne = {
        span: "T-Short / Tops",
        title: "Summer Value Pack",
        paragraph: "cool / colorful / comfy",
    }
    const dataPropsTwo = {
        span: "Low Price",
        title: "High Coziness",
        paragraph: "upto 50% off",
    }
    const dataPropsThree = {
        span: "Beyoung Presents",
        title: "Breeze Summer Style",
        paragraph: "upto 50% off",
    }
</script>

<template>
    <article>
        <Banner :dataObject="dataPropsOne"/>
        <Banner :dataObject="dataPropsTwo"/>
        <Banner :dataObject="dataPropsThree"/>
    </article>
</template>

<style scoped lang="scss">
    @import url('../assets/scss/welcomeBlock.scss');
</style>