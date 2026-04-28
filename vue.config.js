module.exports = {
  lintOnSave: false,
  productionSourceMap: false,
  devServer: {
    port: 8080,
    proxy: {
      //代理
      "/v2.0.0/front/": {
        target: "https://api-cstp.oasgames.com",
        changeOrigin: true,
      },
    },
  },
};
