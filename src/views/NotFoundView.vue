<script setup lang="ts">

const url = "https://http.cat/404"

</script>

<template>
  <div class="view404">
    <el-image
      fit="contain"
      :src="url"
      class="img"
    />
  </div>
</template>

<style scoped>
.view404 {
  text-align: center;
}

.img {
  width: 50%;
}

@media screen and (max-width: 600px) {
  .img {
    width: 100%;
  }
}
</style>
