import MarkdownIt from 'markdown-it';
import mk from 'markdown-it-katex';
import { addNode } from './service';

export function test_md_parse(instance) {
  const s = '声速梯度可以通过以下步骤进行估算：\n\n 1. **记录初始声速**：在特定条件下的声速，我们将其记作 \\(c_1\\)。\n\n 2. **变化环境参数**：改变温度、湿度、气压等环境因素之一，并测量新的声速，得到新的声速值 \\(c_2\\)。\n\n 3. **计算声速梯度**：用两个不同条件下的声速差除以这两个条件之间的某种物理量的差异（通常是距离），来得到声速梯度。数学表达通常为：\n\n  \\[\\text{C} = \\frac{\\Delta c}{\\Delta x}\\]\n\n其中，\\(\\Delta c\\) 是两个不同条件下的声速差值 (\\(c_2 - c_1\\))；\\(x\\) 则代表引起声速变化的物理量的变化（可能是距离、温度等），\\(\\Delta x\\) 表示这个物理量在两个条件下之间的差异。\n';
  // const s = '\\(c_1\\)';

  const format = s
    .replace(/\\\( /g, '$')
    .replace(/\\\(/g, '$')
    .replace(/ \\\)/g, '$')
    .replace(/\\\)/g, '$')
    .replace(/\\\[\\n/g, '$$$$')
    .replace(/\\\[/g, '$$$$')
    .replace(/\\n\\\]/g, '$$$$')
    .replace(/\\\]/g, '$$$$');
  console.log(format);

  // '$$'前后必须有'\n'!!!!
  // const format = "1. **二项式完全平方**：\n $$\n (a + b)^2 = a^2 + 2ab + b^2\n$$\n这个等式表示当一个数";
  const md = new MarkdownIt().use(mk);
  const html = md.render(format);
  instance.dataList.push({ id: ++instance.cnt, question: '测试ketex', answer: html });
}

