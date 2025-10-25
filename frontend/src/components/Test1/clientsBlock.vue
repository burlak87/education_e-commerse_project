<script setup>
    const paths = [
        '/images/Logo-1.svg', 
        '/images/Logo-2.svg', 
        '/images/Logo-3.svg', 
        '/images/Logo-4.svg', 
        '/images/Logo-5.svg', 
        '/images/Logo-6.svg', 
        '/images/Logo-7.svg'
    ]
</script>

<template>
    <article class="clients">
        <h2>Our Clients</h2>
        <p>We have been working with some Fortune 500+ clients</p>
        <section class="clientsList">
            <img :src="path" alt="" v-for="path in paths">
        </section>
    </article>
</template>

<style scoped lang="scss">
    @import '../assets/scss/clientsBlock.scss';
</style>