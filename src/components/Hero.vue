<script setup>
const submitSearch = () => {
  const featuredSection = document.getElementById('featured')
  if (featuredSection) {
    featuredSection.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <section id="home" class="relative h-screen min-h-[600px] flex items-center justify-center bg-hero-pattern bg-cover bg-center bg-fixed">
    <div class="absolute inset-0 bg-natwayu-dark/60"></div>

    <div class="relative z-10 max-w-5xl mx-auto px-4 text-center">
      <h2 class="text-natwayu-gold font-sans font-medium tracking-widest uppercase mb-4">
        ยินดีต้อนรับสู่ Natwayu
      </h2>
      <h1 class="text-4xl md:text-6xl lg:text-7xl font-sans text-white font-bold mb-8 leading-tight shadow-sm">
        ค้นพบที่อยู่อาศัย<br><span class="italic text-natwayu-gold font-serif">ระดับมาสเตอร์พีซ</span>
      </h1>
      <p class="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
        รวบรวมบ้านหรู ที่ดินทำเลทอง และคอนโดมิเนียมระดับไฮเอนด์ไว้เพื่อคุณ
      </p>

      <!-- Search Bar -->
      <div class="bg-white/95 backdrop-blur rounded shadow-2xl p-4 md:p-2 max-w-4xl mx-auto">
        <form @submit.prevent="submitSearch" class="flex flex-col md:flex-row gap-4 md:gap-0 md:divide-x md:divide-gray-200">
          <div class="flex-1 px-4 py-2 flex items-center">
            <i class="fas fa-map-marker-alt text-natwayu-green mr-3"></i>
            <div class="w-full text-left">
              <label class="block text-xs font-bold text-gray-500 uppercase font-sans">ทำเลที่ตั้ง</label>
              <input type="text" placeholder="เช่น สุขุมวิท, เขาใหญ่" class="w-full bg-transparent outline-none text-gray-800 placeholder-gray-400 font-sans">
            </div>
          </div>

          <div class="flex-1 px-4 py-2 flex items-center">
            <i class="fas fa-home text-natwayu-green mr-3"></i>
            <div class="w-full text-left">
              <label class="block text-xs font-bold text-gray-500 uppercase font-sans">ประเภท</label>
              <select class="w-full bg-transparent outline-none text-gray-800 cursor-pointer font-sans">
                <option>ทั้งหมด</option>
                <option>บ้านเดี่ยว</option>
                <option>คอนโดมิเนียม</option>
                <option>ที่ดิน</option>
                <option>วิลล่า</option>
              </select>
            </div>
          </div>

          <div class="flex-1 px-4 py-2 flex items-center">
            <i class="fas fa-tag text-natwayu-green mr-3"></i>
            <div class="w-full text-left">
              <label class="block text-xs font-bold text-gray-500 uppercase font-sans">งบประมาณ</label>
              <select class="w-full bg-transparent outline-none text-gray-800 cursor-pointer font-sans">
                <option>ทุกระดับราคา</option>
                <option>5 - 10 ล้านบาท</option>
                <option>10 - 50 ล้านบาท</option>
                <option>50 ล้านบาทขึ้นไป</option>
              </select>
            </div>
          </div>

          <div class="p-2 md:pl-4">
            <button type="submit" class="w-full md:w-auto bg-natwayu-green hover:bg-natwayu-dark text-white px-8 py-4 uppercase text-sm font-bold tracking-wider transition-colors duration-300 h-full flex items-center justify-center shadow-lg font-sans">
              ค้นหา
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
