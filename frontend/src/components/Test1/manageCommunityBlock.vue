<script setup>
    const items = [
        {
            imgPath: '/images/icon-user.svg',
            title: 'Membership Organisations',
            paragraph: 'Our membership management software provides full automation of membership renewals and payments'
        },
        {
            imgPath: '/images/icon-house.svg',
            title: 'National Associations',
            paragraph: 'Our membership management software provides full automation of membership renewals and payments'
        },
        {
            imgPath: '/images/icon-hand.svg',
            title: 'Clubs And Groups',
            paragraph: 'Our membership management software provides full automation of membership renewals and payments'
        },
    ];
</script>

<template>
    <article class="manage">
        <h2>Manage your entire community <br> in a single system</h2>
        <p>Who is Nextcent suitable for?</p>
        <section class="communityContainer">
            <article class="advantages" v-for="item in items">
                <img :src="item.imgPath" alt="">
                <h3>{{ item.title }}</h3>
                <p>{{ item.paragraph }}</p>
            </article>
        </section>
    </article>
</template>

<style scoped lang="scss">
    @import '../assets/scss/manageCommunityBlock.scss';
</style>