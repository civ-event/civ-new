<template>
  <div :class="ismobile ? 'carousel-wap' : 'carousel-pc'">
    <div class="carousel-arrow carousel-arrow-left" @click="prev"></div>
    <div class="carousel-bg" v-if="images.length > 0">
      <div class="carousel-inner">
        <div class="carousel-track">
          <img
            v-for="(src, index) in images"
            :key="index"
            class="carousel-img"
            :class="getSlideClass(index)"
            :src="src"
            alt=""
          />
        </div>
      </div>
      <div class="carousel-dots" v-if="showDots">
      <span
        v-for="(item, index) in images"
        :key="index"
        class="dot"
        :class="{ active: index === currentIndex }"
        @click="goTo(index)"
      ></span>
      </div>
    </div>
    <div class="carousel-arrow carousel-arrow-right" @click="next"></div>
  </div>
</template>

<script>
export default {
  name: "ImageCarousel",
  props: {
    images: {
      type: Array,
      required: true,
      default: () => [],
    },
    autoplay: {
      type: Boolean,
      default: true,
    },
    interval: {
      type: Number,
      default: 3000,
    },
    width: {
      type: String,
      default: "889px",
    },
    height: {
      type: String,
      default: "472px",
    },
    showDots: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      currentIndex: 0,
      prevIndex: -1,
      timer: null,
      direction: "left",
    };
  },
  watch: {
    autoplay(val) {
      val ? this.startAutoplay() : this.stopAutoplay();
    },
    interval() {
      this.restartAutoplay();
    },
  },
  computed: {
    ismobile() {
      return this.$store.state.ismobile;
    },
  },
  mounted() {
    if (this.autoplay && this.images.length > 1) {
      this.startAutoplay();
    }
  },
  beforeDestroy() {
    this.stopAutoplay();
  },
  methods: {
    prev() {
      this.direction = "right";
      this.prevIndex = this.currentIndex;
      this.currentIndex =
        (this.currentIndex - 1 + this.images.length) % this.images.length;
      this.restartAutoplay();
    },
    next() {
      this.direction = "left";
      this.prevIndex = this.currentIndex;
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.restartAutoplay();
    },
    goTo(index) {
      this.direction =
        index > this.currentIndex ? "left" : "right";
      this.prevIndex = this.currentIndex;
      this.currentIndex = index;
      this.restartAutoplay();
    },
    getSlideClass(index) {
      if (index === this.currentIndex) {
        return this.prevIndex === -1
          ? "slide-active"
          : this.direction === "left"
          ? "slide-enter-from-right"
          : "slide-enter-from-left";
      }
      if (index === this.prevIndex) {
        return this.direction === "left"
          ? "slide-leave-to-left"
          : "slide-leave-to-right";
      }
      return "slide-hidden";
    },
    startAutoplay() {
      this.stopAutoplay();
      if (this.images.length > 1) {
        this.timer = setInterval(() => {
          this.direction = "left";
          this.prevIndex = this.currentIndex;
          this.currentIndex = (this.currentIndex + 1) % this.images.length;
        }, this.interval);
      }
    },
    stopAutoplay() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },
    restartAutoplay() {
      if (this.autoplay) {
        this.startAutoplay();
      }
    },
  },
};
</script>

