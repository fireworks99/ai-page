<template>
  <div class="kb_wrapper" style="pointer-events: none">

    <div class="kb_container">

      <div class="item">
        <div class="des">请选择或新建知识库：</div>
        <div class="other">
          <el-select v-model="whichKB" @change="loadKBInfo">
            <el-option v-for="item in options" :key="item.value" :label="item.label"
              :value="item.value">
            </el-option>
          </el-select>
        </div>
      </div>

      <div class="newkb" v-if="whichKB === 0">

        <div class="item">
          <div class="des">新建知识库名称</div>
          <div class="other">
            <el-input v-model="newKB.name" placeholder="新知识库名称，不支持中文命名"></el-input>
          </div>
        </div>

        <div class="item">
          <div class="des">知识库简介</div>
          <div class="other">
            <el-input v-model="newKB.intro" placeholder="知识库简介，方便Agent查找"></el-input>
          </div>
        </div>

        <div class="item">
          <div class="des">向量库类型</div>
          <div class="other">
            <el-select v-model="newKB.vector">
              <el-option v-for="item in vectorOptions" :key="item" :label="item" :value="item">
              </el-option>
            </el-select>
          </div>
        </div>

        <div class="item">
          <div class="des">Embeddings模型</div>
          <div class="other">
            <el-select v-model="newKB.model">
              <el-option v-for="item in modelOptions" :key="item" :label="item" :value="item">
              </el-option>
            </el-select>
          </div>
        </div>

        <el-button @click="createKB">新建</el-button>

      </div>

      <div class="oldkb" v-else>

        <div class="item">
          <div class="des">请输入知识库介绍:</div>
          <div class="other">
            <el-input type="textarea" :rows="3" placeholder="请输入知识库介绍" v-model="nowKB.intro">
            </el-input>
          </div>
        </div>

        <div class="item">
          <div class="des">上传知识文件：</div>
          <div class="other">
            <el-upload class="upload-demo" drag :action="`${baseAPI}/knowledge_base/upload_docs`"
              multiple :auto-upload="false" ref="upload"
              accept=".html,.htm,.mhtml,.md,.json,.jsonl,.csv,.pdf,.docx,.ppt,.pptx,.png,.jpg,.jpeg,
              .bmp,.eml,.msg,.rst,.rtf,.txt,.xml,.epub,.odt,.tsv,.xlsx,.xls,.xlsd,.ipynb,.py,.srt,.toml,.enex">
              <i class="el-icon-upload"></i>
              <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
              <div class="el-upload__tip" slot="tip">
                单个文件不能超过200MB，支持HTML, HTM, MHTML, MD, MD, JSON, JSONL, CSV,
                PDF, DOCX, PPT, PPTX, PNG, JPG, JPEG, BMP, EML, MSG, RST, RTF, TXT,
                XML, EPUB, ODT, TSV, EML, MSG, EPUB, XLSX, XLS, XLSD, IPYNB, ODT,
                PY, RST, RTF, SRT, TOML, TSV, DOCX, XML, PPT, PPTX, ENEX
              </div>
            </el-upload>
          </div>
        </div>

        <div class="item">
          <Collapse title="文件处理配置">
            <div class="row">

              <div class="content_item">
                <div class="des">单段文本最大长度：</div>
                <div class="other">
                  <el-input-number v-model="chunk_size"></el-input-number>
                </div>
              </div>

              <div class="content_item">
                <div class="des">相邻文本重合长度：</div>
                <div class="other">
                  <el-input-number v-model="chunk_overlap"></el-input-number>
                </div>
              </div>

              <div class="content_item">
                <el-checkbox v-model="checked">开启中文标题加强</el-checkbox>
              </div>

            </div>
          </Collapse>
        </div>

        <div class="item">
          <el-button :disabled="uploadFiles.length === 0" @click="addFilesToKB">添加文件到知识库</el-button>
        </div>

        <div class="separator"></div>

        <div class="item" v-show="tableFiles.length > 0">
          知识库 <span class="inline-code">{{ nowKB.name }}</span> 中已有文件:
        </div>

        <div class="item">
          <div style="padding: 1rem; background-color: rgba(28, 131, 225, 0.1); 
                      color: rgb(0, 66, 128); border-radius: 0.5rem;">
            <span v-if="tableFiles.length > 0">知识库中包含源文件与向量库，请从下表中选择文件后操作</span>
            <span v-else>知识库 {{ nowKB.name }} 中暂无文件</span>
          </div>
        </div>

        <div class="item" v-show="tableFiles.length > 0">
          <el-table :data="tableFiles" :height="300" highlight-current-row
            @current-change="handleCurrentChange">
            <el-table-column type="index" label="序号" width="50" align="center"></el-table-column>
            <el-table-column prop="file_name" label="文档名称" width="300"
              show-overflow-tooltip></el-table-column>
            <el-table-column prop="document_loader" label="文档加载器" width="200"></el-table-column>
            <el-table-column prop="text_splitter" label="分词器" width="240"></el-table-column>
            <el-table-column prop="docs_count" label="文档数量" align="center"></el-table-column>
            <el-table-column prop="in_folder" label="源文件" align="center">
              <template slot-scope="scope">
                {{ scope.row.in_folder ? '√' : '×' }}
              </template>
            </el-table-column>
            <el-table-column prop="in_db" label="向量库" align="center">
              <template slot-scope="scope">
                {{ scope.row.in_db ? '√' : '×' }}
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="item" v-show="tableFiles.length > 0">
          <div class="btn-group">
            <el-button @click="downloadSelectedFile" :disabled="!selectedFile">下载选中文档</el-button>
            <el-button :disabled="!selectedFile || selectedFile.in_db">重新添加至向量库</el-button>
            <el-button @click="deleteSelectedFile(false)"
              :disabled="!selectedFile || !selectedFile.in_db">从向量库删除</el-button>
            <el-button type="primary" @click="deleteSelectedFile(true)"
              :disabled="!selectedFile">从知识库删除</el-button>
          </div>
        </div>

        <div class="separator"></div>

        <div class="item">
          <div style="display: flex; justify-content: space-between;">
            <el-tooltip class="item" effect="dark" placement="top-start"
              content="无需上传文件，通过其它方式将文档拷贝到对应知识库content目录下，点击本按钮即可重建知识库。">
              <el-button type="primary" @click="recreate">依据源文件重建向量库</el-button>
            </el-tooltip>
            <el-button type="danger" @click="confirmDelete">删除知识库</el-button>
          </div>
        </div>

        <div class="item" v-show="rec.ing">
          <div class="loading">
            <span class="el-icon-loading" style="margin-right: 8px;"></span>
            <span>向量库重构中，请耐心等待，勿刷新或关闭页面。</span>
          </div>
          <div style="font-size: 14px; margin-top: 16px; height: 20px;">{{ rec.info }}</div>
          <div class="other">
            <el-progress :percentage="rec.progress"></el-progress>
          </div>
        </div>

      </div>

    </div>

  </div>
