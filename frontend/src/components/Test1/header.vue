<script setup>
    import Button from './button.vue';

    const items = ['Home', 'Feature', 'Community', 'Blog', 'Pricing'];

    const img = '/images/arrow-right-white.svg'
    const register = 'Register Now'
    const navbar = 'Navbar'
</script>

<template>
    <article class="header">
        <section class="logo">
            <img src="../public/images/logo_icon.svg" alt="">
            <h1>Nexcent</h1>
        </section>
        <section class="navContainer">
            <nav class="nav">
                <a href="#" class="navLinks" v-for="item in items">{{ item }}</a>
            </nav>
            <Button class="navbar" :text="navbar" />
            <Button class="register" :imgPath="img" :text="register" />
        </section>
    </article>
</template>

<style scoped lang="scss">
    @import '../assets/scss/header.scss';
</style>