<template>
  <div :class="$store.state.ismobile? 'mobile-puzzle': 'pc-puzzle'">
    <Notification
      v-if="showNotification"
      :showTime="2000"
      :message="notificationMessage"
      @close="showNotification = false"
    />  
    <div class="puzzle">
      <div class="puzzle-bg">
        <div class="puzzle-stage">{{ language['puzzleEventStage' + (currentLevel + 1)] }}</div>
        <div class="puzzle-area">
          <div class="puzzle-pre" @click="preLevel"></div>
          <div class="content">
            <div class="board-wrap" ref="boardWrapRef">
              <div class="board" ref="boardRef" :style="boardStyle">
                <div
                  v-for="i in 9"
                  :key="'puzzle-content' + i"
                  class="cell"
                  :class="{ highlight: dragPiece && dragPiece.level === currentLevel && i - 1 === dragPiece.index }"
                  :style="cellStyle(i - 1)"
                >
                  <div
                    v-if="dragPiece && dragPiece.level === currentLevel && i - 1 === dragPiece.index && !isPlaced(currentLevel, i - 1)"
                    class="highlight-overlay"
                  ></div>
                </div>
                <div v-if="!levelCompleted(currentLevel)"  class="cover"></div>
                <div
                  v-if="!levelCompleted(currentLevel)"
                  v-for="idx in placed[currentLevel]"
                  :key="'puzzle-overlay-'+idx"
                  class="piece-overlay"
                  :style="overlayPieceStyle(currentLevel, idx)"
                ></div>
              </div>
            </div>
          </div>
          <div class="puzzle-next" @click="nextLevel"></div>
        </div>
      </div>
      <div v-if="dragPiece" class="drag-ghost" :style="dragGhostStyle"></div>
<!--      <button v-if="isTest" @click="awardPiece">完成一个任务，获取拼图块</button>-->
      <div class="puzzle-bag">
        <div class="bag-list" ref="bagRef">
          <div
            v-for="p in bag"
            :key="'puzzle-bag' + p.id"
            class="bag-item"
            :class="{ active: dragPiece && dragPiece.id === p.id }"
            :style="bagPieceStyle(p)"
            @mousedown.prevent="onDragStart(p, $event)"
            @touchstart.prevent="onDragStart(p, $event)"
          >
          </div>
        </div>
      </div>
      <div class="puzzle-btn-area">
        <div class="puzzle-btn" @click="openPuzzleRecords">{{ language['puzzleEventRewardsRecord'] }}</div>
        <div class="puzzle-btn" @click="openPuzzleTasks">{{ language['puzzleEventObtainFragments'] }}</div>
      </div>
    </div>
  </div>