</template>

<script>
import { listkbs, createkb, listFilesByKBName, deletekb, uploadDocsToKB, downloadDoc, deleteDocs } from '@/api/knowledge';
import { llmRequest, processStream } from '@/utils/service';
import Collapse from '@/components/Collapse/index.vue';

export default {
  components: {
    Collapse
  },
  data() {
    return {
      whichKB: null,
      options: [
        { value: 0, label: "新建知识库", intro: "", name: "新建知识库", files: 0, vs_type: '', embed_model: '' }
      ],
      newKB: {
        name: "",
        intro: "",
        vector: "faiss",
        model: "bge-m3",
        files: 0
      },
      vectorOptions: ['faiss', 'milvus', 'zilliz', 'pg', 'relyt', 'es', 'milvus_kwargs', 'chromadb'],
      modelOptions: ['bge-m3'],
      nowKB: { name: "", intro: "", value: "", label: "", files: 0, vs_type: '', embed_model: '' },
      baseAPI: window.APP_CONFIG.BASE_API,
      chunk_size: 750,
      chunk_overlap: 150,
      checked: false,
      fold: false,
      uploadFiles: [],
      tableFiles: [],
      selectedFile: null,
      rec: {
        ing: false,
        info: '',
        progress: 0
      }
    }
  },
  mounted() {
    window.knowledge = this;
    // this.init();
  },
  beforeDestroy() {

  },
  methods: {
    loadKBFiles(name) {
      llmRequest(listFilesByKBName, name, data => {
        this.tableFiles = [].concat(...data);
      }, false, "获取文件列表失败");
    },
    loadKBInfo(id) {
      this.nowKB = JSON.parse(JSON.stringify(this.options.find(item => item.value === id)));
      this.nowKB.value && (this.loadKBFiles(this.nowKB.name));
    },
    init() {
      llmRequest(listkbs, null, data => {
        this.options.splice(0);
        this.options.unshift({ value: 0, label: "新建知识库", intro: "", name: "新建知识库", files: 0, vs_type: '', embed_model: '' });
        data.forEach(item => {
          this.options.unshift({
            value: item.id,
            label: `${item.kb_name} (${item.vs_type} @ ${item.embed_model})`,
            intro: item.kb_info,
            name: item.kb_name,
            files: item.file_count,
            vs_type: item.vs_type,
            embed_model: item.embed_model
          })
        });
        this.whichKB = this.options[0].value;
        this.nowKB = JSON.parse(JSON.stringify(this.options[0]));
        this.nowKB.value && (this.loadKBFiles(this.nowKB.name));

        //等el-upload组件渲染完
        setTimeout(() => {
          //这里是个“引用”，非常巧妙、方便！
          this.uploadFiles = this.$refs.upload.uploadFiles;
        });

      }, false, "获取知识库失败");
    },
    createKB() {
      const { name, intro, vector, model } = this.newKB;
      llmRequest(createkb, {
        "knowledge_base_name": name,
        "vector_store_type": vector,
        "kb_info": intro,
        "embed_model": model
      }, () => {
        this.init();  //更新当前显示的知识库
      }, true, "创建失败", true, "创建成功");
    },
    confirmDelete() {
      this.$confirm('确认删除当前知识库?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        llmRequest(deletekb, this.nowKB.name, () => {
          const index = this.options.findIndex(item => item.value === this.nowKB.value);
          this.options.splice(index, 1);
          this.whichKB = this.options[0].value;
          this.nowKB = JSON.parse(JSON.stringify(this.options[0]));
          this.nowKB.value && (this.loadKBFiles(this.nowKB.name));
        }, true, "删除失败", true, "删除成功");
      });
    },
    addFilesToKB() {
      const formData = new FormData();
      const files = Array.from(this.uploadFiles);
      files.forEach(file => {
        // console.log(file.raw instanceof File);
        formData.append("files", file.raw);
      });
      formData.append("knowledge_base_name", this.nowKB.name);
      formData.append("override", true);
      formData.append("to_vector_store", true);
      formData.append("chunk_size", this.chunk_size);
      formData.append("chunk_overlap", this.chunk_overlap);

      llmRequest(uploadDocsToKB, formData, () => {
        this.loadKBFiles(this.nowKB.name);
      }, true, "上传失败", true, "上传成功");
    },
    handleCurrentChange(curr) {
      // console.log(curr);
      this.selectedFile = curr;
    },
    downloadSelectedFile() {
      downloadDoc({
        knowledge_base_name: this.nowKB.name,
        file_name: this.selectedFile.file_name,
        preview: false
      }).then(res => {
        if (res.status === 200) {
          const data = res.data;
          const url = window.URL.createObjectURL(new Blob([data]));
          const a = document.createElement('a');
          a.style.display = 'none';
          a.href = url;
          a.setAttribute('download', this.selectedFile.file_name);
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(a.href);
          document.body.removeChild(a);
        } else {
          this.$message.error("下载失败");
        }
      }).catch(err => {
        this.$message.error(err);
      });
    },
    deleteSelectedFile(delete_content) {
      llmRequest(deleteDocs, {
        knowledge_base_name: this.nowKB.name,
        file_names: [this.selectedFile.file_name],
        delete_content,
        not_refresh_vs_cache: false
      }, () => {
        this.loadKBFiles(this.nowKB.name);
      }, false, "删除失败", true, "删除成功");
    },
    recreate() {
      this.rec.ing = true;
      const that = this;
      processStream("/knowledge_base/recreate_vector_store", {
        knowledge_base_name: this.nowKB.name,
        allow_empty_kb: true,
        vs_type: this.nowKB.vs_type,
        embed_model: this.nowKB.embed_model,
        chunk_size: this.chunk_size,
        chunk_overlap: this.chunk_overlap,
        zh_title_enhance: false,
        not_refresh_vs_cache: false
      }, null, null, () => {
        that.$message.success("重建向量库完成");
        setTimeout(() => {
          that.rec = { ing: false, info: '', progress: 0 };
        }, 500);
      }, removeT => ({ data: JSON.parse(removeT)}), parseData => {
        const data = parseData.data;
        if (data && data.code === 200) {
          that.rec.info = data.msg;
          that.rec.progress = (data.finished * 100 / data.total).toFixed(0);
        }
      });
    }
  }
}
</script>

