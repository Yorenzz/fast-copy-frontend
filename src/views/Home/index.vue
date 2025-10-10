<script setup lang="ts">
import Threads from '@/components/vueBits/Threads/Threads.vue'
import { Button } from '@/components/ui/button'
import { useDark } from '@/composables/useDark'
import { Moon, Sun } from 'lucide-vue-next'

const { isDark, toggleDark } = useDark()
</script>

<template>
  <Threads :enable-mouse-interaction="true" class="w-full h-screen absolute top-0 left-0 bg-backgrounds" />
  <div
    class="bg-transparent h-screen relative flex justify-center items-center flex-col transition-colors duration-300"
  >
    <!-- 暗黑模式切换按钮 -->
    <div class="absolute top-6 right-6 z-10">
      <Button
        variant="outline"
        size="icon"
        class="rounded-full bg-white/20 dark:bg-white/2 backdrop-blur-sm border-white/20 dark:border-white/10 hover:bg-white/50 dark:hover:bg-white/10 transition-all"
        @click="toggleDark"
      >
        <Sun v-if="isDark" class="h-5 w-5 text-foreground transition-all" />
        <Moon v-else class="h-5 w-5 text-foreground transition-all" />
      </Button>
    </div>
    <div class="text-foreground text-6xl text-center transition-colors duration-300">
      速贴,极致简便的 <br />跨设备剪贴板
    </div>
    <div class="text-muted-foreground text-xl mt-4 transition-colors duration-300">
      无需安装，即开即用。手机复制，电脑粘贴
    </div>
    <div class="mt-4 flex gap-4">
      <Button>快速开始</Button>
      <Button>文档</Button>
    </div>
  </div>
</template>

<style scoped></style>
