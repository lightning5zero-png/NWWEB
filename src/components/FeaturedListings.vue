<script setup>
const properties = [
  {
    id: 1,
    title: 'เดอะ เอมเมอรัลด์ วิลล่า',
    price: '฿145,000,000',
    location: 'สุขุมวิท 39, กรุงเทพฯ',
    beds: 5,
    baths: 6,
    area: '650 ตร.ม.',
    tag: 'แนะนำ',
    tagClass: 'bg-natwayu-gold text-natwayu-dark',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'โอเชียนวิว เพนท์เฮาส์',
    price: '฿85,000,000',
    location: 'พัทยาเหนือ, ชลบุรี',
    beds: 3,
    baths: 4,
    area: '320 ตร.ม.',
    tag: 'มาใหม่',
    tagClass: 'bg-natwayu-dark text-white',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'ที่ดินแปลงสวย วิวเขาใหญ่',
    price: '฿250,000,000',
    location: 'ปากช่อง, นครราชสีมา',
    area: '20 ไร่',
    info: 'โฉนดพร้อมโอน',
    tag: 'ที่ดิน',
    tagClass: 'bg-natwayu-green text-white',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
]
</script>

<template>
  <section id="featured" class="py-20 md:py-28 px-4 bg-white">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <span class="text-natwayu-green font-bold tracking-widest uppercase text-sm block mb-2 font-sans">คัดสรรพิเศษเพื่อคุณ</span>
        <h2 class="text-3xl md:text-5xl font-sans text-gray-900 font-bold">อสังหาริมทรัพย์แนะนำ</h2>
        <div class="w-24 h-1 bg-natwayu-gold mx-auto mt-6"></div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div v-for="property in properties" :key="property.id" class="group bg-white rounded-sm shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 cursor-pointer hover-card-zoom">
          <div class="relative h-64 overflow-hidden">
            <div :class="['absolute top-4 left-4 z-10 text-xs font-bold px-3 py-1 uppercase tracking-wide font-sans', property.tagClass]">
              {{ property.tag }}
            </div>
            <img :src="property.image" :alt="property.title" class="card-img w-full h-full object-cover transition-transform duration-700">
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p class="text-white font-bold text-lg font-sans">{{ property.price }}</p>
            </div>
          </div>
          <div class="p-6">
            <h3 class="text-xl font-sans font-bold text-natwayu-green mb-2 group-hover:text-natwayu-gold transition-colors">
              {{ property.title }}
            </h3>
            <p class="text-gray-500 text-sm mb-4 font-body">
              <i class="fas fa-map-marker-alt text-natwayu-gold mr-2"></i> {{ property.location }}
            </p>
            <div class="flex justify-between items-center border-t border-gray-100 pt-4 text-gray-600 text-sm font-sans">
              <template v-if="property.beds">
                <span class="flex items-center"><i class="fas fa-bed mr-2 text-natwayu-green"></i> {{ property.beds }} นอน</span>
                <span class="flex items-center"><i class="fas fa-bath mr-2 text-natwayu-green"></i> {{ property.baths }} น้ำ</span>
                <span class="flex items-center"><i class="fas fa-ruler-combined mr-2 text-natwayu-green"></i> {{ property.area }}</span>
              </template>
              <template v-else>
                <span class="flex items-center"><i class="fas fa-vector-square mr-2 text-natwayu-green"></i> {{ property.area }}</span>
                <span class="flex items-center text-xs bg-gray-100 px-2 py-1 rounded">{{ property.info }}</span>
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
  </section>
</template>
