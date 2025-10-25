<script setup>
    import { useFetch } from '#app';

    const { data: posts , error } = await useFetch('http://localhost:5000/api-v1/posts/', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    const startPath = '/downloads/';
</script>

<template>
    <article class="paperBlock">
        <h3>Caring is the new marketing</h3>
        <p>The Nextcent blog is the best place to read about the latest membership insights, <br> trends and more. See who's joining the community, read about how our community <br> are increasing their membership income and lot's more.​</p>
        <p class="errorMessage" v-if="error">{{ error.message }}</p>
        <section class="paperList">
            <article class="paperItem" v-for="post in posts">
                <img :src="startPath + post.picture" alt="">
                <p>{{ post.content }}</p>
                <button>Readmore <img src="/images/arrow-right.svg" alt=""></button>
            </article>
        </section>
    </article>
</template>

<style scoped lang="scss">
    @import '../assets/scss/paperBlock.scss';
</style>