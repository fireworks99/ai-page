<template>
  <div>
    <div class="sidebar_wrapper" :class="{ expanded: isSidebarVisible }">

      <div class="sidebar_content">

        <div class="sidebar_inner">

          <div class="header">
            <div class="icon">
              <img src="@/assets/img/logo128.png" alt="">
            </div>
            <div class="text">
              <img src="@/assets/img/title.png" alt="">
            </div>
            <div class="right" @click="isSidebarVisible = false">
              <img src="@/assets/img/fold.svg" alt="">
            </div>
          </div>

          <div class="tabs">

            <div :class="['tab', { active: activeTab === item.icon }]" v-for="item in allTabs"
              :key="item.icon" @click="toggleActiveTab(item.icon)">
              <div class="icon">
                <i :class="`bi ${item.icon}`"></i>
              </div>
              <div class="text">{{ item.name }}</div>
            </div>

          </div>

          <div class="separator"></div>

          <div class="chatOptions">

            <!-- <div class="item" v-if="activeTab !== 'bi-hdd-stack'">
              <div class="text">请选择大语言模型：</div>
              <div class="other">
                <el-select v-model="model">
                  <el-option v-for="item in modelOptions" :key="item" :label="item" :value="item">
                  </el-option>
                </el-select>
              </div>
            </div> -->

            <div class="item" v-if="activeTab === 'bi-database'">
              <div class="text">请选择知识库：</div>
              <div class="other">
                <el-select v-model="whichKB">
                  <el-option v-for="item in kbOptions" :key="item.value" :label="item.label"
                    :value="item.value">
                  </el-option>
                </el-select>
              </div>
            </div>

            <div class="item" v-if="activeTab === 'bi-database'">
              <div class="text">匹配知识条数：</div>
              <div class="other">
                <el-input-number v-model="top_k" :min="1" :max="20"></el-input-number>
              </div>
            </div>

            <div class="item" v-if="activeTab === 'bi-database'">
              <div class="text">知识匹配分数阈值：</div>
              <div class="other">
                <el-slider v-model="score_threshold" :min="0" :max="2" :step="0.01" :marks="marks"
                  :show-tooltip="false"></el-slider>
              </div>
            </div>

            <div class="item" v-if="activeTab === 'bi-database'">
              <div class="text"></div>
              <div class="other">
                <el-checkbox v-model="return_direct">仅返回检索结果</el-checkbox>
              </div>
            </div>

          </div>

        </div>

        <div class="sidebar_fold" v-show="!isSidebarVisible">
          <div class="icon" @click="isSidebarVisible = true">
            <img src="@/assets/img/logo128.png" alt="" draggable="false">
          </div>

          <div class="unfold_btn" @click="isSidebarVisible = true">
            <img src="@/assets/img/unfold.svg" alt="" draggable="false">
          </div>
        </div>

      </div>

    </div>

    <div id="overlay" v-show="isSidebarVisible && isMobile" @click="isSidebarVisible = false"></div>
  </div>

</template>

<script>
import { llmRequest } from '@/utils/service';
import { listkbs } from '@/api/knowledge';
import emitter from '@/mitt';
import { mapState } from 'vuex';
import { checkMobile } from '@/utils/service';

export default {
  name: "SideBar",
  props: ["activeTab"],
  data() {
    return {
      isSidebarVisible: true,
      allTabs: [
        { icon: "bi-chat", name: "多功能对话" },
        { icon: "bi-database", name: "知识库对话" },
        { icon: "bi-hdd-stack", name: "知识库管理" },
      ],
      whichKB: null,
      kbOptions: [],
      nowKB: { name: "", intro: "", value: "", label: "", files: 0 },
      top_k: 3,
      score_threshold: 2,
      return_direct: false,
      modelOptions: ["qwen2:7b", "deepseek-r1:14b"],
      model: "qwen2:7b"
    }
  },
  computed: {
    ...mapState({
      isMobile: "is_mobile"
    }),
    marks() {
      return {
        [this.score_threshold]: {
          style: { color: '#409eff' },
          label: this.score_threshold
        }
      }
    }
  },
  watch: {
    whichKB(val) {
      this.nowKB = JSON.parse(JSON.stringify(this.kbOptions.find(item => item.value === val)));
    },
    "nowKB.name"(val) {
      this.$store.commit("SET_KB_NAME", val);
    },
    top_k(val) {
      this.$store.commit("SET_TOP_K", val);
    },
    score_threshold(val) {
      this.$store.commit("SET_SCORE_THRESHOLD", val);
    },
    return_direct(val) {
      this.$store.commit("SET_RETURE_DIRECT", val);
    },
    model(val) {
      this.$store.commit("SET_MODEL", val);
    }
  },
  created() {
    this.isSidebarVisible = checkMobile() ? false : true;
  },
  mounted() {
    window.sidebar = this;
    emitter.on("openSidebar", () => {
      this.isSidebarVisible = true;
    });    
  },
  beforeDestroy() {
    emitter.off("openSidebar");
  },
  methods: {
    toggleActiveTab(icon) {
      this.$emit('update:activeTab', icon);
      // if (icon === 'bi-database') {
      //   this.getKBs();
      // }
    },
    getKBs() {
      llmRequest(listkbs, null, data => {
        this.kbOptions.splice(0);
        data.forEach(item => {
          this.kbOptions.unshift({
            value: item.id,
            label: `${item.kb_name} (${item.vs_type} @ ${item.embed_model})`,
            intro: item.kb_info,
            name: item.kb_name,
            files: item.file_count
          })
        });
        this.whichKB = this.kbOptions[0].value;
        this.nowKB = JSON.parse(JSON.stringify(this.kbOptions[0]));
      }, false, "获取知识库失败");
    }
  }
}
</script>

