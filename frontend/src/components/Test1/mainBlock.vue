<script setup>
    import Button from './button.vue';

    const txt = 'Register'
</script>

<template>
    <article class="mainBlock">
        <section>
            <h2>Lessons and insights <br> <span>from 8 years</span></h2>
            <p>Where to grow your business as a photographer: site or social media?</p>
            <Button :text="txt"/>
        </section>
        <img src="../public/images/IllustrationForMain.svg" alt="">
    </article>
</template>

<style scoped lang="scss">
    @import '../assets/scss/mainBlock.scss';
</style>