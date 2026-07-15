<template>
  <div class="bottom_input_outside">
    <div class="bottom_input_wrapper">

      <div class="text">

        <div :class="{ active: isActive }">
          <div class="darkBorderBg"></div>
          <div class="darkBorderBg"></div>
          <div class="darkBorderBg"></div>
        </div>

        <div class="bottom_input_container">

          <textarea name="" id="chatInput" rows="2" v-model="inputValue" @keydown="handleKeydown"
            placeholder="请输入对话内容，换行请使用Shift+Enter。"></textarea>

          <div class="settings">

            <div class="left_item">
              <!-- <el-tooltip class="item" effect="dark" 
                content="调用新模型 DeepSeek-R1，解决推理问题" placement="left">
                <div :class="['left_radio', {ds: model === 'deepseek-r1:14b'}]" @click="toggleDS">
                  <div style="margin-right: 6px; display: flex; align-items: center;">
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none"
                      xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M2.656 17.344c-1.016-1.015-1.15-2.75-.313-4.925.325-.825.73-1.617 1.205-2.365L3.582 10l-.033-.054c-.5-.799-.91-1.596-1.206-2.365-.836-2.175-.703-3.91.313-4.926.56-.56 1.364-.86 2.335-.86 1.425 0 3.168.636 4.957 1.756l.053.034.053-.034c1.79-1.12 3.532-1.757 4.957-1.757.972 0 1.776.3 2.335.86 1.014 1.015 1.148 2.752.312 4.926a13.892 13.892 0 0 1-1.206 2.365l-.034.054.034.053c.5.8.91 1.596 1.205 2.365.837 2.175.704 3.911-.311 4.926-.56.56-1.364.861-2.335.861-1.425 0-3.168-.637-4.957-1.757L10 16.415l-.053.033c-1.79 1.12-3.532 1.757-4.957 1.757-.972 0-1.776-.3-2.335-.86zm13.631-4.399c-.187-.488-.429-.988-.71-1.492l-.075-.132-.092.12a22.075 22.075 0 0 1-3.968 3.968l-.12.093.132.074c1.308.734 2.559 1.162 3.556 1.162.563 0 1.006-.138 1.298-.43.3-.3.436-.774.428-1.346-.008-.575-.159-1.264-.449-2.017zm-6.345 1.65l.058.042.058-.042a19.881 19.881 0 0 0 4.551-4.537l.043-.058-.043-.058a20.123 20.123 0 0 0-2.093-2.458 19.732 19.732 0 0 0-2.458-2.08L10 5.364l-.058.042A19.883 19.883 0 0 0 5.39 9.942L5.348 10l.042.059c.631.874 1.332 1.695 2.094 2.457a19.74 19.74 0 0 0 2.458 2.08zm6.366-10.902c-.293-.293-.736-.431-1.298-.431-.998 0-2.248.429-3.556 1.163l-.132.074.12.092a21.938 21.938 0 0 1 3.968 3.968l.092.12.074-.132c.282-.504.524-1.004.711-1.492.29-.753.442-1.442.45-2.017.007-.572-.129-1.045-.429-1.345zM3.712 7.055c.202.514.44 1.013.712 1.493l.074.13.092-.119a21.94 21.94 0 0 1 3.968-3.968l.12-.092-.132-.074C7.238 3.69 5.987 3.262 4.99 3.262c-.563 0-1.006.138-1.298.43-.3.301-.436.774-.428 1.346.007.575.159 1.264.448 2.017zm0 5.89c-.29.753-.44 1.442-.448 2.017-.008.572.127 1.045.428 1.345.293.293.736.431 1.298.431.997 0 2.247-.428 3.556-1.162l.131-.074-.12-.093a21.94 21.94 0 0 1-3.967-3.968l-.093-.12-.074.132a11.712 11.712 0 0 0-.71 1.492z"
                        fill="currentColor" stroke="currentColor" stroke-width=".1"></path>
                      <path
                        d="M10.706 11.704A1.843 1.843 0 0 1 8.155 10a1.845 1.845 0 1 1 2.551 1.704z"
                        fill="currentColor" stroke="currentColor" stroke-width=".2"></path>
                    </svg>
                  </div>
                  深度思考 (R1)
                </div>
              </el-tooltip> -->
            </div>

            <div class="right_wrapper">
              <div class="submit" @click="submitQuestion">
                <img src="@/assets/img/submit.png" alt="">
              </div>
            </div>

          </div>
        </div>

      </div>

      <!-- <div class="delete">
        <el-button icon="el-icon-delete" @click="emitClearDialogue"></el-button>
      </div> -->

      <div class="anno">内容由AI生成，仅供参考</div>

    </div>
  </div>

</template>

<script>
import emitter from '@/mitt';

