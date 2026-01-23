<script setup>
import { reactive } from 'vue'

const emit = defineEmits(['search'])

const filters = reactive({
  location: '',
  type: 'ทั้งหมด',
  budget: 'ทุกระดับราคา'
})

const provinces = [
  'กรุงเทพมหานคร', 'พระนครศรีอยุธยา', 'นนทบุรี', 'ปทุมธานี', 'สมุทรปราการ',
  'ชลบุรี', 'เชียงใหม่', 'ภูเก็ต', 'ประจวบคีรีขันธ์', 'กาญจนบุรี', 'ระยอง'
]

const submitSearch = () => {
  emit('search', { ...filters })
}
</script>

<template>
  <section id="home" class="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
    <!-- New Premium Background Image -->
    <div class="absolute inset-0 z-0">
      <img 
        src="/hero-bg.png" 
        alt="Luxury Villa Background" 
        class="w-full h-full object-cover"
      >
      <!-- Full-screen Glassmorphism / Scrim -->
      <div class="absolute inset-0 bg-black/30 backdrop-blur-[3px]"></div>
    </div>

    <div class="relative z-10 max-w-5xl mx-auto px-4 text-center">
      <h2 class="text-natwayu-gold font-sans font-medium tracking-[0.3em] uppercase mb-4 animate-fade-in text-sm md:text-base drop-shadow-sm">
        ยินดีต้อนรับสู่ Natwayu Property
      </h2>
      <h1 class="text-5xl md:text-7xl lg:text-8xl font-sans text-white font-bold mb-8 leading-tight drop-shadow-md">
        ค้นพบที่อยู่อาศัย<br><span class="italic text-natwayu-gold font-serif drop-shadow-md">ระดับมาสเตอร์พีซ</span>
      </h1>
      <p class="text-gray-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light drop-shadow-sm">
        รวบรวมบ้านหรู ที่ดินทำเลทอง และคอนโดมิเนียมระดับไฮเอนด์ไว้เพื่อคุณ
      </p>

      <!-- Search Bar -->
      <div class="bg-white/95 backdrop-blur-md rounded shadow-2xl p-4 md:p-2 max-w-4xl mx-auto transition-all hover:shadow-natwayu-gold/20">
        <form @submit.prevent="submitSearch" class="flex flex-col md:flex-row gap-4 md:gap-0 md:divide-x md:divide-gray-200">
          <!-- Province Selector -->
          <div class="flex-1 px-4 py-2 flex items-center group">
            <i class="fas fa-map-marker-alt text-natwayu-green mr-3 group-hover:scale-110 transition-transform"></i>
            <div class="w-full text-left">
              <label class="block text-[10px] font-bold text-gray-400 uppercase font-sans tracking-tighter">ทำเล / จังหวัด</label>
              <select v-model="filters.location" class="w-full bg-transparent outline-none text-gray-800 cursor-pointer font-sans text-sm font-semibold">
                <option value="">ทุกทำเล</option>
                <option v-for="province in provinces" :key="province" :value="province">{{ province }}</option>
              </select>
            </div>
          </div>

          <div class="flex-1 px-4 py-2 flex items-center group">
            <i class="fas fa-home text-natwayu-green mr-3 group-hover:scale-110 transition-transform"></i>
            <div class="w-full text-left">
              <label class="block text-[10px] font-bold text-gray-400 uppercase font-sans tracking-tighter">ประเภท</label>
              <select v-model="filters.type" class="w-full bg-transparent outline-none text-gray-800 cursor-pointer font-sans text-sm font-semibold">
                <option>ทั้งหมด</option>
                <option>บ้านเดี่ยว</option>
                <option>คอนโดมิเนียม</option>
                <option>ที่ดิน</option>
                <option>อาคารพาณิชย์</option>
              </select>
            </div>
          </div>

          <div class="flex-1 px-4 py-2 flex items-center group">
            <i class="fas fa-tag text-natwayu-green mr-3 group-hover:scale-110 transition-transform"></i>
            <div class="w-full text-left">
              <label class="block text-[10px] font-bold text-gray-400 uppercase font-sans tracking-tighter">งบประมาณ</label>
              <select v-model="filters.budget" class="w-full bg-transparent outline-none text-gray-800 cursor-pointer font-sans text-sm font-semibold">
                <option>ทุกระดับราคา</option>
                <option>ตำกว่า 10 ล้านบาท</option>
                <option>10 - 50 ล้านบาท</option>
                <option>50 ล้านบาทขึ้นไป</option>
              </select>
            </div>
          </div>

          <div class="p-2 md:pl-4">
            <button type="submit" class="w-full md:w-auto bg-natwayu-green hover:bg-natwayu-dark text-white px-10 py-4 uppercase text-sm font-bold tracking-widest transition-all duration-500 h-full flex items-center justify-center shadow-lg hover:shadow-xl font-sans active:scale-95">
              ค้นหา
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes fade-in {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 1s ease-out forwards;
}
</style>
