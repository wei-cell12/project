// 自定义配置文件
const initConfig = {
  baseDir: __dirname, // 云函数根目录地址
  customUtil: {
    // 你自己的工具包，写这里后即可通过customUtil.xxx调用
  }
};
module.exports = initConfig;