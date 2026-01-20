<template>
  <view style="width: 100%; height: 100vh;">
    <web-view :src="link"></web-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      link: ''
    }
  },
  onLoad(options) {
    // 接收外链并解码
    this.link = decodeURIComponent(options.link)
  }
}
</script>

<style>
page {
  width: 100%;
  height: 100%;
}
</style>