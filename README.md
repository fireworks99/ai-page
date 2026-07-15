# Genimi

> AI具有无穷的力量，在助力中小企业发展的过程中，可以让AI成为中小企业的第Genimi。



## 介绍

本项目是基于Vue2搭建的LLM前端界面



## 技术栈

1. 流式数据（stream）的处理
2. markdown格式的解析
   * markdown-it：基础文本（标题、加粗、斜体）
   * markdown-it-highlightjs：代码高亮
   * markdown-it-katex：数学公式
   * markdown-it-link-attributes：链接
   * markdown-it-multimd-table：表格
3. 内容复制（clipboard.js）
4. 一个对话多个分支（树结构存储节点信息）
5. ......



## 节点属性

~~~js
const node = {
    id: 1,
    question: "",//问题（纯文本）
    answer: "",//回答（HTML格式的字符串）
    docs: "",//参考文档（HTML格式的字符串）
    is_deep: false,//是否启用深度搜索
    show_deep: true,//是否展示深度搜索时的思考——think部分
    deep_interval: 0,//深度思考用时
    deep_content: '',//深度思考的内容（AI自言自语）
    is_edit: false,//是否处于重新编辑问题的状态
    edit_text: ''，//重新编辑的问题的内容
    siblings: null,//引用，指向父节点的children属性
    rank: 1,//子节点在父节点所有孩子中的排名
}
~~~





