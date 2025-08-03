<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { ref, onMounted } from "vue";

const phrase = ref('正在加载一言...')

const fetchPhrase = async () => {
  try {
    const response = await fetch('https://v1.hitokoto.cn?c=d&encode=json')
    const data = await response.json()
    phrase.value = data.hitokoto || '今日箴言'
  } catch (error) {
    console.error('一言获取失败:', error)
    phrase.value = '旅途的意义在于过程而非终点'
  }
}

async function copyText() {
  try {
    await navigator.clipboard.writeText(phrase.value);
    ElMessage.primary('已复制');
  } catch (err) {
    console.error('复制失败:', err);
    const textArea = document.createElement('textarea');
    textArea.value = phrase.value;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    ElMessage.primary('已复制');
  }
}

onMounted(() => {
  fetchPhrase()
})
</script>

<template>
  <el-tooltip
    class="box-item"
    effect="light"
    content="单击以复制"
    placement="right"
  >
    <el-text class="text" type="primary" @click="copyText()">{{ phrase }}</el-text>
  </el-tooltip>
</template>

<style scoped>
.text {
  cursor: pointer;
  user-select: none;
  transition: 0.3s ease;
}

.text:hover {
  color: rgb(198, 226, 255);
}
</style>
