<script setup>
defineProps({ visible: Boolean });
</script>
<template>
  <div v-if="visible" class="mask">Loading…</div>
</template>
<style scoped>
.mask {
  position: fixed; inset: 0; background: rgba(0,0,0,.35);
  display: flex; align-items: center; justify-content: center;
  color: #fff; z-index: 9999;
}
</style>
