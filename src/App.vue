<script setup>
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'
import Footer from '@/components/Footer.vue'
import Header from '@/components/Header.vue'
import Aside from '@/components/Aside.vue'

const route = useRoute()
const pageInfo = computed(() => ({
  path: route.meta.path || '/',
  title: route.meta.title || '404',
  type: route.meta.pageType || 'undefined',
}))

function goBack() {
  window.history.back()
}

</script>

<template>
  <div class="common-layout">
    <el-container class="layout-container">
      <el-aside class="aside">
        <Aside
          :pageInfo="pageInfo"
        />
      </el-aside>
      <el-container class="content-container">
        <el-header class="header">
          <Header />
        </el-header>
        <el-main class="main">
          <el-scrollbar>
            <el-page-header v-if="pageInfo.type !== 'home'" @back="goBack" title='返回'>
              <template #breadcrumb>
                <el-breadcrumb separator="/">
                  <el-breadcrumb-item v-if="pageInfo.type !== 'home'" :to="{ path: '/' }">
                    主页
                  </el-breadcrumb-item>
                  <el-breadcrumb-item> {{pageInfo.title}} </el-breadcrumb-item>
                </el-breadcrumb>
              </template>
              <template #content>
                <span class="text-large font-600 mr-3"> {{ pageInfo.title }} </span>
              </template>
              <br>
                <RouterView />
            </el-page-header>
          </el-scrollbar>
        </el-main>
        <el-footer class="_footer">
          <Footer />
        </el-footer>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped>

.common-layout {
  height: 100vh;
  display: flex;
}

.layout-container {
  flex: 1;
  min-height: 100%;
}

.content-container {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.main {
  flex: 1;
  overflow-y: auto;
  margin-top: 8px;
  margin-bottom: 8px;
  color: rgb(236, 245, 255);
}

.header,
.aside,
._footer,
.main {
  background-color: rgba(100, 100, 103, 0.5);
  border-radius: 10px;
  backdrop-filter: blur(8px);
}

.aside {
  margin-right: 8px;
  width: auto;
}

@media screen and (max-width: 600px) {
  ._footer,
  .aside,
  .header {
    border-radius: 3px;
  }
}
</style>
