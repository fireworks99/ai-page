<template>
  <div class="home_wrapper">

    <div class="home_container">

      <Sidebar :active-tab.sync="activeTab" />

      <div class="main-content">

        <div class="mc_wrapper">

          <MHeader />

          <div class="chat" v-if="activeTab !== 'bi-hdd-stack'">

            <MainDialogue :kb_chat="activeTab === 'bi-database'" />

            <div :class="['spring', { half: dataLen === 0 }]"></div>

            <IntroSelf v-show="dataLen === 0"/>

            <BottomInput />

          </div>

          <div class="kbm_wrapper" v-else>
            <div class="kbm">
              <Knowledge />
            </div>
          </div>

        </div>

      </div>

    </div>

  </div>
</template>

<script>
import MainDialogue from "@/components/MainDialogue/index.vue";
import BottomInput from "@/components/BottomInput/index.vue";
import Sidebar from "@/components/Sidebar/index.vue";
import Knowledge from "@/components/Knowledge/index.vue";
import MHeader from "@/components/MHeader/index.vue";
import IntroSelf from "@/components/IntroSelf/index.vue";
import { mapState } from 'vuex';

export default {
  name: "Home",//Just for debug
  components: {
    MainDialogue,
    BottomInput,
    Sidebar,
    Knowledge,
    MHeader,
    IntroSelf
  },
  data() {
    return {
      activeTab: "bi-chat"
    }
  },
  computed: {
    ...mapState({
      dataLen: 'dataLen'
    })
  },
  mounted() {

  },
  beforeDestroy() {

  },
  methods: {

  }
}
</script>

<style lang='scss' scoped>
.home_wrapper {
  height: 100%;
  padding: 16px;
  box-sizing: border-box;

  .home_container {
    height: 100%;
    display: flex;
    background: linear-gradient(to bottom, #dde7ff, #e3e5f5);
    border-radius: 32px;

    .main-content {
      flex: 1;
      // background: linear-gradient(to bottom, #dde7ff, #e3e5f5);
      border-top-right-radius: 32px;
      border-bottom-right-radius: 32px;

      .mc_wrapper {
        height: 100%;
        border-radius: 32px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
        background: #fff;

        .chat {
          height: 100%;
          display: flex;
          flex-direction: column;

          .spring {
            width: 100%;
            flex-grow: 1;

            &.half {
              flex-grow: 0.5;
            }
          }
        }

        .kbm_wrapper {
          padding: 32px 0;
          box-sizing: border-box;
          height: 100%;

          .kbm {
            height: 100%;
            overflow: auto;
          }
        }
      }
    }
  }
}
</style>