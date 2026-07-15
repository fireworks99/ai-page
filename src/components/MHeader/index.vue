<template>
  <div class="mobile_header">
    <div class="left" @click="openSidebar">
      <img src="@/assets/img/unfold.svg" alt="" draggable="false">
    </div>
    <div class="center">
      <img src="@/assets/img/title.png" alt="">
    </div>
    <div class="right">
      <el-dropdown @command="handleCommand" trigger="click">
        <span class="el-dropdown-link">
          <i class="el-icon-more"></i>
        </span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="deleteDialogue">删除对话</el-dropdown-item>
          <el-dropdown-item disabled>新建对话</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
import emitter from '@/mitt';

export default {
  name: "MHeader",
  data() {
    return {

    }
  },
  mounted() {

  },
  beforeDestroy() {

  },
  methods: {
    openSidebar() {
      emitter.emit("openSidebar");
    },
    handleCommand(command) {
      if(command === 'deleteDialogue') {
        emitter.emit("clearDialogue");
      }
    }
  }
}
</script>

<style lang='scss' scoped>
.mobile_header {
  display: flex;
  align-items: center;
  padding: 1rem;
  box-shadow: 0px 2px 2px rgba(0, 0, 0, 0.1);
  display: none;

  .left {
    display: flex;
  }
  .center {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 32px;

    img {
      height: 160%;
    }
  }
  .right {
    margin-left: auto;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>