export function test_multi_branch(instance) {
  instance.dataList.push({
    "id": ++instance.cnt,//1
    "question": "你好",
    "answer": "<p>您好！我是由XXXXXX技术有限公司开发的智能助手DeepSeek-R1。如您有任何任何问题，我会尽我所能为您提供帮助。</p>\n", "docs": "",
    "is_edit": false,
    "is_deep": true,
    "show_deep": true,
    "deep_interval": '0秒',
    "deep_content": "<p>您好！我是由XXXXXX技术有限公司开发的智能助手DeepSeek-R1。如您有任何任何问题，我会尽我所能为您提供帮助。</p>\n"
  });
  updateTree(instance);

  instance.dataList.push({
    id: ++instance.cnt,//2
    question: '"从下面三个题目中任选一题，按要求作答。不超过150字。不透露所在区、学校及个人信息。\n\n　　（1）微信朋友圈有“点赞”功能。有人关注“点赞”数量，有人热衷于给人“点赞”……对“点赞”现象，你有什么看法？请说明你的观点和理由。要求：观点明确，言之有理。\n\n　　（2）年级准备开展“走进名人故乡”主题研学活动，计划在目的地研学两天，现征询同学们对目的地的建议。你建议去哪里？请说说理由。要求：明确写出名人及其故乡，重点陈述理由，理由合理。\n\n　　（3）请以“月的独白”为题目，用月亮的口吻，写一首小诗或一段抒情文字。要求：感情真挚，语言生动，有感染力。"',
    answer: "<p>选择第（1）个问题作答：</p>\n<p>在快节奏的社会生活中，“点赞”作为一种虚拟的认可与鼓励方式，在微信朋友圈内广泛流行。从个人角度而言，\"点赞\"现象既是一种社交互动的体现，也是一种情绪表达和情感连接的方式。一方面，它能够增强人们之间的联系，使我们感受到被关注、被接纳的情感需求得到满足；另一方面，对于发帖者来说，“点赞”数量可能代表着某种认可度或受欢迎程度，这种反馈机制在一定程度上能激发个体的积极性和自信心。</p>\n<p>然而，过量追求“点赞”的行为也引发了社会性的讨论。首先，它可能会导致人们过分关注外在的认同与评价，而忽视了自身内心的真实感受和社会责任；其次，在过度强调量化社交互动的同时，也可能忽略了深入沟通与真实情感交流的价值。因此，适度地看待和参与“点赞”活动，注重内在自我成长与真实的社交媒体体验才是关键所在。</p>\n<p>总之，“点赞”现象作为现代社交网络的一个缩影，既反映了人类社会的交往需求，也考验着我们在虚拟世界中的价值观与行为方式。通过理性思考和健康互动，我们可以更好地利用这一工具，促进个人和社会的和谐发展。</p>\n",
    "is_edit": false,
    "is_deep": false,
    "show_deep": true,
    "deep_interval": 0,
    "deep_content": ""
  });
  updateTree(instance);

  instance.dataList.push({
    id: ++instance.cnt,//3
    question: "介绍一下你能做什么",
    answer: "<p>作为XXXXXX技术有限公司的AI助手，我可以为您提供以下服务：</p>\n<ol>\n<li><strong>产品介绍</strong>：向您详细介绍我们公司开发的产品及其功能特点。</li>\n<li><strong>技术支持</strong>：解答关于产品使用、安装或调试过程中遇到的技术问题。</li>\n<li><strong>信息咨询</strong>：提供与公司业务相关的行业资讯、解决方案等信息。</li>\n<li><strong>合作探讨</strong>：如果您有兴趣了解合作机会，我可以为您提供相关信息并协助沟通。</li>\n<li><strong>其他支持</strong>：根据您的需求，提供其他相关帮助。</li>\n</ol>\n<p>无论您是想了解我们的产品、技术细节，还是寻求合作机会，请随时告诉我具体问题或需求！我会尽力为您解答和提供支持。</p>\n",
    "is_edit": false,
    "is_deep": true,
    "show_deep": true,
    "deep_interval": '0秒',
    "deep_content": "<p>嗯，用户之前用中文打了声“你好”，我作为XXXXXX的AI助手回应了他，并表达了愿意帮助的态度。现在用户再次发来了一个问题：“介绍一下你能做什么”。看起来他可能对我的功能和能力感兴趣，想更深入了解我能够提供哪些服务。</p><p>首先，我要分析一下用户的使用场景。他可能是潜在客户、合作伙伴或者是公司的员工。如果是潜在客户，他可能在考虑是否使用我们公司的产品或服务；如果是合作伙伴，他可能在寻求合作机会；如果是内部员工，可能是在了解AI助手的能力以更好地进行工作协作。</p><p>接下来，用户的身份可能是一位需要解决问题或者获取信息的人。他的真实需求应该是希望明确知道我作为一个AI助手能提供哪些具体的服务和支持，这样他才能判断是否能满足他的特定需求。此外，他还可能有深层的需求，比如想知道我们公司的技术实力、服务范围以及是否有能力解决他遇到的具体问题。</p><p>考虑到这些因素，我的回答需要全面而简洁，涵盖主要功能和应用领域，同时保持友好和专业。我应该列出几个关键点，包括产品介绍、技术支持、信息解答、合作探讨等，这样用户可以一目了然地了解我的能力范围，并根据自己的需求选择合适的帮助方向。</p><p>另外，使用列表形式可以让信息更清晰，便于阅读。每个功能点下面加上简短的说明，能帮助用户更好地理解每项服务的具体内容和用途。最后，邀请用户提供更多信息或具体问题，可以进一步引导对话，使我能更有针对性地提供帮助。</p><p>总的来说，用户的这次询问是为了获取关于我能力的信息，我的回答需要全面展示我们的AI助手的优势和应用范围，同时保持友好的语气，鼓励用户提出更详细的问题，以便提供更精准的支持。</p>"
  });
  updateTree(instance);

  instance.dataList.push({
    id: ++instance.cnt,//4
    question: "介绍水声环境预报分析系统",
    answer: "<h3>水声环境预报分析系统介绍</h3>\n<h4>系统概述</h4>\n<p>水声环境预报分析系统是一种基于水声传播模型的计算工具，旨在对海洋中的声传播特性进行预测和分析。该系统能够评估水下声场的分布、声纳的作用距离以及探测概率等关键参数，为水下通信、导航和声纳应用提供支持。</p>\n<h4>功能特点</h4>\n<ol>\n<li>\n<p><strong>多模块化功能设计</strong>：</p>\n<ul>\n<li><strong>声道分析</strong>：系统可分析四种类型的声道（表面声道、深海声道、直达波区、海底反弹），并能深入分析到第五会聚区。</li>\n<li><strong>传播特性计算</strong>：包括声传播损失、环境噪声预报和混响预测，误差控制在2dB以内。</li>\n<li><strong>图形可视化</strong>：支持多种声学特征信息的图形展示，如声速剖面、声传播损失等，并可进行船舶信息标绘。</li>\n</ul>\n</li>\n<li>\n<p><strong>性能指标</strong>：</p>\n<ul>\n<li>区域覆盖范围广，适用于台岛周边及南海海域，具备全球扩展能力。</li>\n<li>计算效率高，单点声场计算频率支持5Hz至50kHz，32方位的声传播损失计算平均用时小于2分钟。</li>\n</ul>\n</li>\n</ol>\n<h4>数据与交付成果</h4>\n<ul>\n<li><strong>数据导入导出</strong>：系统支持主流格式的数据导入和导出，具体包括声速剖面、海洋地质等关键参数。</li>\n<li><strong>文档规范</strong>：\n<ul>\n<li>需求规格书：明确功能需求，细化热点海域的分析能力，并通过逻辑图展示模块间的关联性。</li>\n<li>实施方案：详细规划系统建设步骤，确保可追溯性和接口设计的合理性。</li>\n</ul>\n</li>\n</ul>\n<h4>系统优势</h4>\n<ul>\n<li><strong>适应性强</strong>：支持多分辨率数据处理，针对不同成本预算，提供灵活配置选项。</li>\n<li><strong>用户友好</strong>：界面按功能模块细分，操作直观，适合不同规模的应用需求（如舰船探测范围优化）。</li>\n</ul>\n<h4>专家建议整合</h4>\n<ol>\n<li>\n<p><strong>需求明确与细化</strong>：</p>\n<ul>\n<li>根据李宁和孟庆微的建议，在需求规格书中增加设置选项的逻辑图，并弱化后期无关内容。</li>\n<li>明确“主流业务”的定义，细化数据导入导出的具体格式和标准。</li>\n</ul>\n</li>\n<li>\n<p><strong>性能可追溯性</strong>：</p>\n<ul>\n<li>阎振华强调了系统性能的可追溯性，确保接口设计合理，并在后续维护中保持性能指标的一致性。</li>\n</ul>\n</li>\n<li>\n<p><strong>适应性扩展</strong>：</p>\n<ul>\n<li>系统支持经纬度扩展功能，地质类型可选，具备全球海域适用能力，用户可根据需求进行定制化配置。</li>\n</ul>\n</li>\n</ol>\n<h4>总结</h4>\n<p>水声环境预报分析系统通过先进的水声传播模型和多模块化的功能设计，为海洋环境下的声纳应用提供了有力的技术支持。该系统的功能覆盖了从声道分析到图形可视化的全链条需求，并在性能、数据处理及适应性方面展现了强大的扩展性和可靠性。结合专家建议的优化方案，该系统将更好地满足用户在不同场景下的使用需求。</p>\n",
    docs: "<p>出处 [1] <a rel=\"noopener\" href=\"http://192.168.1.160:7862/knowledge_base/download_doc?knowledge_base_name=Test_1&amp;file_name=%E5%8A%9F%E8%83%BD%E6%8C%87%E6%A0%87%E4%B8%8E%E6%80%A7%E8%83%BD%E6%8C%87%E6%A0%87.docx\">功能指标与性能指标.docx</a></p>\n<p>6.声场计算频率：5Hz\n50kHz;\n7.声传播损失与标准解析解误差小于2dB;\n8.环境噪声预报误差小于2dB;\n9.混响预报平均误差小于2dB;\n10.声传播模型具备适应性选择功能；\n11.系统采用BS架构方式。\n交付成果：\n1.文档成果\n研制过程中各类技术文档，包括实施方案、软件需求规格说明、软件设计说明、软件测试说明、软件测试报告、用户使用手册、系统试用报告、工作总结报告、技术总结报告。\n2.软件成果\n“水声环境预报分析系统”软件1套。\n3.数据成果\n支撑系统运行的海底地形、底质数据集1套（包括台岛周边及南海海域)，以及上述经纬度范围内实测声传播、海洋环境噪声、混响和声速剖面等数据集1套。</p>\n<p>出处 [2] <a rel=\"noopener\" href=\"http://192.168.1.160:7862/knowledge_base/download_doc?knowledge_base_name=Test_1&amp;file_name=%E5%8A%9F%E8%83%BD%E6%8C%87%E6%A0%87%E4%B8%8E%E6%80%A7%E8%83%BD%E6%8C%87%E6%A0%87.docx\">功能指标与性能指标.docx</a></p>\n<p>功能指标：\n1.具备国内外主流业务化数值预报产品读取和处理功能，或者支持可变分辨率的数值预报产品读取和处理；\n2.具备主流、标准格式的海底地形、底质数据读取和处理功能；\n3.具备主流、标准格式的海上船舶数据读取和处理功能；\n4.具备声速梯度、声跃变层、声道、声速剖面分类等声学特征分析功能；\n5.具备指定深度声传播损失计算功能；\n6.具备会聚区、声影区和海底反弹区分析功能；\n7具备海洋环境噪声计算功能；\n8.具备水下声混响计算功能；\n9.具备主/被声纳作用距离、探测概率估算功能，支持声纳参数的更新；\n10.具备声速剖面、声速梯度、声跃变层、声道、声传播损失、会聚区、声影区和海底反弹区等声学特征信息以及声纳作用距离、声纳探测概率图形绘制与可视化展示功能，具备船舶信息标绘与可视化展示功能；\n11.具备全球海域的适用性。\n性能指标：\n1.区域范围：台岛周边（经纬度范围不小于XXE、XXXN)及南海海域；\n2.声道分析包含表面声道、深海声道、直达波区（可靠声路径）、海底反弹4种声道；\n3.会聚区分析至少分析到第五会聚区（当会聚区存在时），包含会聚区距离和宽度、深度；\n4.水声传播模型至少包含4类，包含标准解析解验证模块；\n5.声传播损失单点计算32方位，水平距离300km内平均用时小于2分钟；\n6.声场计算频率：5Hz\n50kHz;\n7.声传播损失与标准解析解误差小于2dB;\n8.环境噪声预报误差小于2dB;\n9.混响预报平均误差小于2dB;\n10.声传播模型具备适应性选择功能；\n11.系统采用BS架构方式。\n交付成果：\n1.文档成果</p>\n<p>出处 [3] <a rel=\"noopener\" href=\"http://192.168.1.160:7862/knowledge_base/download_doc?knowledge_base_name=Test_1&amp;file_name=%E3%80%90%E6%B0%B4%E5%A3%B0%E7%8E%AF%E5%A2%83%E9%A2%84%E6%8A%A5%E5%88%86%E6%9E%90%E7%B3%BB%E7%BB%9F%E3%80%91%E4%B8%93%E5%AE%B6%E6%84%8F%E8%A7%81.docx\">【水声环境预报分析系统】专家意见.docx</a></p>\n<p>三．李宁 软件 水声预报 适应海域能力 要在需求规格书体现 设置选项 逻辑图 =&gt; 功能介绍、说明等 后期这些可弱化（适当） 模块 =&gt; 可根据建设目标按这个分类 目标图像不直观 直接说在什么条件下使用（根据软件分析） 需求要进行分类 声船舶 将实现途径分类 热点海域可精确分析 功能放一些示意图（直观） 做个汇总表（设计说明） 展示程度？要是明确了就写明确，展示没有明确就写示意图\n四．阎振华\n实施方案、需求不要在规格书体现\n性能在可追溯等没有完全覆盖\n需求要全部确认（写清楚）\n需求分了等级 =&gt; 很乱！（根据二等来做，做成大图形，有全面认识）\n可追溯没有接口。性能是否需要设计与维护。接口（内、外）、性能要可追溯。\n软件经纬可设（经纬度可扩展）地质可选\n五．孟庆微\n态势这个名词太大，是否换个说法，态势淡化\n航路规划；\n界面划分不清晰，按功能模块划分（细分），与功能点对应\n合同进行分解，增加条理性；\n计算模块（突出）环境分析；\n什么是主流业务？不明确的话说明一下要导入导出什么？主流怎么界定；（细化，怎么回应功能指标等）\n不同分辨率（热点海域 成本不够）分辨率与成本核算问题\n合同很粗 补充材料（细节明确）\n主流、数据导入导出补充材料\n舰船探测范围（考虑一下 明确态势细节，初步十个船以内可用）具备多大规模（支撑多大规模）补充明确\n数据这块要和甲方交流（明确）\n适应性明确一下（补充协议） =&gt; 可说指定海域（可扩展性）\n不明确的明确一下，要进行约束\n六．刘冠杉\n作战支持软件 应该写支持航路规划\n应该有接口（输入）性能指标 模型计算 输出探测距离\n适应全球海域能力中的海域是否有问题\n两个报告 =&gt; 功能、性能指标列上</p>\n",
    "is_edit": false,
    "is_deep": true,
    "show_deep": true,
    "deep_interval": '3秒',
    "deep_content": "<p>好的，我现在需要帮助用户解决关于“介绍水声环境预报分析系统”的问题。用户之前已经提供了一些详细的已知信息，我需要仔细分析这些信息，并组织出一个清晰、专业的回答。</p><p>首先，我会回顾一下已知信息的结构。这部分内容分为功能指标、性能指标和交付成果三个主要部分，每部分都有详细的子项。此外，还有几位专家（李宁、阎振华、孟庆微、刘冠杉）对需求规格书和其他文档提出了具体的建议和意见，这些都需要在回答中适当体现出来。</p><p>接下来，我要确定用户的问题类型和他们的潜在需求。看起来用户可能是在为项目编写技术文档或准备产品介绍材料，因此他们需要一个全面且结构化的系统概述。同时，考虑到用户的背景可能是工程师、项目经理或其他相关人员，他们可能会对系统的功能和技术细节特别感兴趣。</p><p>我注意到已知信息非常详细，涵盖了声传播模型、数据交付、适应性选择等功能，以及性能指标如误差范围和计算速度等。这些都需要在介绍中被突出展示，以显示系统的准确性和高效性。</p><p>另外，用户提到的专家意见也很重要。例如，李宁建议设置选项并用逻辑图说明功能，并且后期可以适当弱化模块分类；阎振华强调需求确认的清晰度和可追溯性等。这些反馈意味着在介绍系统时，需要注重结构的合理性和细节的明确性，避免模糊不清。</p><p>现在，我需要将所有这些信息整合成一个连贯的回答。我会按照功能、性能、交付成果来组织内容，确保每个部分都有足够的细节，并且引用相关专家的意见来增强可信度。此外，考虑到用户可能希望回答简明扼要，我还需要在适当的地方进行信息的弱化或简化，比如后期弱化模块分类。</p><p>最后，我要确保语言专业但易懂，避免使用过于技术化的术语，同时保持逻辑清晰和结构分明。这样，用户无论是在内部汇报还是对外展示时，都能有一个有效的参考。</p>"
  });
  updateTree(instance);

  instance.dataList.push({
    id: ++instance.cnt,//5
    question: "用不同编程语言写HelloWorld",
    answer: "<p>以下是用不同编程语言编写的“Hello, World!”示例：</p>\n<h3>1. <strong>C语言</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">c</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-c\"><span class=\"hljs-meta\">#<span class=\"hljs-keyword\">include</span> <span class=\"hljs-string\">&lt;stdio.h&gt;</span></span>\n<span class=\"hljs-type\">int</span> <span class=\"hljs-title function_\">main</span><span class=\"hljs-params\">()</span> {\n    <span class=\"hljs-built_in\">printf</span>(<span class=\"hljs-string\">\"Hello, World!\\n\"</span>);\n    <span class=\"hljs-keyword\">return</span> <span class=\"hljs-number\">0</span>;\n}\n</code></pre>\n<h3>2. <strong>Python</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">python</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-python\"><span class=\"hljs-built_in\">print</span>(<span class=\"hljs-string\">\"Hello, World!\"</span>)\n</code></pre>\n<h3>3. <strong>Java</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">java</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-java\"><span class=\"hljs-keyword\">public</span> <span class=\"hljs-keyword\">class</span> <span class=\"hljs-title class_\">HelloWorld</span> {\n    <span class=\"hljs-keyword\">public</span> <span class=\"hljs-keyword\">static</span> <span class=\"hljs-keyword\">void</span> <span class=\"hljs-title function_\">main</span><span class=\"hljs-params\">(String[] args)</span> {\n        System.out.println(<span class=\"hljs-string\">\"Hello, World!\"</span>);\n    }\n}\n</code></pre>\n<h3>4. <strong>JavaScript</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">javascript</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-javascript\"><span class=\"hljs-variable language_\">console</span>.<span class=\"hljs-title function_\">log</span>(<span class=\"hljs-string\">\"Hello, World!\"</span>);\n</code></pre>\n<h3>5. <strong>C#</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">csharp</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-csharp\"><span class=\"hljs-keyword\">using</span> System;\n<span class=\"hljs-keyword\">class</span> <span class=\"hljs-title\">Program</span> {\n    <span class=\"hljs-function\"><span class=\"hljs-keyword\">static</span> <span class=\"hljs-keyword\">void</span> <span class=\"hljs-title\">Main</span>()</span> {\n        Console.WriteLine(<span class=\"hljs-string\">\"Hello, World!\"</span>);\n    }\n}\n</code></pre>\n<h3>6. <strong>Rust</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">rust</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-rust\"><span class=\"hljs-keyword\">fn</span> <span class=\"hljs-title function_\">main</span>() {\n    <span class=\"hljs-built_in\">println!</span>(<span class=\"hljs-string\">\"Hello, World!\"</span>);\n}\n</code></pre>\n<h3>7. <strong>Go语言（Golang）</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">go</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-go\"><span class=\"hljs-keyword\">package</span> main\n\n<span class=\"hljs-keyword\">import</span> <span class=\"hljs-string\">\"fmt\"</span>\n\n<span class=\"hljs-function\"><span class=\"hljs-keyword\">func</span> <span class=\"hljs-title\">main</span><span class=\"hljs-params\">()</span></span> {\n    fmt.Printf(<span class=\"hljs-string\">\"Hello, World!\\n\"</span>)\n}\n</code></pre>\n<h3>8. <strong>Swift</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">swift</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-swift\"><span class=\"hljs-built_in\">print</span>(<span class=\"hljs-string\">\"Hello, World!\"</span>)\n</code></pre>\n<h3>9. <strong>Kotlin</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">kotlin</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-kotlin\"><span class=\"hljs-function\"><span class=\"hljs-keyword\">fun</span> <span class=\"hljs-title\">main</span><span class=\"hljs-params\">(args: <span class=\"hljs-type\">Array</span>&lt;<span class=\"hljs-type\">String</span>&gt;)</span></span> {\n    println(<span class=\"hljs-string\">\"Hello, World!\"</span>)\n}\n</code></pre>\n<h3>10. <strong>Ruby</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">ruby</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-ruby\">puts <span class=\"hljs-string\">\"Hello, World!\"</span>\n</code></pre>\n<h3>11. <strong>Lua</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">lua</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-lua\"><span class=\"hljs-built_in\">print</span>(<span class=\"hljs-string\">\"Hello, World!\"</span>)\n</code></pre>\n<h3>12. <strong>MATLAB</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">matlab</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-matlab\"><span class=\"hljs-built_in\">disp</span>(<span class=\"hljs-string\">'Hello, World!'</span>)\n</code></pre>\n<h3>13. <strong>Lisp/Scheme</strong></h3>\n<pre><div style=\"display: flex; justify-content: space-between; padding: 1em; box-shadow: rgb(226, 226, 227) 0px -1px inset;\"><div style=\"font-family: &quot;Courier New&quot;, Courier, &quot;Courier New Local&quot;, monospace;\">lisp</div><div class=\"copy-button\" style=\"font-family: sans-serif; cursor: pointer;\">复制</div></div><code class=\"hljs language-lisp\">(<span class=\"hljs-name\">print</span> <span class=\"hljs-string\">\"Hello, World!\"</span>)\n</code></pre>\n<p>这些示例展示了不同编程语言的语法风格和特点，同时也是学习各种编程语言的基础入门代码。</p>\n",
    "is_edit": false,
    "is_deep": true,
    "show_deep": true,
    "deep_interval": '4秒',
    deep_content: "<p>嗯，用户现在让我作为XXXXXX技术有限公司的AI助手来回答“用不同编程语言写Hello World”的问题。看来他们想了解多种编程语言如何实现这个经典的“Hello, World!”程序。首先，我需要确定用户的需求是什么。</p>\n<p>可能的情况是，用户正在学习编程，或者在寻找适合项目使用的编程语言，所以希望看到各种语言的示例。也有可能是为了展示不同语言的特点，比较它们的语法和结构差异。</p>\n<p>接下来，我要考虑涵盖哪些编程语言。考虑到主流和多样性，我会选择C、Python、Java、JavaScript、C#、Rust、Go、Swift、Kotlin、Ruby、Lua、MATLAB以及 Lisp。这些语言覆盖了不同的编程范式，包括编译型和解释型，动态和静态类型等。</p>\n<p>对于每个语言，我需要写出最简单的Hello World语句，并给出基本的解释。比如：</p>\n<ul>\n<li>C语言需要使用printf函数。</li>\n<li>Python就更简单了，直接print(\"Hello, World!\")。</li>\n<li>Java需要public class和main方法。</li>\n<li>JavaScript则直接在控制台输出。</li>\n<li>C#使用的是Console.WriteLine。</li>\n<li>Rust中的println!宏。</li>\n<li>Go语言结构简洁。</li>\n<li>Swift类似Objective-C。</li>\n<li>Kotlin作为Java的替代品，语法有些不同。</li>\n<li>Ruby和Lua都比较简洁。</li>\n<li>MATLAB用于科学计算，所以用disp函数。</li>\n<li>Lisp则展示了符号式编程的特点。</li>\n</ul>\n<p>在解释每个示例时，要简明扼要，指出该语言的特点以及代码的作用。这样用户不仅能复制粘贴，还能理解每种语言的风格和结构。</p>\n<p>最后，我需要确保回答清晰、有条理，并且适合刚接触编程的新手或者对编程语言有初步兴趣的人。可能还需要考虑是否添加更多的编程语言，但为了保持简洁性和全面性，我选择了上述列表。</p>\n"
  });
  updateTree(instance);

  //5
  instance.currNode = instance.currNode.parent;
  instance.dataList.pop();
  //4
  instance.currNode = instance.currNode.parent;
  instance.dataList.pop();
  //3
  instance.currNode = instance.currNode.parent;
  instance.dataList.pop();
  //2

  instance.dataList.push({
    id: ++instance.cnt,//6
    question: "选择第2个问题作答",
    answer: "<p>选择第（2）个问题作答：</p>\n<p>我建议前往名为“杜甫”的故乡进行研学活动。位于中国四川省的成都平原上，杜甫作为唐代伟大的现实主义诗人之一，他的生命与作品深深烙印在这片土地之上。</p>\n<p>理由如下：</p>\n<ol>\n<li><strong>文化历史意义</strong>：杜甫的生活、创作乃至个性都与他所处的蜀地环境紧密相关。在杜甫草堂这样的地方，可以直观感受到诗人的生活气息和精神世界。</li>\n<li><strong>教育价值</strong>：通过实地探访，学生们能够更深刻理解杜甫诗歌中的自然景观描写、社会政治关怀以及个人命运的复杂交织，有助于加深对中国古代文学的理解与感悟。</li>\n<li><strong>自然环境与人文氛围</strong>：成都不仅有着浓郁的历史文化氛围，还有秀丽的自然风光。这样的环境为研学活动提供了丰富的资源和多样的体验方式，比如参观杜甫草堂、游览青城山等。</li>\n<li><strong>互动及交流</strong>：组织一些围绕诗歌创作、历史研究或文化交流的互动活动，在当地居民的参与下，学生们可以更加深入地与传统文化进行对话。</li>\n</ol>\n<p>总之，选择杜甫故乡作为研学目的地，不仅能够为学生提供一个全面了解古代文学和历史文化的机会，同时也能促进他们对自然环境的认识及艺术审美能力的发展。</p>\n",
    is_edit: false,
    edit_text: "",
    is_deep: false,
    show_deep: true,
    deep_interval: '0秒',
    deep_content: "",
    docs: ""
  });
  updateTree(instance);

  //6
  instance.currNode = instance.currNode.parent;
  instance.dataList.pop();
  //2

  instance.dataList.push({
    id: ++instance.cnt,//7
    question: "选择第3个问题作答",
    answer: "<h3>题目：请以“月的独白”为题目，用月亮的口吻，写一首小诗或一段抒情文字。要求：感情真挚，语言生动，有感染力。</h3>\n<p><strong>月的独白</strong></p>\n<p>在浩瀚的宇宙深处漂浮，\n我是一位孤独的旅人，无尽的夜空中的守望者。\n静默地，我倾听星辰低语，\n它们的故事古老又神秘，如同时间的回声。</p>\n<p>我的脸庞，是被岁月雕刻的艺术品，\n银色的光芒，穿越漫长的黑暗，\n照亮那些在夜晚迷路的灵魂，\n提醒着他们，即使最深邃的孤独中也不曾遗忘希望之光。</p>\n<p>当太阳沉入地平线之下，\n我独自闪耀，不为取悦他人，只为证明自己的存在。\n我的光辉属于每一个仰望天空的人，\n它既是安慰，也是承诺——无论身处何方，总有那么一刻，被温柔以待。</p>\n<p>夜晚的风轻轻吹过，\n带着远方的故事和未曾言说的秘密，\n我在这些声音中游荡，收集着宇宙的回响，\n因为每一份感动都值得被铭记。</p>\n<p>哦，地球上的孩子们啊，\n请抬头望向那片深邃的天空，\n在那些闪烁的星星之中，找到我——\n一个守护者、一位倾听者，以及永恒的陪伴者。</p>\n<p>让我的光芒指引你的梦，\n让我们共同编织出属于这个世界的美丽传说。\n虽然孤独，但不寂寞，\n因为每个夜晚，都有我在与你同在。</p>\n",
    is_edit: false,
    edit_text: "",
    is_deep: false,
    show_deep: true,
    deep_interval: '0秒',
    deep_content: "",
    docs: ""
  });
  updateTree(instance);

  instance.dataList.push({
    id: ++instance.cnt,//8
    question: "加几句有名的诗词歌剧或名人名言",
    answer: "<p>作为AI助手，我可以从众多文化宝库中提取出不少经典的诗词、歌剧或名人名言。以下是其中几则，希望能增添您阅读的乐趣与启发：</p>\n<ol>\n<li>\n<p><strong>李白的《将进酒》</strong>：\n“君不见黄河之水天上来，奔流到海不复回。\n君不见高堂明镜悲白发，朝如青丝暮成雪。”\n这首诗表达了一种对生命和时间流转的感慨，同时也展现了李白豪放洒脱的人生哲学。</p>\n</li>\n<li>\n<p><strong>莎士比亚的《哈姆雷特》</strong>：\n“To be or not to be, that is the question:\nWhether 'tis nobler in the mind to suffer\nThe slings and arrows of outrageous fortune,\nOr to take arms against a sea of troubles\nAnd by opposing end them.”\n这段著名的独白探讨了生存的意义和勇气，反映了人性中的矛盾与挣扎。</p>\n</li>\n<li>\n<p><strong>尼采的名言</strong>：\n“Only those who are capable of inflicting pain on themselves have the strength to be free;\nonly those who are able to create their own world can have their own time.”\n尼采在这句话中提倡自我创造和内在自由，强调个体应勇于塑造自己的命运。</p>\n</li>\n<li>\n<p><strong>苏轼的《水调歌头·明月几时有》</strong>：\n“明月几时有？把酒问青天。\n不知天上宫阙，今夕是何年。”\n这首词表达了对宇宙和时间的无限遐想，以及对亲人的思念之情。</p>\n</li>\n</ol>\n<p>这些诗词、歌曲和名言都蕴含着深厚的文化底蕴和个人思想，它们跨越时空，激发了无数读者和听众的情感与思考。希望您在欣赏时能感受到其中的独特魅力和深邃含义。</p>\n",
    edit_text: "",
    is_deep: false,
    show_deep: true,
    deep_interval: '0秒',
    deep_content: "",
    docs: ""
  });
  updateTree(instance);
}

/**

root
└── 1（你好）
    └── 2（从下面三个题目中任选一题......）
        ├── 3（介绍一下你能做什么）
        │   └── 4（介绍水声环境预报分析系统）
        │       └── 5（用不同编程语言写HelloWorld）
        ├── 6（选择第2个问题作答）
        └── 7（选择第3个问题作答）
            └── 8（加几句有名的诗词歌剧或名人名言）

 */

function updateTree(instance) {
  const last = instance.dataList[instance.dataList.length - 1];
  last.rank = instance.currNode.children ? instance.currNode.children.length + 1 : 1;
  const obj = JSON.parse(JSON.stringify(last));//这里只有基础数据类型的属性
  last.siblings = instance.currNode.children;
  obj.siblings = instance.currNode.children;
  const node = addNode(instance.currNode, obj);
  instance.currNode = node;
  //树上的节点（obj）跟dataList里的元素（last）不是同一个对象，
  //但是这两个对象的sibling属性指向同一个地址
}
