<script setup>
const emit = defineEmits(['selectType'])
</script>

<template>
  <section id="categories" class="py-16 bg-white border-b border-gray-100">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-12">
        <span class="text-natwayu-green font-bold tracking-widest uppercase text-sm block mb-2 font-sans">ประเภทอสังหาริมทรัพย์</span>
        <h2 class="text-3xl font-sans text-gray-900 font-bold">เลือกชมตามความต้องการ</h2>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div @click="emit('selectType', 'บ้านเดี่ยว')" class="group bg-natwayu-cream p-6 rounded text-center cursor-pointer hover:bg-natwayu-green hover:shadow-xl transition-all duration-300">
          <div class="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-4 text-natwayu-gold group-hover:text-natwayu-green shadow-sm">
            <i class="fas fa-home text-2xl"></i>
          </div>
          <h3 class="font-sans font-bold text-lg text-natwayu-dark group-hover:text-white">บ้านเดี่ยว</h3>
          <p class="text-sm text-gray-500 mt-2 group-hover:text-gray-200">บ้านหรูและวิลล่า</p>
        </div>

        <div @click="emit('selectType', 'คอนโดมิเนียม')" class="group bg-natwayu-cream p-6 rounded text-center cursor-pointer hover:bg-natwayu-green hover:shadow-xl transition-all duration-300">
          <div class="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-4 text-natwayu-gold group-hover:text-natwayu-green shadow-sm">
            <i class="fas fa-city text-2xl"></i>
          </div>
          <h3 class="font-sans font-bold text-lg text-natwayu-dark group-hover:text-white">คอนโดมิเนียม</h3>
          <p class="text-sm text-gray-500 mt-2 group-hover:text-gray-200">เพนท์เฮาส์ใจกลางเมือง</p>
        </div>

        <div @click="emit('selectType', 'ที่ดิน')" class="group bg-natwayu-cream p-6 rounded text-center cursor-pointer hover:bg-natwayu-green hover:shadow-xl transition-all duration-300">
          <div class="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-4 text-natwayu-gold group-hover:text-natwayu-green shadow-sm">
            <i class="fas fa-tree text-2xl"></i>
          </div>
          <h3 class="font-sans font-bold text-lg text-natwayu-dark group-hover:text-white">ที่ดิน</h3>
          <p class="text-sm text-gray-500 mt-2 group-hover:text-gray-200">ที่ดินเปล่าศักยภาพสูง</p>
        </div>

        <div @click="emit('selectType', 'อาคารพาณิชย์')" class="group bg-natwayu-cream p-6 rounded text-center cursor-pointer hover:bg-natwayu-green hover:shadow-xl transition-all duration-300">
          <div class="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center mb-4 text-natwayu-gold group-hover:text-natwayu-green shadow-sm">
            <i class="fas fa-building text-2xl"></i>
          </div>
          <h3 class="font-sans font-bold text-lg text-natwayu-dark group-hover:text-white">อาคารพาณิชย์</h3>
          <p class="text-sm text-gray-500 mt-2 group-hover:text-gray-200">สำนักงานและตึกแถว</p>
        </div>
      </div>
    </div>
  </section>
</template>
