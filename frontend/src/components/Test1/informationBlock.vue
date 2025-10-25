<script setup>
    const props = defineProps({
        imgPath: {
            type: String,
            required: true,
        },
        title: {
            type: String,
            default: 'Заголовок по умолчанию'
        },
        paragraph: {
            type: String,
            default: 'Текст по умолчанию'
        }
    })
</script>

<template>
    <article class="informationBlock">
        <img :src="imgPath" alt="">
        <section>
            <h4>{{ title }}</h4>
            <p>{{ paragraph }}</p>
            <Button />
        </section>
    </article>
</template>

<style scoped lang="scss">
    @import '../assets/scss/informationBlock.scss';
</style>