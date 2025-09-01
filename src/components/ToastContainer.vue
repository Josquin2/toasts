<script setup lang="ts">
import { useStore } from '@/store/toastStore'
import ToastComponent from './ToastComponent.vue';

const { state } = useStore();
const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right']
</script>

<template lang="html">
  <teleport to="body">
    <div class="toast__container">
      <transition-group name="toast" tag="div">
        <div v-for="(position, index) in positions" :key="index" class="toast__row" :class="`toats__row--${position}`">
          <transition-group name="toast" tag="div">
            <ToastComponent v-for="toast, index in state" :key="index" />
          </transition-group>
        </div>
      </transition-group>
    </div>
  </teleport>
</template>

<style lang="css">
.toast__container{
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}
</style>
