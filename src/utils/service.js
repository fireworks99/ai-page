import Vue from 'vue';
import emitter from '@/mitt';
import MarkdownIt from 'markdown-it';
import DOMPurify from 'dompurify';
import multimdTable from 'markdown-it-multimd-table';
import markdownItLinkAttributes from "markdown-it-link-attributes";
import mk from 'markdown-it-katex';
import hljs from 'markdown-it-highlightjs';

export class TreeNode {
  constructor(parent, value) {
    this.parent = parent;
    this.value = value;
    this.children = [];
  }

  traverse() {
    const ans = [];
    let p = this;
    while (p.value) {
      ans.unshift(p.value);
      p = p.parent;
    }
    return ans;
  }

  // 销毁整棵树
  destroy() {
    // 递归销毁所有子节点
    this.children.forEach(child => child.destroy());

    // 清除当前节点的引用
    if (this.parent) {
      // 从父节点的 children 数组中移除当前节点
      this.parent.children = this.parent.children.filter(child => child !== this);
    }

    // 清除当前节点的属性
    this.parent = null;
    this.value = null;
    this.children = null;
  }
}

export function addNode(parent, val) {
  const node = new TreeNode(parent, val);
  parent.children.push(node);
  return node;
}

export function llmRequest(requestMethod, params, successCB, needLoading = true, failInfo = '失败', successNotice = false, successInfo = '成功', loadingInfo = '加载中...') {

  let loading = null;
  if (needLoading) {
    loading = Vue.prototype.$loading({
      lock: true,
      text: loadingInfo,
      spinner: 'el-icon-loading',
      background: 'rgba(0, 0, 0, 0.7)'
    });
  }
  requestMethod(params).then(res => {
    needLoading && loading.close();
    if (res.status === 200 && res.data && res.data.code === 200) {
      const msg = res && res.data && res.data.msg;
      successNotice && Vue.prototype.$message.success(msg || successInfo);
      successCB && successCB(res.data.data);
    } else {
      const msg = res && res.data && res.data.msg;
      Vue.prototype.$message.error(msg || failInfo);
    }
  }).catch(err => {
    needLoading && loading.close();
    console.warn(err && err.responce && err.responce.data && err.responce.data.detail || err);
    Vue.prototype.$message.error(failInfo);
  })
}

function extractText(chunk) {
    return (
        chunk?.candidates?.[0]?.content?.parts
            ?.map(part => part.text ?? "")
            .join("") ?? ""
    );
}

export function processStream(api, obj, outVars, beforeCB, doneCB, parseCB, afterCB) {
  fetch(window.APP_CONFIG.BASE_API + api, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(obj),
  })
    .then((response) => {

      if (!response.body) {
        throw new Error("ReadableStream not supported in this browser.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");

      let temOutVars = outVars ? Object.assign(Object.create(Object.getPrototypeOf(outVars)), outVars) : null;
      reader.read().then(function processText({ done, value }) {

        const shutdown = beforeCB && (beforeCB());
        if (shutdown) return;

        if (done) {
          // console.log("Stream complete");
          doneCB && (doneCB());
          return;
        }

        const chunkText = decoder.decode(value, { stream: true });
        let parseData = { docs: undefined, content: "", data: null, error: '' };

        {
          // 分割数据
          const chunks = chunkText.trim().split('data: ');

          chunks.forEach(chunk => {
            if (chunk.trim()) {
              let idx = chunk.lastIndexOf('}');
              let removeT = chunk + '';
              if (idx > 0) {
                removeT = chunk.substring(0, idx + 1);
              } else {
                return;  //: ping - 2025-02-10 08:36:31.266873
              }
              try {
                // 解析 JSON
                // const { docs, content, data, error } = parseCB && parseCB(removeT);
                const content = parseCB && parseCB(removeT);
                // parseData.docs = docs;
                parseData.content += content;
                // parseData.data = data;
                // parseData.error = error;
              } catch (error) {
                // 如果解析失败，跳过该 chunk
                console.log('解析 JSON 失败:', error);
                console.log(chunk);
              }
            }
          });
        }

        temOutVars = afterCB && (afterCB(parseData, temOutVars));

        // 继续读取下一块数据
        return reader.read().then(processText);
      });

    })
    .catch((error) => {
      console.error("Stream error:", error);
    });
}