<style lang='scss' scoped>
.kb_wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;

  .kb_container {
    margin: 24px 16px 160px 16px;
    width: 100%;
    max-width: 48rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;

    .item {
      .des {
        font-size: 14px;
        margin-bottom: 4px;
      }
    }

    .newkb {
      border: 1px solid rgba(0, 0, 0, 0.2);
      border-radius: 0.5rem;
      padding: calc(1em - 1px);
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .oldkb {
      display: flex;
      flex-direction: column;
      gap: 1rem;

      .item {
        .row {
          display: flex;
          &:last-child {
            margin-bottom: 1rem;
          }

          .content_item {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
        }

        .btn-group {
          display: flex;
          justify-content: space-between;
        }
      }

      .separator {
        width: 100%;
        height: 1px;
        background-color: rgb(204, 204, 204);
        margin: 2rem 0;
      }
    }

    .inline-code {
      color: rgb(9, 171, 59);
      overflow-wrap: break-word;
      background-color: #fafafa;
      font-family: "Courier New", Courier, "Courier New Local", monospace;
      padding: 0.2em 0.4em;
      border-radius: 0.25rem;
    }
  }
}
</style>

<style lang="scss">
.kb_wrapper {
  .kb_container {
    .item {
      .el-select {
        width: 100%;
      }

      .el-upload {
        width: 100%;

        .el-upload-dragger {
          width: 100%;
        }
      }

      .el-checkbox__label {
        font-size: 16px;
      }
    }
  }
}
</style>