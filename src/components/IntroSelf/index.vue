<template>
  <div class="intro_wrapper">

    <div class="title">
      <div class="icon">
        <img src="@/assets/img/logo128.png" alt="">
        <img src="@/assets/img/title.png" alt="">
      </div>
      <div class="text">
        我是Genimi，很高兴见到你！
      </div>
    </div>

    <div class="sub_title">
      我可以帮你写代码、写作各种创意内容，请把你的任务交给我吧~
    </div>

  </div>
</template>

<script>
export default {
  name: "IntroSelf",
}
</script>

<style lang='scss' scoped>
.intro_wrapper {

  // height: 100%;//这里对应两种样式

  padding: 0 32px;
  width: calc(100% - 64px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .title {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;

    .icon {
      img {
        height: 64px;
      }
    }

    .text {
      font-size: 24px;
      font-weight: 500;
    }
  }

  .sub_title {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #404040;
    margin: 8px 0 20px;
    font-size: 14px;
  }
}
</style>