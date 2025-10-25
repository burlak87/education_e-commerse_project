<script setup lang="ts">
  import Header from './components/header.vue';
  import MainBlock from './components/mainBlock.vue';
  import ClientsBlock from './components/clientsBlock.vue';
  import ManageCommunityBlock from './components/manageCommunityBlock.vue';
  import InformationBlock from './components/informationBlock.vue';
  import HelpingBusiness from './components/helpingBusiness.vue';
  import ClientNewsBlock from './components/clientNewsBlock.vue';
  import PaperBlock from './components/paperBlock.vue';
  import ActionBlock from './components/actionBlock.vue';
  import Footer from './components/footer.vue';

  const imgOne = '/images/pana-1.svg';
  const titleOne = 'The unseen of spending three years at Pixelgrade';
  const paragraphOne = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.';

  const imgTwo = '/images/pana-2.svg';
  const titleTwo = 'How to design your site footer like we did';
  const paragraphTwo = 'Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.';
</script>

<template>
  <header>
    <Header />
  </header>
  <main>
    <MainBlock />
    <ClientsBlock />
    <ManageCommunityBlock />
    <InformationBlock :imgPath="imgOne" :title="titleOne" :paragraph="paragraphOne" />
    <HelpingBusiness />
    <InformationBlock :imgPath="imgTwo" :title="titleTwo" :paragraph="paragraphTwo" />
    <ClientNewsBlock />
    <PaperBlock />
    <ActionBlock />
  </main>
  <footer>
    <Footer />
  </footer>
</template>

<style scoped lang="scss">
  header, footer, main {
    width: 100vw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
  }
  footer {
    background-color: #263238;
  }
</style>
