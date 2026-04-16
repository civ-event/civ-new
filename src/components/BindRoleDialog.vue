<template>
  <div
    class="bind-role-dialog"
    v-if="$store.state.showBindRoleDialog"
  >
    <div class="cont">
      <h4 class="cont-title">{{ language.popSelectCharacter }}</h4>
      <div class="select-btn" @click="changeSelectRoleDropdown()">
        {{ $store.state.bindRoleDialogRoleId ? $store.state.bindRoleDialogRoleName + ' ' +$store.state.bindRoleDialogServerName : language.popCharacterList }}<i></i>
      </div>
      <div class="body" v-if="$store.state.showSelectRoleDropdown">
        <div class="table-content"
             v-for="(item, index) in $store.state.allRoles"
             :key="index + 'allRoles'"
             @click="bindSwitchRole(item.canBind, item.roleName, item.roleLevel, item.roleId, item.serverName, item.serverId)"
             :class="{disable: item.roleLevel<limitLevel || !item.canBind}"
        >
          <span class="role">{{ item.roleName }}</span>
          <span class="server">{{ item.serverName }}</span>
          <span class="level">{{ language.popLevel }}{{ item.roleLevel }}</span>
        </div>
        <div v-show="$store.state.allRoles.length === 0 && $store.state.bindRoleDialogLoading" class="table-loading"><span>{{ language.loading }}</span></div>
      </div>
      <div class="confirm" @click="bindRole()">{{ language.popConfirm }}</div>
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
  name: "BindRoleDialog",
  components: {

  },
  data(){
    return{
      limitLevel: process.env.VUE_APP_LIMIT_LEVEL,
    }
  },
  computed: {
    ...mapGetters(["language"]),
  },
  methods: {
    handleClose() {
      // 通过 $emit 发送事件到父组件
      this.$emit('close');
    },
    changeSelectRoleDropdown() {
      this.$store.commit("CHANGE_SHOW_SELECT_ROLE_DROPDOWN", !this.$store.state.showSelectRoleDropdown);
    },
    bindSwitchRole(canBind, roleName, roleLevel, roleId, serverName, serverId) {
      if(roleLevel < this.limitLevel || !canBind){
        return;
      }
      this.$store.commit("CHANGE_BIND_ROLE_DIALOG_ROLEID", roleId);
      this.$store.commit("CHANGE_BIND_ROLE_DIALOG_ROLENAME", roleName);
      this.$store.commit("CHANGE_BIND_ROLE_DIALOG_SERVERNAME", serverName);
      this.$store.commit("CHANGE_BIND_ROLE_DIALOG_SERVERID", serverId);
      this.$store.commit("CHANGE_SHOW_SELECT_ROLE_DROPDOWN", !this.$store.state.showSelectRoleDropdown);
    },
    bindRole() {
      if (this.$store.state.bindRoleDialogRoleId && this.$store.state.bindRoleDialogRoleName
        && this.$store.state.bindRoleDialogServerId && this.$store.state.bindRoleDialogServerName){
        this.$store.dispatch('bindRole');
      }else {
        this.showTips(this.language.popSelectRoleTip);
      }
    },
  }
};
</script>

