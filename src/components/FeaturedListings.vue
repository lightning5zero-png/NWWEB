<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabaseClient'
import { MapPin, Bed, Bath, Ruler, Loader2 } from 'lucide-vue-next'
import PropertyDetail from './PropertyDetail.vue'

const properties = ref([])
const loading = ref(true)
const selectedProperty = ref(null)
const isModalOpen = ref(false)

const fetchProperties = async () => {
  loading.value = true
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (!error) {
    properties.value = data
  }
  loading.value = false
}

const openDetail = (property) => {
  selectedProperty.value = property
  isModalOpen.value = true
}

onMounted(() => {
  fetchProperties()
})
</script>

<template>
  <section id="featured" class="py-20 md:py-28 px-4 bg-white">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="text-natwayu-green font-bold tracking-widest uppercase text-sm block mb-2 font-sans">คัดสรรพิเศษเพื่อคุณ</span>
        <h2 class="text-3xl md:text-5xl font-sans text-gray-900 font-bold">อสังหาริมทรัพย์แนะนำ</h2>
        <div class="w-24 h-1 bg-natwayu-gold mx-auto mt-6"></div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="flex flex-col items-center justify-center py-20 text-gray-400">
        <Loader2 class="w-10 h-10 animate-spin mb-4 text-natwayu-gold" />
        <p class="font-sans">กำลังอัปเดตข้อมูลล่าสุด...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="properties.length === 0" class="text-center py-20 bg-natwayu-cream rounded-xl border-2 border-dashed border-gray-200">
        <p class="text-gray-500 font-sans">ยังไม่มีรายการทรัพย์สินในขณะนี้ โปรดกลับมาตรวจสอบใหม่ภายหลัง</p>
      </div>

      <!-- Property Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div 
          v-for="property in properties" 
          :key="property.id" 
          @click="openDetail(property)"
          class="group bg-white rounded-sm shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer hover-card-zoom"
        >
          <div class="relative h-64 overflow-hidden">
            <div class="absolute top-4 left-4 z-10 bg-natwayu-gold text-natwayu-dark text-xs font-bold px-3 py-1 uppercase tracking-wide font-sans">
              {{ property.tag }}
            </div>
            <img :src="property.image_url || 'https://via.placeholder.com/800x600?text=NATWAYU+PROPERTY'" :alt="property.title" class="card-img w-full h-full object-cover transition-transform duration-700">
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p class="text-white font-bold text-lg font-sans">{{ property.price }}</p>
            </div>
          </div>
          <div class="p-6">
            <h3 class="text-xl font-sans font-bold text-natwayu-green mb-2 group-hover:text-natwayu-gold transition-colors">
              {{ property.title }}
            </h3>
            <p class="text-gray-500 text-sm mb-4 font-body flex items-start">
              <MapPin class="w-4 h-4 text-natwayu-gold mr-2 mt-0.5 flex-shrink-0" /> 
              <span>{{ property.location }}</span>
            </p>
            <div class="flex justify-between items-center border-t border-gray-100 pt-4 text-gray-600 text-sm font-sans">
              <template v-if="property.type !== 'ที่ดิน'">
                <span class="flex items-center"><Bed class="w-4 h-4 mr-2 text-natwayu-green" /> {{ property.beds || 0 }} นอน</span>
                <span class="flex items-center"><Bath class="w-4 h-4 mr-2 text-natwayu-green" /> {{ property.baths || 0 }} น้ำ</span>
                <span class="flex items-center"><Ruler class="w-4 h-4 mr-2 text-natwayu-green" /> {{ property.area }}</span>
              </template>
              <template v-else>
                <span class="flex items-center"><Ruler class="w-4 h-4 mr-2 text-natwayu-green" /> {{ property.area }}</span>
                <span class="flex items-center text-xs bg-gray-100 px-2 py-1 rounded">โฉนดพร้อมโอน</span>
              </template>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-16 text-center">
        <a href="#" class="inline-block border-2 border-natwayu-green text-natwayu-green hover:bg-natwayu-green hover:text-white px-10 py-3 uppercase text-sm font-bold tracking-widest transition-all duration-300 font-sans">
          ดูรายการทั้งหมด
        </a>
      </div>
    </div>

    <!-- Detail Modal -->
    <PropertyDetail 
      v-if="selectedProperty" 
      :property="selectedProperty" 
      :is-open="isModalOpen" 
      @close="isModalOpen = false" 
    />
  </section>
</template>
