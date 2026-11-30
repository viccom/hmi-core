<template>
  <!-- hmi-core（审查 H8）：对齐 maotu 的 el-footer 结构与 npm 外链锚点。
       hmi-studio 用 :deep() 隐藏该 footer，e2e 断言其存在；保留锚点以维持兼容。 -->
  <el-footer class="el-footer">
    <div class="flex justify-center items-center pt-2">
      <el-text>Copyright (c) 2023</el-text>
      <el-link class="ml-10px" href="https://github.com/yaolunmao" target="_blank">咬轮猫</el-link>
      <el-link
        class="ml-10px"
        href="https://www.npmjs.com/package/maotu"
        target="_blank"
      >npm</el-link>
    </div>
  </el-footer>
</template>
<script lang="ts" setup>
import { ElText, ElLink, ElFooter } from 'element-plus';
</script>
