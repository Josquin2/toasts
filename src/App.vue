<script setup lang="ts">
import ToastContainer from './components/ToastContainer.vue';
import { useToast } from './store/useToast';
import { useStore } from './store/toastStore';

const { state } = useStore();
const { toast } = useToast();


function onAddButtonClick() {
  toast('test toast')
  console.log(`state: ${state}`)
  console.log(state)
}
</script>

<template>
  <div>
    <ToastContainer />
    <button @click="onAddButtonClick()">ADD</button>
  </div>
</template>
