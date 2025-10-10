<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useDark } from '@/composables/useDark'

const { initTheme } = useDark()

let cleanup: (() => void) | undefined

onMounted(() => {
  cleanup = initTheme()
})

onUnmounted(() => {
  cleanup?.()
})
</script>

<template>
  <router-view></router-view>
</template>

<style scoped></style>