<style lang='scss' scoped>
@import "@/assets/styles/variables.scss";

#overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1;
}

.sidebar_wrapper {
  &:not(.expanded) {
    .unfold {
      opacity: 1;
    }

    .sidebar_content {
      padding: 0;
      // width: 0;
      width: 80px;

      .sidebar_inner {
        opacity: 0;
        width: $sidebar-width;
        padding: 12px 24px;
        box-sizing: border-box;
      }
    }
  }

  .unfold {
    position: fixed;
    z-index: 1;
    top: 24px;
    left: 12px;
    cursor: pointer;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 0.5rem;
    opacity: 0;
    transition: opacity 0.1s ease;

    &:hover {
      background-color: #ececec;
    }
  }

  .sidebar_content {
    height: 100%;
    width: $sidebar-width;
    padding: 12px 24px;
    box-sizing: border-box;

    transition: width 0.1s ease;

    position: relative;

    .sidebar_inner {
      width: calc(#{$sidebar-width} - 24px - 24px);
      transition: opacity 0.3s ease;

      .header {
        display: flex;
        align-items: center;

        .icon {
          display: flex;
          img {
            width: 32px;
            height: 32px;
          }
        }
        .text {
          height: 64px;
          box-sizing: border-box;
          padding: 6px;

          img {
            height: 100%;
          }
        }
        .right {
          margin-left: auto;
          cursor: pointer;

          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.5rem;

          &:hover {
            background-color: #b6ccfe;
          }
        }
      }

      .tabs {
        margin-top: 24px;

        .tab {
          margin: 4px;
          padding: 0 16px 0 24px;
          height: 36px;
          line-height: 36px;
          border-radius: 8px;
          cursor: pointer;

          display: flex;

          i {
            margin-right: 10px;
            font-size: 19px;
          }

          &:hover {
            background-color: rgba(0, 0, 0, 0.2);
          }

          &.active {
            color: rgb(22, 93, 255);
            background-color: rgba(22, 93, 255, 0.2);
          }
        }
      }

      .separator {
        width: 100%;
        height: 1px;
        background-color: #c4c4c4;
        margin: 2rem 0;
      }

      .chatOptions {
        .item {
          margin-bottom: 1rem;

          .text {
            font-size: 14px;
            margin-bottom: 0.25rem;
          }
        }
      }
    }

    .sidebar_fold {
      position: absolute;
      top: 0px;
      height: 100%;
      width: 100%;
      padding: 12px 8px;
      box-sizing: border-box;

      .icon {
        cursor: pointer;
        text-align: center;

        img {
          // width: 100%;
          width: 32px;
          height: 32px;
        }
      }

      .unfold_btn {
        margin: 32px auto;
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 0.5rem;
        display: flex;
        align-items: center;
        justify-content: center;

        &:hover {
          background-color: #b6ccfe;
        }
      }
    }
  }
}
</style>

<!-- 不带scoped -->
<style lang="scss">
.sidebar_wrapper {
  .sidebar_content {
    .sidebar_inner {
      .chatOptions {
        .other {
          .el-input-number,
          .el-select {
            width: 100%;
          }

          .el-select {
            .el-input {
              input {
                background-color: #fff;
                border: 1px solid #dcdfe6;
                font-size: 14px;
              }
            }
          }

          .el-slider {
            margin-right: 10px;
          }

          .el-checkbox {
            .el-checkbox__input {
              .el-checkbox__inner {
                width: 16px;
                height: 16px;
                border: 1px solid #999999;
              }
            }
            .el-checkbox__label {
              font-size: 16px;
            }
          }
        }
      }
    }
  }
}
</style>