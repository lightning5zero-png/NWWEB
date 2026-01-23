<script setup>
const testimonials = [
  {
    quote: '"Natwayu Property ช่วยหาบ้านที่ตรงกับความต้องการของครอบครัวเราได้เกินความคาดหมาย ใส่ใจในทุกรายละเอียดจริงๆ"',
    author: 'คุณเจมส์ และ คุณศรันยา',
    title: 'นักลงทุน'
  },
  {
    quote: '"มืออาชีพและรักษาความเป็นส่วนตัวได้ดีมาก การขายบ้านเป็นเรื่องง่ายเมื่อมีทีมงานนี้ดูแล"',
    author: 'คุณเอเลน่า โรดริเกซ',
    title: 'สถาปนิก'
  },
  {
    quote: '"ตั้งแต่การปรึกษาครั้งแรกจนถึงวันโอนกรรมสิทธิ์ ทุกอย่างราบรื่นและดูพรีเมียมสมชื่อ"',
    author: 'คุณไมเคิล เฉิน',
    title: 'CEO, Tech Innovations'
  }
]

const partners = ['KHOTCHARAK ACCOUNTING AND LAW', 'KHASHIN EXPORT', 'TTC LEGACY GROUP', 'P&O LOGISTICS']
</script>

<template>
  <section class="py-20 bg-natwayu-green text-white">
    <div class="max-w-7xl mx-auto px-4">
      <div class="text-center mb-16">
        <i class="fas fa-quote-left text-4xl text-natwayu-gold mb-6 opacity-50"></i>
        <h2 class="text-3xl md:text-4xl font-sans font-bold mb-12">ความไว้วางใจจากลูกค้า</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20">
        <div v-for="(testimonial, index) in testimonials" :key="index" class="bg-natwayu-dark/30 p-8 rounded border border-white/10 hover:border-natwayu-gold/50 transition-colors">
          <p class="italic text-gray-300 mb-6 font-body">{{ testimonial.quote }}</p>
          <h4 class="font-sans font-bold text-natwayu-gold">{{ testimonial.author }}</h4>
          <p class="text-xs text-gray-400 uppercase mt-1 font-sans">{{ testimonial.title }}</p>
        </div>
      </div>

      <!-- Partner Logos -->
      <div class="border-t border-white/10 pt-10">
        <p class="text-center text-xs text-natwayu-gold uppercase tracking-[0.3em] mb-8 font-sans">พันธมิตรทางธุรกิจของเรา</p>
        <div class="flex flex-wrap justify-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500 font-serif">
          <span v-for="partner in partners" :key="partner" class="text-xl font-bold">{{ partner }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
