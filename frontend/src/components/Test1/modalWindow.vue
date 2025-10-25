<script setup>
    import { ref } from 'vue';
    import { useFetch } from '#app';
    import Button from './button.vue';


    const idChat = ref('');
    const txt = ref('');
    const btnText = 'Отправить';
    const btnCloseText = 'Закрыть';
    const error = ref(null);
    const notificationData = ref({ chatId: '', message: '' });
        
    defineProps(['modelValue']);
    const emitEvent = defineEmits(['update:modelValue']);

    function close() {
        emitEvent('update:modelValue', false);
    }

    const sendNotification = async () => {
    
        notificationData.value = {
            title: "Уведомление",
            message: txt.value,
            recipientId: Number(idChat.value)
        };

        console.debug(notificationData)

        const { data, error: fetchError } = await useFetch('http://localhost:5000/api-v1/notification/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(notificationData.value)
        });
    
        if (fetchError) {
            error.value = fetchError;
        } else {
            console.log('Успешно отправлено:', data);
            idChat.value = '';
            txt.value = '';
        }
    };
</script>

<template>
    <article class="modalWindow">
        <section class="modalContent">
            <h2>Oставить заявку Telegram-боту</h2>
            <p v-if="error">{{ error.message }}</p>
            <span>Для начала пропишите "/start" Telegram-боту по этой <a href="https://t.me/zaivka_test_bot" target="_blank">ссылке</a></span>
            <input v-model="idChat" type="text" name="" id="idChat" placeholder="введите id чата">
            <textarea v-model="txt" name="" id="txt" placeholder="Текст заявки"></textarea>
            <Button id="btn" type="submit" :text="btnText" @click="sendNotification()"/>
            <Button id="btn" type="submit" :text="btnCloseText" @click="close()" />
        </section>
    </article>
</template>

<style scoped lang="scss">
    @import '../assets/scss/var';

   .modalWindow {
        width: 100vw;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0,0,0,.4);
        display: flex;
        justify-content: center;
        align-items: center;
        .modalContent {
            border: none;
            border-radius: 10px;
            padding: 15px;
            width: 40vw;
            background-color: $white;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-self: start;
            gap: 8px;
            @media (min-width: 500px) and (max-width: 991px) {
                width: 60vw;
            }
            @media (min-width: 320px) and (max-width: 499px) {
                width: 96vw;
            }
            h2 {
                font-size: 36px;
                font-weight: bold;
                color: $primal_color;
                margin: 0;
                padding: 0;
            }
            .errorMessage {
                font-size: 12px;
                font-weight: 600;
                color: $dark_gray;
                margin: 0;
                padding: 0;
            }
            span {
                font-size: 10px;
                color: $gray;
                margin: 0;
                padding: 0;
            }
        }
    }
</style>