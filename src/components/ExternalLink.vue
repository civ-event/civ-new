<template>
  <a
    :href="isNativeApp ? undefined : href"
    :target="isNativeApp ? undefined : '_blank'"
    @click="handleClick"
  ><slot /></a>
</template>

<script>
import { callBridgeReady, BridgeMethod } from "@/utils/jsBridge";

export default {
  name: "ExternalLink",
  props: {
    href: {
      type: String,
      default: "",
    },
  },
  computed: {
    isNativeApp() {
      const os = this.$store.state.urlParams.os;
      return os === "android" || os === "ios";
    },
  },
  methods: {
    handleClick(e) {
      if (this.isNativeApp) {
        e.preventDefault();
        callBridgeReady(BridgeMethod.OPEN_EXTERNAL_URL, this.href);
      }
    },
  },
};
</script>
