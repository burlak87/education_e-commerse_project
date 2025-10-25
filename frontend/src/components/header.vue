<script setup>
    import { RouterLink } from 'vue-router';
</script>

<template>
    <article class="header">
        <img src="../assets/images/Header&FooterImg/Logo.png" alt="" class="logo">
        <nav class="links">
            <RouterLink to="/">Home</RouterLink>
            <RouterLink to="/productlist" class="link">Shop</RouterLink>
            <RouterLink to="/productlist" class="link">Popular Cloth</RouterLink>
        </nav>
        <label for="">
            <img src="" alt="">
            <input type="text" placeholder="Search">
        </label>
        <section class="icons">
            <button class="btn__icon"><router-link to="/signin"><img src="../assets/images/Header&FooterImg/heart.png" alt=""></router-link></button>
            <button class="btn__icon"><router-link to="/profile"><img src="../assets/images/Header&FooterImg/user.png" alt=""></router-link></button>
            <button class="btn__icon"><router-link to="/signin"><img src="../assets/images/Header&FooterImg/shopping cart.png" alt=""></router-link></button>
        </section>
    </article>
</template>

<style scoped lang="scss">
    @import url('../assets/scss/header.scss');
</style>