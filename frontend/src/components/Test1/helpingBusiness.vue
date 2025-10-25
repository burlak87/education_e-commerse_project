<script setup>
    const items = [
        {
            imgPath: '/images/helping-icon-1.svg',
            paragraph: '2,245,341',
            text: 'Members'
        },
        {
            imgPath: '/images/helping-icon-2.svg',
            paragraph: '46,328',
            text: 'Clubs'
        },
        {
            imgPath: '/images/helping-icon-3.svg',
            paragraph: '828,867',
            text: 'Event Bookings'
        },
        {
            imgPath: '/images/helping-icon-4.svg',
            paragraph: '1,926,436',
            text: 'Payments'
        },
    ]
</script>

<template>
    <article class="helpingBusinessBlock">
        <section class="helpingTextInfo">
            <h2>Helping a local <br> <span>business reinvent itself</span></h2>
            <p>We reached here with our hard work and dedication</p>
        </section>
        <section class="helpingStatsInfo">
            <article class="itemStats" v-for="item in items">
                <img :src="item.imgPath" alt="">
                <section class="itemStatsText">
                    <p>{{ item.paragraph }}</p>
                    <span>{{ item.text }}</span>
                </section>
            </article>
        </section>
    </article>
</template>

<style scoped lang="scss">
    @import '../assets/scss/helpingBusiness.scss';
</style>