</template>
<script>
import { mapState, mapMutations, mapGetters } from "vuex";
import Notification from '@/components/Notification.vue'
const GRID = 3
function makeId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}
export default {
  name: 'Puzzle',
  components: {
    Notification
  },
  props: {
    boardPx: { type: Number, default: 539 }, // PC 棋盘尺寸（px）
    boardRem: { type: Number, default: 2.3 }, // WAP 棋盘尺寸（rem），默认 2.62rem（一般 1rem=100px 对应 262px）
    fragmentsPx: { type: Number, default: 180 }, // 背包碎片尺寸（px）
    fragmentsRem: { type: Number, default: 1 }, // 背包碎片尺寸（rem）
  },
  data() {
    return {
      // 当前关卡索引，示例：0 表示第1关
      currentLevel: 0,
      showNotification: false,
      notificationMessage: '',
      // 正在拖拽的拼图块对象，示例：{ id:'abc', level:0, index:0 }
      dragPiece: null,
      // 拖拽起点指针坐标，示例：{ x: 120, y: 300 } 或 null
      dragOrigin: null,
      // 拖拽位移（相对起点），示例：{ x: 0, y: 0 }
      dragPos: { x: 0, y: 0 },
      // 拖拽跟随预览块的屏幕 X 坐标，示例：0
      dragGhostX: 0,
      // 拖拽跟随预览块的屏幕 Y 坐标，示例：0
      dragGhostY: 0,
      // 当前棋盘的像素尺寸（正方形边长），示例：420
      boardPixel: 0,
      // 已拥有的碎片标识集合，例如 ["0-0","0-1","2-5"]  用于测试生成不同碎片时，不会生成重复的拼图碎片
      owned: [],
      isDebug: process.env.VUE_APP_DEBUG,
      rootFontSize: 16,
    }
  },
  computed: {
    // 从 Vuex 获取拼图状态
    ...mapState(['placed', 'bag']),
    ...mapGetters(["language"]),
    isTest() {
      return this.isDebug === "true";
    },
    /**
     * 是否为移动端视图
     * @returns {boolean}
     */
    isMobile() {
      return !!(this.$store && this.$store.state && this.$store.state.ismobile)
    },
    /**
     * 当前关卡使用的图片资源列表
     * 移动端与 PC 使用不同的图片路径
     * @returns {string[]}
     */
    images() {
      if (this.isMobile) {
        return [
          require('@/assets/wap/common/puzzle/pp1.png'),
          require('@/assets/wap/common/puzzle/pp2.png'),
          require('@/assets/wap/common/puzzle/pp3.png'),
          require('@/assets/wap/common/puzzle/pp4.png'),
        ]
      }
      return [
        require('@/assets/pc/common/puzzle/pp1.png'),
        require('@/assets/pc/common/puzzle/pp2.png'),
        require('@/assets/pc/common/puzzle/pp3.png'),
        require('@/assets/pc/common/puzzle/pp4.png'),
      ]
    },
    //完成关卡后的图片
    completedImages() {
      if (this.isMobile) {
        return [
          require('@/assets/wap/common/puzzle/pp1_all.png'),
          require('@/assets/wap/common/puzzle/pp2_all.png'),
          require('@/assets/wap/common/puzzle/pp3_all.png'),
          require('@/assets/wap/common/puzzle/pp4_all.png'),
        ]
      }
      return [
        require('@/assets/pc/common/puzzle/pp1_all.png'),
        require('@/assets/pc/common/puzzle/pp2_all.png'),
        require('@/assets/pc/common/puzzle/pp3_all.png'),
        require('@/assets/pc/common/puzzle/pp4_all.png'),
      ]
    },
    /**
     * 每格像素尺寸（用于切图与定位） PC和WAP尺寸都换算成px
     * @returns {number}
     */
    cellSize() {
      return this.boardPixel / GRID
    },
    /**
     * 棋盘容器的内联样式：尺寸与背景图
     * @returns {Object}
     */
    boardStyle() {
      return {
        width: this.isMobile ? `${this.boardRem}rem` : `${this.boardPixel}px`,
        height: this.isMobile ? `${this.boardRem}rem` : `${this.boardPixel}px`,
        backgroundImage: `url(${(this.levelCompleted(this.currentLevel) ? this.completedImages : this.images)[this.currentLevel]})`,
        backgroundSize: `cover`,
        backgroundPosition: `center`,
      }
    },
    /**
     * 拖拽跟随预览块样式（固定定位、按格裁切）
     * @returns {Object}
     */
    dragGhostStyle() {
      if (!this.dragPiece) return {}
      const style = {
        position: 'fixed',
        left: this.dragGhostX + 'px',
        top: this.dragGhostY + 'px',
        width: this.isMobile ? `${this.fragmentsRem}rem` : `${this.fragmentsPx}px`,
        height: this.isMobile ? `${this.fragmentsRem}rem` : `${this.fragmentsPx}px`,  
        backgroundRepeat: 'no-repeat',
        zIndex: 10000,
        pointerEvents: 'none',
      }
      const dir = this.isMobile ? 'wap' : 'pc'
      const levelNo = this.dragPiece.level + 1
      const tileNo = String(this.dragPiece.index + 1).padStart(2, '0')
      try {
        const img = require(`@/assets/${dir}/common/puzzle/pp${levelNo}_${tileNo}.png`)
        style.backgroundImage = `url(${img})`
        style.backgroundSize = 'cover'
        style.backgroundPosition = 'center'
      } catch (e) {
        console.log('dragGhostStyle error', e)
      }
      return style
    },
  },
  methods: {
    // 绑定 Vuex 变更
    ...mapMutations({
      setPlaced: 'PUZZLE_SET_PLACED',
      addBag: 'PUZZLE_ADD_BAG',
      removeBagById: 'PUZZLE_REMOVE_BAG_BY_ID',
    }),
    updateRootFontSize() {
      this.rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
      if (this.isMobile) {
        this.boardPixel = this.remToPx(this.boardRem)
      }else {
        this.boardPixel = this.boardPx
      }
    },
    remToPx(rem) {
      return rem * this.rootFontSize
    },
    addOwned(key) {
      if (!this.owned.includes(key)) {
        this.owned.push(key);
      }
    },
    /**
     * 切换当前关卡并更新棋盘像素尺寸
     * @param {number} i 关卡索引（从 0 开始）
     */
    switchLevel(i) {
      this.currentLevel = i
    },
    /**
     * 切换前一个关卡
     */
    preLevel(){
      if(this.currentLevel === 0){
        return;
      }else {
        this.switchLevel(this.currentLevel -1 );
      }
    },
    /**
     * 切换后一个关卡
     */
    nextLevel(){
      if(this.currentLevel === this.images.length - 1){
        return;
      }else {
        this.switchLevel(this.currentLevel +1 );
      }
    },
    /**
     * 计算某个格子的绝对定位样式
     * @param {number} idx 格子索引（0~8）
     * @returns {{width:string,height:string,left:string,top:string}}
     */
    cellStyle(idx) {
      return {
        width: `${this.cellSize}px`,
        height: `${this.cellSize}px`,
        left: (idx % GRID) * this.cellSize + 'px',
        top: Math.floor(idx / GRID) * this.cellSize + 'px',
      }
    },
    /**
     * 覆盖整图显示已放置碎片（按端区分资源，失败时裁剪整图作为降级）
     * @param {number} level
     * @param {number} idx
     * @returns {Object}
     */
    overlayPieceStyle(level, idx) {
      const dir = this.isMobile ? 'wap' : 'pc'
      const levelNo = level + 1
      const tileNo = String(idx + 1).padStart(2, '0')
      let url
      try {
        url = require(`@/assets/${dir}/common/puzzle/pp${levelNo}__all_${tileNo}.png`)
      } catch (e) {
        console.log('overlayPieceStyle error: ' + e)
        url = this.images[level]
      }
      const style = {
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${url})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        zIndex: 4,
        pointerEvents: 'none',
      }
      return style
    },
    /**
     * 背包中的拼图块样式
     * @param {{id:string,level:number,index:number}} p 拼图块
     * @returns {Object} 内联样式对象
     */
    bagPieceStyle(p) {
      const dir = this.isMobile ? 'wap' : 'pc'
      const levelNo = p.level + 1
      const tileNo = String(p.index + 1).padStart(2, '0')
      let img
      try {
        img = require(`@/assets/${dir}/common/puzzle/pp${levelNo}_${tileNo}.png`)
      } catch (e) {
        img = this.images[p.level]
        console.log("bagPieceStyle error: " + e)
      }
      const style = {
        flex: this.isMobile ? `0 0 ${this.fragmentsRem}rem` : `0 0 ${this.fragmentsPx}px`,
        width: this.isMobile ? `${this.fragmentsRem}rem` : `${this.fragmentsPx}px`,
        height: this.isMobile ? `${this.fragmentsRem}rem` : `${this.fragmentsPx}px`,
        backgroundImage: `url(${img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
      if (this.dragPiece && this.dragPiece.id === p.id) {
        style.opacity = '0'
      }
      return style
    },
    /**
     * 判断某一关是否完成
     * @param {number} level 关卡索引
     * @returns {boolean} 是否已放满 3x3
     */
    levelCompleted(level) {
      const arr = this.placed[level]
      return Array.isArray(arr) && arr.length === GRID * GRID
    },
    /**
     * 判断某格子是否已被成功放置
     * @param {number} level 关卡索引
     * @param {number} idx   格子索引
     * @returns {boolean}
     */
    isPlaced(level, idx) {
      const arr = this.placed[level]
      return Array.isArray(arr) && arr.includes(idx)
    },
    /**
     * 发放一个未拥有且未放置的随机拼图块到背包
     */
    awardPiece() {
      const candidates = []
      for (let l = 0; l < 4; l++) {
        for (let i = 0; i < GRID * GRID; i++) {
          const key = `${l}-${i}`
          if (!this.owned.includes(key) && !this.placed[l].includes(i)) {
            candidates.push({ level: l, index: i })
          }
        }
      }
      if (!candidates.length) return
      const pick = candidates[Math.floor(Math.random() * candidates.length)]
      const id = makeId()
      const piece = { id, level: pick.level, index: pick.index }
      this.addOwned(`${pick.level}-${pick.index}`)
      this.addBag(piece)
    },
    /**
     * 开始拖拽背包中的拼图块，绑定全局移动与结束事件
     * @param {{id:string,level:number,index:number}} p 拼图块
     * @param {MouseEvent|TouchEvent} e 指针事件
     */
    onDragStart(p, e) {
      this.dragPiece = { ...p }
      const rect = e.type.startsWith('touch') ? e.touches[0] : e
      this.dragOrigin = { x: rect.clientX, y: rect.clientY }
      this.dragPos = { x: 0, y: 0 }
      const pieceW = this.isMobile ? this.remToPx(this.fragmentsRem) : this.fragmentsPx
      this.dragGhostX = this.dragOrigin.x - pieceW / 2
      this.dragGhostY = this.dragOrigin.y - pieceW / 2
      window.addEventListener('mousemove', this.onDragMove)
      window.addEventListener('mouseup', this.onDragEnd)
      window.addEventListener('touchmove', this.onDragMove, { passive: false })
      window.addEventListener('touchend', this.onDragEnd)
    },
    /**
     * 拖拽移动中：更新位移与拖拽预览位置，并尝试吸附
     * @param {MouseEvent|TouchEvent} e 指针事件
     */
    onDragMove(e) {
      if (!this.dragPiece) return
      const point = e.type.startsWith('touch') ? e.touches[0] : e
      const dx = point.clientX - this.dragOrigin.x
      const dy = point.clientY - this.dragOrigin.y
      this.dragPos = { x: dx, y: dy }
      const pieceW = this.isMobile ? this.remToPx(this.fragmentsRem) : this.fragmentsPx
      this.dragGhostX = point.clientX - pieceW / 2
      this.dragGhostY = point.clientY - pieceW / 2
      this.trySnapAt(point.clientX, point.clientY)
    },
    /**
     * 拖拽结束：在指针位置尝试吸附并清理事件
     * @param {MouseEvent|TouchEvent} e 指针事件
     */
    onDragEnd(e) {
      if (!this.dragPiece) return
      const pieceW = this.isMobile ? this.remToPx(this.fragmentsRem) : this.fragmentsPx
      const pt = e && e.type && e.type.startsWith('touch')
        ? (e.changedTouches && e.changedTouches[0])
        : e
      const pointerX = pt && typeof pt.clientX === 'number'
        ? pt.clientX
        : (this.dragOrigin.x + this.dragPos.x + pieceW / 2)
      const pointerY = pt && typeof pt.clientY === 'number'
        ? pt.clientY
        : (this.dragOrigin.y + this.dragPos.y + pieceW / 2)
      this.trySnapAt(pointerX, pointerY)
      this.cleanupDrag()
    },
    /**
     * 在给定指针坐标下，若落点在棋盘内且格子匹配，则吸附并落子
     * @param {number} pointerX 屏幕 X 坐标
     * @param {number} pointerY 屏幕 Y 坐标
     */
    trySnapAt(pointerX, pointerY) {
      if (!this.dragPiece) return
      const board = this.$refs.boardRef
      const boardRect = board.getBoundingClientRect()
      const inside =
        pointerX >= boardRect.left &&
        pointerX < boardRect.right &&
        pointerY >= boardRect.top &&
        pointerY < boardRect.bottom
      if (inside && this.dragPiece.level === this.currentLevel) {
        const relX = pointerX - boardRect.left
        const relY = pointerY - boardRect.top
        let col = Math.floor(relX / this.cellSize)
        let row = Math.floor(relY / this.cellSize)
        col = Math.max(0, Math.min(GRID - 1, col))
        row = Math.max(0, Math.min(GRID - 1, row))
        const targetIdx = row * GRID + col
        if (targetIdx === this.dragPiece.index && !this.isPlaced(this.currentLevel, targetIdx)) {
          // if (this.levelCompleted(this.currentLevel)) {
          //   //完成关卡触发逻辑
          // }
          this.removeBagById(this.dragPiece.id)
          this.$store.dispatch('placePuzzlePiece', {
            level: this.currentLevel,
            index: targetIdx,
            beforeRequest: () => {
              this.showSuccessToast(`${this.language['puzzleEventPlacedSuccess']}`);
              this.setPlaced({ level: this.currentLevel, index: targetIdx });
            }
          })
          this.cleanupDrag()
        }
      }
    },
    /**
     * 清理拖拽状态与事件监听
     */
    cleanupDrag() {
      this.dragPiece = null
      this.dragOrigin = null
      this.dragPos = { x: 0, y: 0 }
      window.removeEventListener('mousemove', this.onDragMove)
      window.removeEventListener('mouseup', this.onDragEnd)
      window.removeEventListener('touchmove', this.onDragMove)
      window.removeEventListener('touchend', this.onDragEnd)
    },
    /**
     * 显示成功提示并在 1.2s 后自动消失
     * @param {string} msg 成功提示文案
     */
    showSuccessToast(msg) {
      this.notificationMessage = msg
      this.showNotification = true
    },
    openPuzzleRecords() {
      this.$store.dispatch('openPuzzleRewardRecords')
    },
    openPuzzleTasks() {
      this.$store.dispatch('openPuzzleTasksDialog')
    },
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.updateRootFontSize)
  },
  mounted() {
    this.updateRootFontSize()
    window.addEventListener('resize', this.updateRootFontSize)
    
  },
}
</script>
<style scoped lang="scss">
.pc-puzzle{
  display: flex;
  flex-direction: column;
  align-items: center;
  .puzzle {
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    .puzzle-bg{
      margin-left: -40px;
      margin-bottom: 10px;
      width: 1530px;
      height: 801px;
      background: url("~@/assets/pc/common/puzzle/puzzle-bg.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      .puzzle-stage {
        position: absolute;
        top: 90px;
        left: 9px;
        color: #744114;
        width: 265px;
        height: 55px;
        font-size: 53px;
        font-weight: bold;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        text-transform: uppercase;
      }
      .puzzle-area{
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin-left: 86px;
        margin-top: 42px;
        .puzzle-pre{
          cursor: pointer;
          width: 132px;
          height: 132px;
          background: url("~@/assets/pc/common/puzzle/pre.png") no-repeat center;
          background-size: 100% 100%;
        }
        .content {
          margin: 83px 55px;
          max-width: 7.5rem;
          display: flex;
          gap: 20px;
          flex-wrap: nowrap;
          flex-direction: column;
          align-items: center;
          .board-wrap {
            width: 690px;
            height: 539px;
            display: flex;
            align-items: center;
            justify-content: center;
            //background: url("~@/assets/pc/common/puzzle/board-wrap.png") no-repeat center;
            //background-size: 100% 100%;
          }
          .board {
            position: relative;
            //box-shadow: 0 0 0 2px #b9b1a6 inset;
          }
          .cell {
            position: absolute;
            //box-shadow: 0 0 0 1px rgba(255,255,255,0.25) inset;
            z-index: 2;
          }
          .cell.highlight {
            //box-shadow: 0 0 0 3px #fff710 inset;
          }
          .placed {
            width: 100%;
            height: 100%;
            background-repeat: no-repeat;
            position: absolute;
            inset: 0;
            z-index: 3;
          }
          .cover {
            position: absolute;
            inset: 0;
            background: rgba(0,0,0,0.3);
            z-index: 2;
            pointer-events: none;
          }
          .highlight-overlay {
            position: absolute;
            inset: 0;
            //box-shadow: 0 0 0 3px #fff710 inset;
            z-index: 3;
            pointer-events: none;
          }

        }
        .puzzle-next{
          cursor: pointer;
          width: 132px;
          height: 132px;
          background: url("~@/assets/pc/common/puzzle/next.png") no-repeat center;
          background-size: 100% 100%;
        }
      }
    }
    .puzzle-bag {
      display: flex;
      flex-direction: column;
      width: 1340px;
      height: 200px;
      .bag-list {
        width: 100%;
        position: relative;
        display: flex;
        flex-direction: row;
        align-items: center;
        overflow-x: hidden;
        overflow-y: hidden;
        white-space: nowrap;
        gap: 10px;
      }
      .bag-item {
        position: relative;
        background-repeat: no-repeat;
        touch-action: none;
        user-select: none;
        will-change: transform;
        display: flex;
        align-items: flex-start;
        justify-content: flex-end;
      }
      .bag-item.active {
        outline: 2px solid #fff710;
      }
    }
    .puzzle-btn-area{
      //margin-top: 0px;
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      justify-content: center;
      width: 1868px;
      height: 323px;
      background: url("~@/assets/pc/common/puzzle/puzzle-btn-area.png") no-repeat center;
      background-size: 100% 100%;
      .puzzle-btn{
        margin: 65px 80px 0 80px;
        color: #402019;
        font-size: 30px;
        display: flex;
        //align-items: center;
        justify-content: center;
        line-height: 115px;
        font-weight: bold;
        text-transform: uppercase;
        padding-bottom: 10px;
        cursor: pointer;
        width: 457px;
        height: 98px;
        background-size: 100% 100%;
        background: url("~@/assets/pc/common/puzzle/puzzle-btn.png") no-repeat center;
        background-size: 100% 100%;
      }
    }
    .drag-ghost {
      //box-shadow: 0 0 0 1px rgba(255,255,255,0.25) inset;
      will-change: left, top;
    }
  }
}
.mobile-puzzle{
  display: flex;
  flex-direction: column;
  align-items: center;
  .puzzle {
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    .puzzle-bg{
      margin-top: 0.1rem;
      margin-left: -0.4rem;
      width: 6.5rem;
      height: 3.38rem;
      background: url("~@/assets/wap/common/puzzle/puzzle-bg.png") no-repeat center;
      background-size: 100% 100%;
      position: relative;
      .puzzle-stage {
        position: absolute;
        top: 0.39rem;
        left: 0.1rem;
        color: #744114;
        width: 1.05rem;
        height: 0.22rem;
        font-size: 0.2rem;
        font-weight: bold;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        text-transform: uppercase;
      }
      .puzzle-area{
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        margin-left: 0.4rem;
        margin-top: 0.53rem;
        .puzzle-pre{
          cursor: pointer;
          width: 0.69rem;
          height: 0.69rem;
          background: url("~@/assets/wap/common/puzzle/pre.png") no-repeat center;
          background-size: 100% 100%;
        }
        .content {
          margin: 0 0.5rem;
          max-width: 7.5rem;
          display: flex;
          gap: 0.2rem;
          flex-wrap: nowrap;
          flex-direction: column;
          align-items: center;
          .board-wrap {
            //width: 2.32rem;
            //height: 2.32rem;
            display: flex;
            align-items: center;
            justify-content: center;
            //background: url("~@/assets/wap/common/puzzle/board-wrap.png") no-repeat center;
            //background-size: 100% 100%;
          }
          .board {
            position: relative;
          }
          .cell {
            position: absolute;
            z-index: 2;
          }
          .cell.highlight {
          }
          .placed {
            width: 100%;
            height: 100%;
            background-repeat: no-repeat;
            position: absolute;
            inset: 0;
            z-index: 3;
          }
          .cover {
            position: absolute;
            inset: 0;
            background: rgba(0,0,0,0.3);
            z-index: 2;
            pointer-events: none;
          }
          .highlight-overlay {
            position: absolute;
            inset: 0;
            z-index: 3;
            pointer-events: none;
          }
        }
        .puzzle-next{
          cursor: pointer;
          width: 0.69rem;
          height: 0.69rem;
          background: url("~@/assets/wap/common/puzzle/next.png") no-repeat center;
          background-size: 100% 100%;
        }
      }
    }
    .puzzle-bag {
      margin-top: 0.05rem;
      display: flex;
      flex-direction: column;
      width: 6.1rem;
      height: 1.05rem;
      .bag-list {
        width: 100%;
        position: relative;
        display: flex;
        flex-direction: row;
        align-items: center;
        overflow-x: hidden;
        overflow-y: hidden;
        white-space: nowrap;
        gap: 0.1rem;
      }
      .bag-item {
        position: relative;
        background-repeat: no-repeat;
        touch-action: none;
        user-select: none;
        will-change: transform;
        display: flex;
        align-items: flex-start;
        justify-content: flex-end;
      }
      .bag-item.active {
        outline: 0.02rem solid #fff710;
      }
    }
    .puzzle-btn-area{
      //margin-top: -0.3rem;
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      justify-content: center;
      width: 6.46rem;
      height: 1.12rem;
      background: url("~@/assets/wap/common/puzzle/puzzle-btn-area.png") no-repeat center;
      background-size: 100% 100%;
      .puzzle-btn{
        margin: 0.25rem 0.3rem 0 0.3rem;
        color: #402019;
        font-size: 0.12rem;
        display: flex;
        //align-items: center;
        justify-content: center;
        line-height: 0.39rem;
        font-weight: bold;
        text-transform: uppercase;
        padding-bottom: 0.02rem;
        cursor: pointer;
        width: 1.58rem;
        height: 0.34rem;
        background-size: 100% 100%;
        background: url("~@/assets/wap/common/puzzle/puzzle-btn.png") no-repeat center;
        background-size: 100% 100%;
      }
    }
    .drag-ghost {
      will-change: left, top;
    }
  }
}
</style>
