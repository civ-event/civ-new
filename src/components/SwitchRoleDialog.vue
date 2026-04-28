<template>
  <div
    class="switch-role-dialog"
    v-if="$store.state.showSwitchRoleDialog"
  >
    <div class="cont">
      <h4 class="cont-title">{{ language.popCurrentCharacter }}</h4>
      <div class="switch-role-tips" v-if="$store.state.showSwitchRoleDialogTips">{{ language.popSwitchRoleTip }}</div>
      <div class="body">
        <div v-for="(item, index) in $store.state.bindedRoles" :key="index + 'bindedRoles'" >
          <div class="role-data" @click="$store.dispatch('switchRole', {role_id: item.roleId, server_id: item.serverId})">
            <div class="role-name">{{ item.roleName }}</div>
            <div class="role-info">
              <div class="uid">{{ language.popUid }}{{ item.roleId }}</div>
              <div class="server-level">
                <div class="server">{{ item.servername }}</div>
                <div class="level">{{ language.popLevel }}{{ item.roleLevel }}</div>
              </div>
            </div>
            <div class="selected" v-if="item.roleId === $store.state.roleId"></div>
            <div class="unselected" v-if="item.roleId != $store.state.roleId"></div>
          </div>
          <hr class="line" v-if="index!= ($store.state.bindedRoles.length - 1)">
        </div>
      </div>
<!--      <div class="add-role" @click="$store.dispatch('showBindRole')">{{ language.popAddRole }}</div>-->
    </div>
    <img
      class="close"
      :src="require('@/assets/wap/common/pop/bind-role/close.png')"
      alt=""
      @click="handleClose"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "SwitchRoleDialog",
  components: {

  },
  computed: {
    ...mapGetters(["language"]),
  },
  methods: {
    handleClose() {
      // 通过 $emit 发送事件到父组件
      this.$emit('close');
    },
  }
};
</script>

