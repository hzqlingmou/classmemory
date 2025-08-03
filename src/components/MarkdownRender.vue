<script setup>
import { computed, onMounted, nextTick, watch } from 'vue'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark-dimmed.css'

const props = defineProps({
  content: {
    type: String,
    default: ''
  },
  padding: {
    type: String,
    default: '20px'
  },
  backgroundColor: {
    type: String,
    default: 'rgba(255, 255, 255, 0.05)'
  }
})

// 配置 marked 解析器
marked.setOptions({
  highlight: (code, lang) => {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(lang, code).value
      } catch (e) {
        console.warn(`Failed to highlight code for language: ${lang}`, e)
      }
    }
    return hljs.highlightAuto(code).value
  },
  langPrefix: 'hljs language-',
  gfm: true,
  breaks: true,
  smartypants: true
})

// 正确创建自定义渲染器（保持原型链完整）
const renderer = new marked.Renderer()

// 计算渲染后的 HTML
const htmlContent = computed(() => {
  if (!props.content) return ''

  const rawHtml = marked.parse(props.content, { renderer })
  return DOMPurify.sanitize(rawHtml, {
    ADD_ATTR: ['target']
  })
})

// 添加代码高亮
const highlightCodeBlocks = () => {
  nextTick(() => {
    document.querySelectorAll('pre code').forEach((block) => {
      hljs.highlightElement(block)
    })
  })
}

onMounted(highlightCodeBlocks)
watch(() => props.content, highlightCodeBlocks)
</script>

<template>
  <div
    class="markdown-renderer"
    :style="{
      padding: padding,
      backgroundColor: backgroundColor
    }"
    v-html="htmlContent"
  />
</template>


<style scoped>
.markdown-renderer {
  border-radius: 8px;
  backdrop-filter: blur(8px);
  margin: 20px 0;
  overflow: hidden;
}
</style>

<style>
/* 全局 Markdown 样式 */
.markdown-renderer h1,
.markdown-renderer h2,
.markdown-renderer h3,
.markdown-renderer h4,
.markdown-renderer h5,
.markdown-renderer h6 {
  color: #409EFF;
  margin-top: 24px;
  margin-bottom: 16px;
  font-weight: 600;
}

.markdown-renderer h1 {
  border-bottom: 2px solid #409EFF;
  padding-bottom: 10px;
}

.markdown-renderer h2 {
  border-left: 4px solid #409EFF;
  padding-left: 10px;
}

.markdown-renderer p {
  line-height: 1.6;
  margin-bottom: 16px;
  color: #e0e0e0;
}

.markdown-renderer a {
  color: #64b5f6;
  text-decoration: none;
  transition: all 0.3s ease;
}

.markdown-renderer a:hover {
  color: #42a5f5;
  text-decoration: underline;
}

.markdown-renderer ul,
.markdown-renderer ol {
  padding-left: 30px;
  margin-bottom: 16px;
}

.markdown-renderer li {
  margin-bottom: 8px;
  color: #e0e0e0;
}

.markdown-renderer code:not(pre code) {
  background-color: rgba(64, 158, 255, 0.15);
  padding: 2px 6px;
  border-radius: 4px;
  color: #a6e22e;
  font-family: 'Fira Code', 'Consolas', monospace;
}

.markdown-renderer pre {
  background-color: rgba(30, 30, 40, 0.8);
  border-radius: 8px;
  padding: 15px;
  overflow-x: auto;
  margin: 15px 0;
  border: 1px solid rgba(64, 158, 255, 0.2);
}

pre code.hljs {
  display: block;
  overflow-x: auto;
  padding: 1em;
  border-radius: 8px;
}

.markdown-renderer blockquote {
  border-left: 4px solid #409EFF;
  padding: 10px 15px;
  margin: 15px 0;
  background-color: rgba(64, 158, 255, 0.1);
  border-radius: 0 8px 8px 0;
}

.markdown-renderer blockquote p {
  color: #b0bec5;
  margin: 0;
}

.markdown-renderer table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  background-color: rgba(40, 44, 52, 0.5);
}

.markdown-renderer th {
  background-color: rgba(64, 158, 255, 0.2);
  padding: 12px 15px;
  text-align: left;
  font-weight: 600;
  color: #bbdefb;
}

.markdown-renderer td {
  padding: 10px 15px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: #e0e0e0;
}

.markdown-renderer tr:hover td {
  background-color: rgba(64, 158, 255, 0.1);
}

.markdown-renderer img {
  max-width: 100%;
  border-radius: 8px;
  margin: 15px 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.markdown-renderer hr {
  border: none;
  border-top: 1px solid rgba(64, 158, 255, 0.3);
  margin: 30px 0;
}
</style>
