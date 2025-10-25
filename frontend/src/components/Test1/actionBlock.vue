<script setup>
    import { ref } from 'vue';
    import Button from './button.vue';
    import ModalWindow from './modalWindow.vue';
    
    const img = '../public/images/arrow-right-white.svg'
    const txt = 'Get a Demo'

    const modalValue = ref(false);

    function modalWindow() {
        modalValue.value = !modalValue.value;
    }
</script>

<template>
    <article class="actionBlock">
        <h3>Pellentesque suscipit <br> fringilla libero eu.</h3>
        <Button :imgPath="img" :text="txt" @click="modalWindow()"/>
    </article>
    <ModalWindow v-if="modalValue" :modelValue="modalValue" @update:modelValue="modalValue = $event"  />
</template>

<style scoped lang="scss">
    @import '../assets/scss/actionBlock.scss';
</style>