export default {
  name: "BottomInput",
  data() {
    return {
      inputValue: "",
      isActive: false,
      model: "deepseek-r1:14b"
    }
  },
  watch: {
    model(val) {
      this.$store.commit("SET_MODEL", val);
    }
  },
  mounted() {
    this.initTextarea();
    emitter.on("GotAnswer", () => {
      this.isActive = false;
    });
    emitter.on("BottomActive", () => {
      this.isActive = true;
    });
  },
  beforeDestroy() {
    emitter.off("GotAnswer");
    emitter.off("BottomActive");
  },
  methods: {
    initTextarea() {
      const textarea = document.getElementById("chatInput");

      textarea.addEventListener("input", () => {
        // Reset height to auto to calculate the new height based on content
        textarea.style.height = "auto";

        const newHeight = Math.min(textarea.scrollHeight - 8 - 8, 128); // Max height: 128px
        textarea.style.height = `${newHeight}px`;
      });
    },
    submitQuestion() {
      emitter.emit("quiz", this.inputValue);
      this.isActive = true;
      this.inputValue = "";
    },
    handleKeydown(event) {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        this.submitQuestion();
        const textarea = document.getElementById("chatInput");
        textarea && (textarea.style.height = "auto");
      }
      // Shift+Enter 默认换行，无需处理
    },
    emitClearDialogue() {
      emitter.emit("clearDialogue");
    },
    toggleDS() {
      this.model = this.model === "deepseek-r1:14b" ? "qwen2:7b" : "deepseek-r1:14b";
    }
  }
}
</script>

<style lang='scss' scoped>
@import "@/assets/styles/variables.scss";

.bottom_input_outside {
  position: sticky;
  left: 0px;
  bottom: 0px;
  width: 100%;
  background-color: #fff;
  border-radius: 32px;
}

.bottom_input_wrapper {
  margin: auto;
  max-width: 48rem;
  padding: 1rem;
  padding-bottom: 32px;
  display: flex;
  position: relative;

  .text {
    flex: 1;
    border-radius: 0.5rem;
    display: flex;
    background-color: $bg-color;
    position: relative;

    .darkBorderBg {
      height: 100%;
      width: 100%;
      position: absolute;
      overflow: hidden;
      z-index: -1;
      /* Border Radius */
      border-radius: 0.5rem;
      filter: blur(3px);
    }

    .darkBorderBg {
      &::before {
        content: "";
        z-index: -2;
        text-align: center;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) rotate(82deg);
        position: absolute;
        width: 800px;
        height: 800px;
        background-repeat: no-repeat;
        background-position: 0 0;
        background-image: conic-gradient(
          rgba(0, 0, 0, 0),
          #4b7afe,
          rgba(0, 0, 0, 0) 10%,
          rgba(0, 0, 0, 0) 50%,
          #4b7afe,
          rgba(0, 0, 0, 0) 60%
        );
        transition: all 2s;
      }
    }

    @keyframes rotate-animation {
      0% {
        transform: translate(-50%, -50%) rotate(0deg);
      }
      100% {
        transform: translate(-50%, -50%) rotate(360deg);
      }
    }

    & > .active > .darkBorderBg::before {
      animation: rotate-animation 4s linear infinite;
    }

    .bottom_input_container {
      flex: 1;
      padding: 10px;
      display: flex;
      flex-direction: column;

      textarea {
        resize: none;
        padding: 8px;
        width: calc(100% - 8px - 8px);
        background-color: transparent;
        border-style: none;
        outline: none;
        overflow-y: auto;
        max-height: 128px;
        font-size: 18px;
      }

      .settings {
        display: flex;
        align-items: center;
        margin-top: 8px;

        .left_item {
          cursor: pointer;

          &:hover {
            .left_radio {
              background-color: #e0e4ed;

              &.ds {
                background-color: #c3daf8;
              }
            }
          }

          .left_radio {
            // pointer-events: none;

            display: flex;
            border: 1px solid rgba(0, 0, 0, 0.12);
            border-radius: 14px;
            background-color: #fff;
            padding: 0 7px;
            height: 28px;
            line-height: 28px;
            font-size: 12px;
            color: #4c4c4c;

            &.ds {
              color: #4d6bfe;
              border: 1px solid rgba(0, 122, 255, 0.15);
              background-color: #dbeafe;
            }
          }
        }

        .right_wrapper {
          flex: 1;
          display: flex;
          justify-content: flex-end;
          align-items: center;

          .submit {
            height: 24px;
            cursor: pointer;

            img {
              width: 24px;
              height: 24px;
            }
          }
        }
      }
    }
  }

  .anno {
    position: absolute;
    bottom: 8px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 12px;
    color: rgb(163, 163, 163);
    margin: 2px 0;
  }
}
</style>