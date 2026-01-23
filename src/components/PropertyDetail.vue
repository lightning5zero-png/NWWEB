<script setup>
import { ref, computed } from 'vue'
import { 
  X, MapPin, Bed, Bath, Maximize, ExternalLink, 
  ChevronLeft, ChevronRight, Phone, MessageCircle 
} from 'lucide-vue-next'

const props = defineProps({
  property: {
    type: Object,
    required: true
  },
  isOpen: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['close'])

const activeImageIndex = ref(0)
const allImages = computed(() => {
  const images = [...(props.property.images || [])]
  if (props.property.image_url && !images.includes(props.property.image_url)) {
    images.unshift(props.property.image_url)
  }
  return images.length > 0 ? images : ['https://via.placeholder.com/800x600?text=No+Image']
})

const nextImage = () => {
  activeImageIndex.value = (activeImageIndex.value + 1) % allImages.value.length
}

const prevImage = () => {
  activeImageIndex.value = (activeImageIndex.value - 1 + allImages.value.length) % allImages.value.length
}

const close = () => {
  emit('close')
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
    <div class="absolute inset-0 bg-natwayu-dark/80 backdrop-blur-md" @click="close"></div>
    
    <div class="relative bg-white w-full max-w-5xl rounded-sm shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row">
      <!-- Close Button Mobile -->
      <button @click="close" class="absolute top-4 right-4 z-[110] bg-white/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/40 transition-colors md:hidden">
        <X class="w-6 h-6" />
      </button>

      <!-- Left: Image Gallery -->
      <div class="w-full md:w-3/5 bg-black relative flex flex-col">
        <div class="flex-1 relative group overflow-hidden flex items-center justify-center">
          <img 
            :src="allImages[activeImageIndex]" 
            class="max-w-full max-h-full object-contain transition-all duration-500"
            :key="activeImageIndex"
          >
          
          <!-- Navigation Arrows -->
          <template v-if="allImages.length > 1">
            <button @click="prevImage" class="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100">
              <ChevronLeft class="w-6 h-6" />
            </button>
            <button @click="nextImage" class="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100">
              <ChevronRight class="w-6 h-6" />
            </button>
          </template>
          
          <!-- Image Counter -->
          <div class="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs font-sans">
            {{ activeImageIndex + 1 }} / {{ allImages.length }}
          </div>
        </div>

        <!-- Thumbnail Strip -->
        <div v-if="allImages.length > 1" class="h-20 bg-natwayu-dark/50 flex items-center space-x-2 px-4 overflow-x-auto no-scrollbar py-2">
          <div 
            v-for="(img, idx) in allImages" 
            :key="idx"
            @click="activeImageIndex = idx"
            class="h-full aspect-square cursor-pointer rounded-sm overflow-hidden border-2 transition-all flex-shrink-0"
            :class="activeImageIndex === idx ? 'border-natwayu-gold' : 'border-transparent opacity-50'"
          >
            <img :src="img" class="w-full h-full object-cover">
          </div>
        </div>
      </div>

      <!-- Right: Content -->
      <div class="w-full md:w-2/5 p-8 overflow-y-auto flex flex-col h-full bg-white">
        <!-- Close Button Desktop -->
        <button @click="close" class="absolute top-6 right-6 text-gray-400 hover:text-natwayu-dark hidden md:block">
          <X class="w-6 h-6" />
        </button>

        <div class="mb-6">
          <span class="inline-block bg-natwayu-gold text-natwayu-dark text-[10px] font-bold px-3 py-1 uppercase tracking-widest mb-4">
            {{ property.tag }}
          </span>
          <h2 class="text-3xl font-sans font-bold text-natwayu-dark mb-2 leading-tight">{{ property.title }}</h2>
          <p class="text-2xl font-sans font-bold text-natwayu-green">{{ property.price }}</p>
        </div>

        <div class="flex items-center text-gray-500 text-sm mb-8 font-body">
          <MapPin class="w-4 h-4 text-natwayu-gold mr-2 flex-shrink-0" />
          <span>{{ property.location }}</span>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-3 gap-4 py-6 border-y border-gray-100 mb-8">
          <div v-if="property.beds" class="text-center">
            <Bed class="w-5 h-5 mx-auto mb-2 text-natwayu-green" />
            <p class="text-xs font-bold text-gray-400 uppercase">ห้องนอน</p>
            <p class="text-lg font-sans font-bold text-natwayu-dark">{{ property.beds }}</p>
          </div>
          <div v-if="property.baths" class="text-center">
            <Bath class="w-5 h-5 mx-auto mb-2 text-natwayu-green" />
            <p class="text-xs font-bold text-gray-400 uppercase">ห้องน้ำ</p>
            <p class="text-lg font-sans font-bold text-natwayu-dark">{{ property.baths }}</p>
          </div>
          <div class="text-center">
            <Maximize class="w-5 h-5 mx-auto mb-2 text-natwayu-green" />
            <p class="text-xs font-bold text-gray-400 uppercase">พื้นที่</p>
            <p class="text-lg font-sans font-bold text-natwayu-dark">{{ property.area }}</p>
          </div>
        </div>

        <!-- Description -->
        <div class="mb-10">
          <h3 class="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center">
            <span class="w-8 h-px bg-natwayu-gold mr-3"></span>
            รายละเอียดทรัพย์สิน
          </h3>
          <p class="text-gray-600 font-body leading-relaxed whitespace-pre-line text-sm">
            {{ property.description || 'ไม่มีข้อมูลรายละเอียดเพิ่มเติมสำหรับรายการนี้' }}
          </p>
        </div>

        <!-- Actions -->
        <div class="mt-auto space-y-4 pt-6 bg-white sticky bottom-0">
          <a v-if="property.map_link" :href="property.map_link" target="_blank" class="w-full flex items-center justify-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-sm font-bold text-xs uppercase tracking-widest transition-all">
            <ExternalLink class="w-4 h-4" />
            <span>ดูพิกัดบน Google Maps</span>
          </a>
          
          <div class="grid grid-cols-2 gap-4">
            <button class="flex items-center justify-center space-x-2 bg-natwayu-green hover:bg-natwayu-dark text-white py-4 rounded-sm font-bold text-xs uppercase tracking-widest transition-all">
              <Phone class="w-4 h-4" />
              <span>โทรหาเรา</span>
            </button>
            <button class="flex items-center justify-center space-x-2 bg-[#06C755] hover:bg-[#05a647] text-white py-4 rounded-sm font-bold text-xs uppercase tracking-widest transition-all">
              <MessageCircle class="w-4 h-4" />
              <span>ติดต่อ Line</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
