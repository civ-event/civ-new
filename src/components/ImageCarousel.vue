<template>
  <div :class="ismobile ? 'carousel-wap' : 'carousel-pc'">
    <div class="carousel-arrow carousel-arrow-left" @click="prev"></div>
    <div class="carousel-bg">
      <div class="carousel-inner">
        <transition-group :name="transitionName" tag="div" class="carousel-track">
          <img
            class="carousel-img"
            :src="images[currentIndex]"
            :key="currentIndex"
            alt=""
          />
        </transition-group>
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
      timer: null,
      transitionName: "carousel-slide-left",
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
      this.transitionName = "carousel-slide-right";
      this.currentIndex =
        (this.currentIndex - 1 + this.images.length) % this.images.length;
      this.restartAutoplay();
    },
    next() {
      this.transitionName = "carousel-slide-left";
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.restartAutoplay();
    },
    goTo(index) {
      this.transitionName =
        index > this.currentIndex
          ? "carousel-slide-left"
          : "carousel-slide-right";
      this.currentIndex = index;
      this.restartAutoplay();
    },
    startAutoplay() {
      this.stopAutoplay();
      if (this.images.length > 1) {
        this.timer = setInterval(() => {
          this.transitionName = "carousel-slide-left";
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
    width: 670px;
    height: 414px;
    background: url("~@/assets/pc/common/2/carousel-bg.png") no-repeat center;
    background-size: 100% 100%;
    .carousel-inner {
      margin: 11px 11px;
      width: 646px;
      height: 388px;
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
      }
    }
    .carousel-dots {
      position: absolute;
      bottom: 20px;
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
    margin-right: -2px;
    width: 47px;
    height: 63px;
    background: url("~@/assets/pc/common/2/prev.png") no-repeat center;
    background-size: 100% 100%;
  }
  .carousel-arrow-right {
    margin-left: -2px;
    width: 47px;
    height: 63px;
    background: url("~@/assets/pc/common/2/next.png") no-repeat center;
    background-size: 100% 100%;
  }

}


</style>

<style lang="scss">
// 向左滑动（下一张）：新图从右侧滑入，旧图向左滑出
.carousel-slide-left-enter-active,
.carousel-slide-left-leave-active {
  transition: transform 0.5s ease;
}

.carousel-slide-left-enter {
  transform: translateX(100%);
}

.carousel-slide-left-leave-to {
  transform: translateX(-100%);
}

// 向右滑动（上一张）：新图从左侧滑入，旧图向右滑出
.carousel-slide-right-enter-active,
.carousel-slide-right-leave-active {
  transition: transform 0.5s ease;
}

.carousel-slide-right-enter {
  transform: translateX(-100%);
}

.carousel-slide-right-leave-to {
  transform: translateX(100%);
}
</style>
