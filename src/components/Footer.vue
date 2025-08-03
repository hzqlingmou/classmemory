<script setup lang="ts">
import yiyan from '@/components/yiyan.vue'
</script>

<template>
  <el-row class="main-footer" :gutter="20" justify="space-evenly">
    <el-col class="yiyan" :span="12">
      <yiyan />
    </el-col>
    <el-col class="info" :span="12">
      <div>
        <el-text type="info">&copy </el-text>
        <a href="https://escaped.icu" target="_blank" class="link">逸燧</a>
        <el-text type="info"> Made With Love ♥</el-text>
      </div>
    </el-col>
  </el-row>
</template>

<style scoped>
.main-footer {
  min-height: 36px;
}

.yiyan {
  margin-top: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.info {
  text-align: right;
  padding: 8px;
}

.link {
  color: rgb(121, 187, 255);
  text-decoration: none;
  transition: 0.3s ease;
}

.link:hover {
  color: rgb(198, 226, 255);
  text-decoration: underline dotted;
}
</style>
