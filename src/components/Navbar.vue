<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav 
    class="fixed w-full z-50 bg-natwayu-dark/95 backdrop-blur-sm shadow-lg border-b border-natwayu-gold/30 transition-all duration-300"
    :class="{ 'shadow-xl py-0': isScrolled, 'py-2': !isScrolled }"
    id="navbar"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">
        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center cursor-pointer" @click="scrollToTop">
          <div class="w-10 h-10 border-2 border-natwayu-gold flex items-center justify-center mr-3 rounded-sm">
            <span class="text-natwayu-gold font-serif text-xl font-bold">N</span>
          </div>
          <div>
            <h1 class="text-white font-sans font-bold text-lg tracking-widest uppercase">Natwayu</h1>
            <p class="text-natwayu-gold text-xs tracking-[0.3em] uppercase">Property</p>
          </div>
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-8 items-center">
          <a href="#home" class="text-gray-300 hover:text-natwayu-gold transition-colors text-sm uppercase font-sans font-medium">หน้าหลัก</a>
          <a href="#categories" class="text-gray-300 hover:text-natwayu-gold transition-colors text-sm uppercase font-sans font-medium">ประเภททรัพย์</a>
          <a href="#featured" class="text-gray-300 hover:text-natwayu-gold transition-colors text-sm uppercase font-sans font-medium">รายการแนะนำ</a>
          <a href="#list-property" class="text-gray-300 hover:text-natwayu-gold transition-colors text-sm uppercase font-sans font-medium">ฝากขาย</a>
          <a href="#contact" class="px-6 py-2 bg-transparent border border-natwayu-gold text-natwayu-gold hover:bg-natwayu-gold hover:text-natwayu-dark transition-all duration-300 uppercase text-xs font-bold tracking-wider font-sans">
            ติดต่อเรา
          </a>
        </div>

        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center">
          <button @click="toggleMenu" class="text-natwayu-gold hover:text-white focus:outline-none">
            <i class="fas" :class="isMenuOpen ? 'fa-times' : 'fa-bars'" style="font-size: 1.5rem;"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Panel -->
    <div v-if="isMenuOpen" class="md:hidden bg-natwayu-dark border-t border-gray-800">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        <a href="#home" @click="isMenuOpen = false" class="block px-3 py-2 text-base font-medium text-white hover:text-natwayu-gold font-sans">หน้าหลัก</a>
        <a href="#categories" @click="isMenuOpen = false" class="block px-3 py-2 text-base font-medium text-gray-300 hover:text-natwayu-gold font-sans">ประเภททรัพย์</a>
        <a href="#featured" @click="isMenuOpen = false" class="block px-3 py-2 text-base font-medium text-gray-300 hover:text-natwayu-gold font-sans">รายการแนะนำ</a>
        <a href="#list-property" @click="isMenuOpen = false" class="block px-3 py-2 text-base font-medium text-gray-300 hover:text-natwayu-gold font-sans">ฝากขาย</a>
        <a href="#contact" @click="isMenuOpen = false" class="block px-3 py-2 text-base font-medium text-gray-300 hover:text-natwayu-gold font-sans">ติดต่อ</a>
      </div>
    </div>
  </nav>
</template>