<style scoped lang="scss">
.pc-home{
  .switch-role-dialog {
    width: 4.58rem;
    height: 3.52rem;
    background: url("~@/assets/wap/common/pop/switch-role/bg.png")
    no-repeat center;
    background-size: cover;
    position: relative;
    .cont {
      width: 4.38rem;
      margin: 0 auto;
      .cont-title {
        margin-top: 0.3rem;
        color: #3d326b;
        font-size: 0.24rem;
        font-weight: 500;
        width: 100%;
        height: 0.35rem;
      }
      .switch-role-tips{
        position: absolute;
        top: 0.55rem;
        left: 50%;
        background: rgba(0, 0, 0, 0.75);
        color: #ffffff;
        margin-top: 0.25rem;
        width: 4.38rem;
        height: 2.2rem;
        transform: translateX(-50%);
        font-size: 0.24rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        font-weight: bold;
      }
      .body {
        margin-top: 0.15rem;
        width: 100%;
        height: 2.2rem;
        display: flex;
        overflow-y: auto;
        overflow-x: hidden;
        flex-direction: column;
        flex-wrap: nowrap;
        .role-data{
          cursor: pointer;
          width: 4.38rem;
          height: 0.64rem;
          .role-name{
            float: left;
            width: 1.2rem;
            font-size: 0.24rem;
            color: #797979;
            font-weight: 500;
            overflow: hidden;
            text-overflow: ellipsis;
            text-align: left;
            line-height: 0.64rem;
          }
          .role-info{
            float: left;
            margin-top: 0.05rem;
            margin-left: 0.05rem;
            font-size: 0.18rem;
            color: #797979;
            display: flex;
            flex-direction: column;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: flex-start;
            text-align: left;
            width: 2.6rem;
            .server-level{
              display: flex;
              flex-direction: row;
              flex-wrap: nowrap;
              justify-content: center;
              align-items: center;
              .server{
                width: 1.8rem;
              }
              .level{
                margin-left: 0.02rem;
                width: 0.8rem;
              }
            }
          }
          .selected{
            float: left;
            width: 0.33rem;
            height: 0.29rem;
            margin-right: 0.2rem;
            margin-top: 0.15rem;
            background: url("~@/assets/wap/common/pop/switch-role/selected.png") no-repeat center;
            background-size: cover;
          }
          .unselected{
            width: 0.33rem;
            height: 0.29rem;
            margin-right: 0.2rem;
          }
        }
        .line {
          margin: 0 0.15rem;
        }
        & .scrollbox {
          padding-right: 0rem !important;
        }
      }
      .add-role {
        cursor: pointer;
        font-weight: 600;
        font-size: 0.18rem;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        margin: 0.26rem auto 0 auto;
        width: 2.06rem;
        height: 0.63rem;
        background: url("~@/assets/wap/common/pop/switch-role/add-role.png") no-repeat center;
        background-size: cover;
      }
    }

    .close {
      width: 0.44rem;
      height: 0.43rem;
      position: absolute;
      top: -0.07rem;
      right: -0.07rem;
    }
  }
}
.mobile-home{
  .switch-role-dialog {
    width: 4.58rem;
    height: 3.52rem;
    background: url("~@/assets/wap/common/pop/switch-role/bg.png")
    no-repeat center;
    background-size: cover;
    position: relative;
    .cont {
      width: 4.38rem;
      margin: 0 auto;
      .cont-title {
        margin-top: 0.3rem;
        color: #3d326b;
        font-size: 0.24rem;
        font-weight: 500;
        width: 100%;
        height: 0.35rem;
      }
      .switch-role-tips{
        position: absolute;
        top: 0.55rem;
        left: 50%;
        background: rgba(0, 0, 0, 0.75);
        color: #ffffff;
        margin-top: 0.25rem;
        width: 4.38rem;
        height: 2.2rem;
        transform: translateX(-50%);
        font-size: 0.24rem;
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        justify-content: center;
        align-items: center;
        font-weight: bold;
      }
      .body {
        margin-top: 0.15rem;
        width: 100%;
        height: 2.2rem;
        display: flex;
        overflow-y: scroll;
        flex-direction: column;
        flex-wrap: nowrap;
        .role-data{
          display: flex;
          width: 4.38rem;
          height: 0.64rem;
          .role-name{
            float: left;
            width: 1.2rem;
            flex-grow: 1;
            font-size: 0.24rem;
            color: #797979;
            font-weight: 500;
            overflow: hidden;
            text-overflow: ellipsis;
            text-align: left;
            line-height: 0.64rem;
          }
          .role-info{
            float: left;
            margin-top: 0.05rem;
            margin-left: 0.05rem;
            font-size: 0.18rem;
            color: #797979;
            display: flex;
            flex-direction: column;
            flex-wrap: nowrap;
            justify-content: center;
            align-items: flex-start;
            text-align: left;
            width: 2.6rem;
            .server-level{
              display: flex;
              flex-direction: row;
              flex-wrap: nowrap;
              justify-content: center;
              align-items: center;
              .server{
                width: 1.8rem;
              }
              .level{
                margin-left: 0.02rem;
                width: 0.8rem;
              }
            }
          }
          .selected{
            float: left;
            width: 0.33rem;
            height: 0.29rem;
            margin-top: 0.15rem;
            margin-right: 0.2rem;
            background: url("~@/assets/wap/common/pop/switch-role/selected.png") no-repeat center;
            background-size: cover;
          }
          .unselected{
            width: 0.33rem;
            height: 0.29rem;
            margin-right: 0.2rem;
          }
        }
        .line {
          margin: 0 0.1rem;
        }
        & .scrollbox {
          padding-right: 0rem !important;
        }
      }
      .add-role {
        font-weight: 600;
        font-size: 0.18rem;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        margin: 0.26rem auto 0 auto;
        width: 2.06rem;
        height: 0.63rem;
        background: url("~@/assets/wap/common/pop/switch-role/add-role.png") no-repeat center;
        background-size: cover;
      }
    }

    .close {
      width: 0.44rem;
      height: 0.43rem;
      position: absolute;
      top: -0.07rem;
      right: -0.07rem;
    }
  }
}
</style>
