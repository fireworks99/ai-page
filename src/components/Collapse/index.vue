<template>
  <div class="collapse_wrapper">

    <div class="header" @click="fold = !fold">
      <div class="title">{{title}}</div>
      <div class="right">
        <i class="el-icon-arrow-down" v-show="fold"></i>
        <i class="el-icon-arrow-up" v-show="!fold"></i>
      </div>
    </div>

    <div :class="[ 'content', { fold } ]">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "Collapse",
  props: {
    title: {
      type: String,
      required: true,
      default: ""
    },
    is_fold: {
      type: Boolean,
      required: false,
      default: false
    }
  },
  data() {
    return {
      fold: false
    }
  },
  mounted() {
    this.fold = !!this.is_fold;
  },
  beforeDestroy() {

  },
  methods: {

  }
}
</script>

<style lang='scss' scoped>
.collapse_wrapper {
  border: 1px solid rgba(0, 0, 0, 0.2);
  border-radius: 0.5rem;

  .header {
    padding: 0.75rem 1rem;
    display: flex;
    justify-content: space-between;
    cursor: pointer;

    &:hover {
      color: rgb(22, 93, 255);
    }
  }

  .content {
    padding: 0 1rem;
    max-height: 9999px;
    overflow: hidden;
    transition: all 0.1s linear;

    &.fold {
      max-height: 0;
    }

  }
}
</style>