<style scoped lang="scss">
.carousel-pc{
  position: relative;
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: flex-start;
  .carousel-bg{
    position: relative;
    overflow: hidden;
    width: 881px;
    height: 497px;
    background: url("~@/assets/pc/common/2/carousel-bg.png") no-repeat center;
    background-size: 100% 100%;
    .carousel-inner {
      margin: 52px 98px;
      width: 709px;
      height: 368px;
      position: relative;
      .carousel-track {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
      }

      .carousel-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        position: absolute;
        top: 0;
        left: 0;
        will-change: transform, opacity;
        -webkit-backface-visibility: hidden;
        backface-visibility: hidden;

        &.slide-active {
          transform: translateX(0);
          opacity: 1;
          z-index: 1;
        }
        &.slide-enter-from-right {
          animation: enterFromRight 0.5s ease forwards;
          z-index: 1;
        }
        &.slide-enter-from-left {
          animation: enterFromLeft 0.5s ease forwards;
          z-index: 1;
        }
        &.slide-leave-to-left {
          animation: leaveToLeft 0.5s ease forwards;
          z-index: 1;
        }
        &.slide-leave-to-right {
          animation: leaveToRight 0.5s ease forwards;
          z-index: 1;
        }
        &.slide-hidden {
          transform: translateX(100%);
          opacity: 0;
          z-index: 0;
        }
      }
    }
    .carousel-dots {
      position: absolute;
      bottom: 85px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 8px;
      z-index: 2;

      .dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        cursor: pointer;
        transition: background 0.3s;

        &.active {
          background: #fff;
        }

        &:hover {
          background: rgba(255, 255, 255, 0.8);
        }
      }
    }
  }
  .carousel-arrow {
    margin-top: 180px;
    cursor: pointer;
  }
  .carousel-arrow-left {
    margin-right: -30px;
    width: 107px;
    height: 114px;
    background: url("~@/assets/pc/common/2/prev.png") no-repeat center;
    background-size: 100% 100%;
  }
  .carousel-arrow-right {
    margin-left: -2px;
    width: 107px;
    height: 114px;
    background: url("~@/assets/pc/common/2/next.png") no-repeat center;
    background-size: 100% 100%;
  }

}
.carousel-wap{
  position: relative;
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: flex-start;
  .carousel-bg{
    position: relative;
    overflow: hidden;
    width: 5.09rem;
    height: 3.15rem;
    background: url("~@/assets/wap/common/2/carousel-bg.png") no-repeat center;
    background-size: 100% 100%;
    .carousel-inner {
      margin: 0.09rem 0.09rem;
      width: 4.9rem;
      height: 2.94rem;
      position: relative;
      .carousel-track {
        width: 100%;
        height: 100%;
        position: relative;
        overflow: hidden;
      }

      .carousel-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        position: absolute;
        top: 0;
        left: 0;
        will-change: transform, opacity;
        -webkit-backface-visibility: hidden;
        backface-visibility: hidden;

        &.slide-active {
          transform: translateX(0);
          opacity: 1;
          z-index: 1;
        }
        &.slide-enter-from-right {
          animation: enterFromRight 0.5s ease forwards;
          z-index: 1;
        }
        &.slide-enter-from-left {
          animation: enterFromLeft 0.5s ease forwards;
          z-index: 1;
        }
        &.slide-leave-to-left {
          animation: leaveToLeft 0.5s ease forwards;
          z-index: 1;
        }
        &.slide-leave-to-right {
          animation: leaveToRight 0.5s ease forwards;
          z-index: 1;
        }
        &.slide-hidden {
          transform: translateX(100%);
          opacity: 0;
          z-index: 0;
        }
      }
    }
    .carousel-dots {
      position: absolute;
      bottom: 0.2rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 0.08rem;
      z-index: 2;

      .dot {
        width: 0.1rem;
        height: 0.1rem;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        cursor: pointer;
        transition: background 0.3s;

        &.active {
          background: #fff;
        }

        &:hover {
          background: rgba(255, 255, 255, 0.8);
        }
      }
    }
  }
  .carousel-arrow {
    margin-top: 1.4rem;
    cursor: pointer;
  }
  .carousel-arrow-left {
    margin-right: -0.02rem;
    width: 0.34rem;
    height: 0.49rem;
    background: url("~@/assets/wap/common/2/prev.png") no-repeat center;
    background-size: 100% 100%;
  }
  .carousel-arrow-right {
    margin-left: -0.02rem;
    width: 0.34rem;
    height: 0.49rem;
    background: url("~@/assets/wap/common/2/next.png") no-repeat center;
    background-size: 100% 100%;
  }

}
@keyframes enterFromRight {
  from { transform: translateX(100%); opacity: 1; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes enterFromLeft {
  from { transform: translateX(-100%); opacity: 1; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes leaveToLeft {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(-100%); opacity: 1; }
}
@keyframes leaveToRight {
  from { transform: translateX(0); opacity: 1; }
  to { transform: translateX(100%); opacity: 1; }
}


</style>


