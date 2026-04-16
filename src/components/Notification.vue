<template>
  <div>
    <transition name="slide-fade">
      <div class="modal-overlay">
        <div class="modal-content">
          <p>{{ message }}</p>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: "Notification",
  props: {
    message: String,
    showTime: {
      type: Number,
      default: 3000
    }
  },
  mounted() {
    setTimeout(() => {
      this.$emit('close');
    }, this.showTime);
  }
};
</script>

<style>
/*弹窗样式*/
.modal-overlay {
  z-index: 1999;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  background-color: transparent; /* 透明背景 */
  pointer-events: none; /* 不阻止点击事件 */
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 水平居中 */
}
.modal-content {
  max-width: 80vw;
  font-size: 0.39rem;
  font-weight: bold;
  color: #fbfff1;
  background-color: rgba(227, 146, 172, 0.9); /* 半透明背景 */
  padding: 0.2rem;
  border-radius: 0.15rem;
  border: rgb(234, 239, 218) 0.02rem solid;
  transition: transform 0.5s ease-in-out, opacity 0.5s ease-in-out; /* 增加到0.5秒 */
}
/* 定义进入和离开的动画，这里的样式的类明是根据html文档里的transition元素的name生成的，值为  name +-enter-active*/
.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.5s ease-in-out; /* 增加到0.5秒 */
}
.slide-fade-enter /* 修正类名以匹配Vue的默认行为 */ {
  transform: translateY(calc(100% - 8rem));
  opacity: 0;
}

</style>