export function fetchAnswerToDialogue(instance, model, api, val, kb_name = "", top_k = 3, score_threshold = 2, return_direct = false) {
  // 1.准备接口入参
  const messages = [];
  instance.dataList.forEach(item => {
    if (!item.error) {//排除异常QA
      messages.push(
        {
          role: "user",
          content: item.question
        },
        {
          role: "assistant",
          content: item.answer
        }
      )
    }
  });

  // if (api === "/chat/chat/completions") {
  if (api === "/chat") {
    messages.push({
      role: "user",
      content: val
    });
  }

  // 2.界面更新问题
  instance.dataList.push({ 
    id: ++instance.cnt, 
    question: val, 
    answer: '', 
    docs: '', 
    is_deep: false, 
    show_deep: true, 
    deep_interval: 0, 
    deep_content: '', 
    is_edit: false,
    edit_text: '',
    siblings: null,
    rank: 1
  });
  if (instance.dataList.length > 1) {
    setTimeout(() => {
      scrollToBottom(instance);
    });
  }

  // 3.定义答案格式
  const md = new MarkdownIt()
    .use(hljs, { inline: true })
    .use(mk)
    .use(multimdTable, {
      multiline: false,
      rowspan: false,
      headerless: false,
      multibody: true,
      autolabel: true,
    })
    .use(markdownItLinkAttributes, {
      pattern: /^http[s]?:\/\//, // 只对外部链接添加特定属性
      attrs: { target: "_blank", rel: "noopener" }
    }); // 链接属性

  const obj = {
    // model,
    // stream: true,
    // temperature: 0.7,
  };

  // if (api === "/chat/chat/completions") {
  if (api === "/chat") {
    obj.messages = messages;
  } else if (api === "/chat/kb_chat") {
    Object.assign(obj, {
      query: val,
      mode: "local_kb",
      kb_name,
      top_k,
      score_threshold,
      history: messages,
      max_tokens: 4096,
      return_direct
    });
  }

  // 4.发送请求并处理
  const that = instance;
  processStream(api, obj, {
    msgCnt: 0,
    receivedText: '',
    ifDocs: false,
    md: Object.assign(Object.create(Object.getPrototypeOf(md)), md),
    return_direct,
    startTime: Date.now(),
    got_ans: false
  }, () => {
    if (that.shutdown) {
      that.dataList.splice(0);
      that.root.destroy();
      that.root = new TreeNode(null, null);
      that.currNode = that.root;
      that.shutdown = false;
      return true;
    }
    return false;
  }, () => {
    that.generating = false;
    that.autoScroll = true;
    // 更新树（待获取了完整的 answer/docs 之后再执行即可）
    const last = that.dataList[that.dataList.length - 1];
    last.rank = instance.currNode.children ? instance.currNode.children.length + 1 : 1;
    const obj = JSON.parse(JSON.stringify(last));
    // 子元素value中的siblings属性是一个引用，指向父元素的children属性
    last.siblings = instance.currNode.children;
    obj.siblings = instance.currNode.children;
    const node = addNode(instance.currNode, obj);
    instance.currNode = node;
  }, removeT => {
    const jsonData = JSON.parse(removeT);
    // 提取 docs 与 content 字段
    // let docs = jsonData.docs, content = "", error = jsonData.error;
    // const delta = jsonData.choices?.[0]?.delta;
    // if (delta && delta.content) {
    //   content = delta.content;
    // }
    // return { docs, content, error };
    return extractText(jsonData);
  }, (parseData, temOutVars) => {

    const { docs, content, error } = parseData;
    let { msgCnt, receivedText, ifDocs, md, return_direct, startTime, got_ans } = temOutVars;

    if (docs) {
      ifDocs = true;
      const { answer } = raw2Processed(docs.join(''), md);
      that.dataList[that.dataList.length - 1].docs = answer;
    }

    receivedText += content;

    // const processedContent = raw2Processed(receivedText, md);
    const { is_deep, deep_content, answer } = raw2Processed(receivedText, md);

    // 4.更新回答
    that.dataList[that.dataList.length - 1].is_deep = is_deep;
    that.dataList[that.dataList.length - 1].deep_content = deep_content;
    that.dataList[that.dataList.length - 1].answer = answer;

    // 放在上一句的后面
    if (error) {
      that.dataList[that.dataList.length - 1].answer = `<p><strong>异常：${error}</strong></p>`;
      that.dataList[that.dataList.length - 1].error = error;
    }

    // 这里有一次DOM的更新，如果answer为空串，则没有更新，导致docs没渲染出来
    if (return_direct) {
      that.$forceUpdate();
    }

    that.generating = true;
    if (!got_ans && ((!ifDocs && content) || (ifDocs && (return_direct || msgCnt === 2)) || error)) {
      const endTime = Date.now();
      const timeDiff = endTime - startTime; // 时间差，单位是毫秒
      const seconds = Math.floor(timeDiff / 1000);
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      let formattedTime;
      if (minutes > 0) {
        formattedTime = `${minutes}分${remainingSeconds}秒`;
      } else {
        formattedTime = `${remainingSeconds}秒`;
      }
      that.dataList[that.dataList.length - 1].deep_interval = formattedTime;

      emitter.emit("GotAnswer");
      got_ans = true;
    }
    (docs || content) && msgCnt++;

    // 5.向下滑动
    that.autoScroll && (scrollToBottom(that));

    return { msgCnt, receivedText, ifDocs, md, return_direct, startTime, got_ans };
  })
}

