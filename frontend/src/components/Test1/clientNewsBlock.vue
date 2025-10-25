<script setup>
    const paths = [
        '/images/Logo-1.svg', 
        '/images/Logo-2.svg', 
        '/images/Logo-3.svg', 
        '/images/Logo-4.svg', 
        '/images/Logo-5.svg', 
        '/images/Logo-6.svg'
    ]
</script>

<template>
    <article class="clientNews">
        <img src="../public/images/client.svg" alt="">
        <section class="newsContainer">
            <p>Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.</p>
            <article class="authorInfo">
                <span>Tim Smith</span>
                <p>British Dragon Boat Racing Association</p>
            </article>
            <article class="otherNews">
                <section>
                    <img :src="path" alt="" v-for="path in paths">
                </section>
                <p>Meet all customers <img src="/images/arrow-right.svg" alt=""></p>
            </article>
        </section>
    </article>
</template>

<style scoped lang="scss">
    @import '../assets/scss/clientNewsBlock.scss';
</style>