<style scoped lang="scss">
.pc-home{
  .bind-role-dialog {
    width: 4.58rem;
    height: 3.52rem;
    background: url("~@/assets/wap/common/pop/bind-role/bg.png")
    no-repeat center;
    background-size: cover;
    position: relative;
    .cont {
      width: 3.71rem;
      margin: 0 auto;
      .cont-title {
        margin-top: 0.6rem;
        color: #875b3d;
        font-size: 0.24rem;
        font-weight: 500;
        height: 0.65rem;
      }
      .select-btn{
        cursor: pointer;
        margin-top: 0.15rem;
        height: 0.5rem;
        width: 3.21rem;
        border: #a2a4a9 solid 0.01rem;
        color: #797979;
        font-size: 0.24rem;
        line-height: 0.55rem;
        padding-left: 0.2rem;
        padding-right: 0.3rem;
        font-weight: 500;
        text-align: left;
        position: relative;
        overflow: hidden;
        text-overflow: ellipsis;
        i {
          position: absolute;
          right: 0.1rem;
          top: 0.2rem;
          width: 0.21rem;
          height: 0.15rem;
          background: url("~@/assets/wap/common/pop/bind-role/arrow.png") no-repeat center;
          background-size: cover;
        }
      }
      .body {
        position: absolute;
        top: 1.93rem;
        left: 0.44rem;
        width: 3.73rem;
        max-height: 2.8rem;
        overflow-y: auto;
        .table-content {
          width: auto;
          height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.18rem;
          background-color: white;
          color: white;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          cursor: pointer;
          margin: 0;
          & span {
            color: #797979;
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .role {
            flex-grow: 5;
            padding-left: 0.25rem;
            overflow: hidden;
            text-overflow: ellipsis;
            text-align: left;
            border-left: 0.01rem solid #b3b3b2;
            border-bottom: 0.01rem solid #b3b3b2;
          }
          .server {
            flex-grow: 3;
            text-align: left;
            border-bottom: 0.01rem solid #b3b3b2;
          }
          .level {
            flex-grow: 2;
            text-align: left;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.01rem solid #b3b3b2;
          }

        }
        .table-loading{
          width: 100%;
          height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.18rem;
          background-color: white;
          color: white;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          cursor: pointer;
          margin: 0;

          & span {
            color: #797979;
            border: 0.01rem solid #b3b3b2;
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }
        .disable {
          background-color: #dcd7d7 !important; /* 置灰背景色 */
          //pointer-events: none !important; /* 禁止点击事件 */
          cursor: not-allowed;
        }
        & .scrollbox {
          padding-right: 0rem !important;
        }
      }
      .confirm {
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
        background: url("~@/assets/wap/common/pop/bind-role/confirm.png") no-repeat center;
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
  .bind-role-dialog {
    width: 4.58rem;
    height: 3.52rem;
    background: url("~@/assets/wap/common/pop/bind-role/bg.png")
    no-repeat center;
    background-size: cover;
    position: relative;
    .cont {
      width: 3.71rem;
      margin: 0 auto;
      .cont-title {
        margin-top: 0.6rem;
        color: #875b3d;
        font-size: 0.24rem;
        font-weight: 500;
        height: 0.65rem;
      }
      .select-btn{
        margin-top: 0.15rem;
        height: 0.5rem;
        width: 3.21rem;
        border: #a2a4a9 solid 0.01rem;
        color: #797979;
        font-size: 0.24rem;
        line-height: 0.55rem;
        padding-left: 0.2rem;
        padding-right: 0.3rem;
        font-weight: 500;
        text-align: left;
        position: relative;
        overflow: hidden;
        text-overflow: ellipsis;
        i {
          position: absolute;
          right: 0.1rem;
          top: 0.2rem;
          width: 0.21rem;
          height: 0.15rem;
          background: url("~@/assets/wap/common/pop/bind-role/arrow.png") no-repeat center;
          background-size: cover;
        }
      }
      .body {
        position: absolute;
        top: 1.93rem;
        left: 0.44rem;
        width: 3.73rem;
        max-height: 2.8rem;
        overflow-y: auto;
        .table-content {
          width: auto;
          height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.18rem;
          background-color: white;
          color: white;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          margin: 0;
          & span {
            color: #797979;
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .role {
            flex-grow: 5;
            padding-left: 0.25rem;
            overflow: hidden;
            text-overflow: ellipsis;
            text-align: left;
            border-left: 0.01rem solid #b3b3b2;
            border-bottom: 0.01rem solid #b3b3b2;
          }
          .server {
            flex-grow: 3;
            text-align: left;
            border-bottom: 0.01rem solid #b3b3b2;
          }
          .level {
            flex-grow: 2;
            text-align: left;
            border-right: 0.01rem solid #b3b3b2;
            border-bottom: 0.01rem solid #b3b3b2;
          }

        }
        .table-loading {
          width: auto;
          height: 0.4rem;
          text-align: center;
          font-weight: bold;
          font-size: 0.18rem;
          background-color: white;
          color: white;
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          margin: 0;
          & span {
            border: 0.01rem solid #b3b3b2;
            color: #797979;
            line-height: 0.4rem;
            flex: 1;
            box-sizing: border-box;
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
          }
        }
        .disable {
          background-color: #dcd7d7 !important; /* 置灰背景色 */
          //pointer-events: none !important; /* 禁止点击事件 */
          cursor: not-allowed;
        }
        & .scrollbox {
          padding-right: 0rem !important;
        }
      }
      .confirm {
        font-weight: 600;
        font-size: 0.18rem;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        margin: 0.26rem auto 0 auto;
        width: 2.06rem;
        height: 0.63rem;
        background: url("~@/assets/wap/common/pop/bind-role/confirm.png") no-repeat center;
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
