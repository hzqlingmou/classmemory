<script setup>
import { ref } from 'vue'
import MarkdownRender from '@/components/MarkdownRender.vue'

const markdownContent = ref(`
## 项目特点

- **便捷**：一站式的语录管理
- **安全**：支持密码访问，只有同志才能看到
- **美观**：基于vuejs + element-ui构建的现代化页面
- **快速**：国际知名网路服务提供商cloudflare提供数据库支持
- **高效**：前后端分离，后端api可在别处调用，亦可快速跑路

## 安装使用

\`\`\`
javascript
// 修复后的标题渲染函数
heading(text, level)
{
  // 确保 text 是字符串
  const textStr = typeof text === 'string' ? text : String(text)
  const id = textStr.toLowerCase().replace(/[^\\w]+/g, '-')
  return \`<h\${level} id="\${id}" class="markdown-heading">\${textStr}</h\${level}>\`
}
\`\`\`

## 表格示例

| 修复点 | 描述 |
|--------|------|
| 标题渲染 | 确保文本是字符串 |
| 链接渲染 | 正确处理非字符串内容 |
| 代码块渲染 | 安全处理代码内容 |
| 错误处理 | 增强错误捕获机制 |

> 提示：这个修复后的组件可以安全地处理各种类型的输入

`)

</script>

<template>
  <div>
    <div class="info">
      <img class="image" src="@/assets/clm-logo.png" alt="logo" />
      <h1>Class Memory</h1>
    </div>
  </div>
  <MarkdownRender
    :content="markdownContent"
  />

</template>

<style>

.info {
  text-align: center;
}

.info h1 {
  font-size: 50px;
}

.image {
  max-width: 30%;
}

@media screen and (max-width: 600px) {
  .image {
    max-width: 100%;
  }
}
</style>
