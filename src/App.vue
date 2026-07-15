<template>
  <div id="app" :class="isMobile ? 'mobile' : 'pc'">
    <router-view/>
  </div>
</template>

<script>
import { checkMobile } from './utils/service';

export default {
  data() {
    return {
      isMobile: false
    }
  },
  mounted() {
    this.handleResize();
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    handleResize() {
      this.isMobile = checkMobile();
      this.$store.commit("SET_IS_MOBILE", this.isMobile);
    }
  }
}

</script>

<style>

</style>
