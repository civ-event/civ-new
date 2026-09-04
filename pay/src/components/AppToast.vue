<script setup>
import { storeToRefs } from 'pinia';
import { useUiStore } from '../stores/ui';
const { toast } = storeToRefs(useUiStore());
</script>
<template>
  <!-- <div v-if="toast.message" class="toast">{{ toast.message }}</div> -->
  <div v-if="toast.message" class="toast" :class="toast.type">{{ toast.message }}</div>
</template>
<style scoped>
.toast {
  position: fixed; left: 50%; bottom: 80px; transform: translateX(-50%);
  padding: 10px 16px; background: #333; color: #fff; border-radius: 8px;
  z-index: 10000;
}
.toast.success { background: #27ae60; }
.toast.error { background: #e74c3c; }
</style>
