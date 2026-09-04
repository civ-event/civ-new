import { onMounted, onUnmounted } from 'vue';

/**
 * 对齐旧站 Wap.vue rem：≤940 按 750 设计稿缩放，>940 固定 37.5px
 */
export function useMpopenRem() {
  function handleResize() {
    const root = document.documentElement;
    const width = document.documentElement.clientWidth || window.innerWidth;
    if (width <= 940) {
      root.style.fontSize = `${width / (750 / 100)}px`;
    } else {
      root.style.fontSize = '37.5px';
    }
  }

  onMounted(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
  });

  return { handleResize };
}