// return (DOM结构的)字符串
function raw2Processed(rawText, md) {
  // -1.拦截开头的 <think></think>
  let first = "", second = rawText, firstDOM = document.createElement("div");
  if (rawText.startsWith("<think>")) {

    // 分割
    const idx = rawText.indexOf("</think>");
    if (idx > -1) {
      first = rawText.substring("<think>".length, idx);
      second = rawText.substring(idx + "</think>".length);
    } else {
      first = rawText.substring("<think>".length);
      second = "";
    }

  }

  const tDOM = innerProcess(first, md);
  const secondDOM = innerProcess(second, md);

  return {
    is_deep: !!tDOM,
    deep_content: tDOM,
    answer: secondDOM
  };
}

// return (DOM结构的)字符串
function innerProcess(mdStr, md) {
  if (mdStr) {
    // 0.字符串替换
    const formatText = mdStr
      .replace(/\\\( /g, '$')
      .replace(/\\\(/g, '$')
      .replace(/ \\\)/g, '$')
      .replace(/\\\)/g, '$')
      .replace(/\\\[\\n/g, '$$$$\n')
      .replace(/\\\[/g, '$$$$\n')
      .replace(/\\n\\\]/g, '\n$$$$')
      .replace(/\\\]/g, '\n$$$$');

    // 1.Markdown渲染
    const renderedContent = md.render(formatText);

    // 2.DOM净化（防XSS）
    const safeHtml = DOMPurify.sanitize(renderedContent);

    // 3.为代码添加复制按钮
    return addCopyButton(safeHtml);
  }
  return "";
}

// return (DOM结构的)字符串
function addCopyButton(renderedMarkdown) {
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = renderedMarkdown;

  tempDiv.querySelectorAll('pre').forEach((pre) => {
    const div = document.createElement('div');
    div.style = "display: flex; justify-content: space-between; padding: 1em; box-shadow: inset 0 -1px #e2e2e3"

    const left = document.createElement('div');
    let lang = "";
    {
      const codes = pre.getElementsByTagName("code");
      if (codes.length) {
        const classes = codes[0].classList;
        const s = Array.from(classes).find(item => item.startsWith('language-'));
        if (s) {
          lang = s.replace('language-', '');
        }
      }
    }
    left.style = 'font-family: "Courier New", Courier, "Courier New Local", monospace;'
    left.innerHTML = lang;
    div.appendChild(left);

    const right = document.createElement('div');
    right.style = 'font-family: sans-serif; cursor: pointer;'
    right.innerHTML = "复制";
    right.className = 'copy-button';
    div.appendChild(right);

    pre.insertBefore(div, pre.firstChild);
  });

  return tempDiv.innerHTML;
}

function scrollToBottom(instance) {
  const chatContainer = instance.$refs.chatContainer;
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

export function checkMobile() {
  const userAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const windowWidth = window.innerWidth < 1200;
  return userAgent || windowWidth;
}
