<script setup>
import { reactive } from 'vue'

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: ''
})

const handleSubmit = () => {
  alert('ขอบคุณสำหรับข้อความ เจ้าหน้าที่จะติดต่อกลับโดยเร็วที่สุด')
  // Reset form
  form.firstName = ''
  form.lastName = ''
  form.email = ''
  form.phone = ''
  form.message = ''
}
</script>

<template>
  <section id="contact" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex flex-col lg:flex-row shadow-2xl rounded-sm overflow-hidden">
        <!-- Contact Form -->
        <div class="w-full lg:w-1/2 p-10 md:p-16 bg-white">
          <span class="text-natwayu-gold font-bold tracking-widest uppercase text-xs mb-2 block font-sans">ติดต่อเรา</span>
          <h2 class="text-3xl font-sans text-natwayu-green font-bold mb-8">เริ่มต้นการเดินทางของคุณ</h2>

          <form @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">ชื่อจริง</label>
                <input v-model="form.firstName" type="text" class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent font-sans" required>
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">นามสกุล</label>
                <input v-model="form.lastName" type="text" class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent font-sans" required>
              </div>
            </div>

            <div class="mb-6">
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">อีเมล</label>
              <input v-model="form.email" type="email" class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent font-sans" required>
            </div>

            <div class="mb-6">
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">เบอร์โทรศัพท์</label>
              <input v-model="form.phone" type="tel" class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent font-sans">
            </div>

            <div class="mb-10">
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">ข้อความ / สิ่งที่ต้องการ</label>
              <textarea v-model="form.message" rows="4" class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent resize-none font-sans"></textarea>
            </div>

            <button type="submit" class="w-full bg-natwayu-green hover:bg-natwayu-dark text-white font-bold uppercase text-sm px-8 py-4 tracking-wider transition-all duration-300 shadow-lg hover:shadow-xl font-sans">
              ส่งข้อความ
            </button>
          </form>
        </div>

        <!-- Map / Info Side -->
        <div class="w-full lg:w-1/2 relative bg-natwayu-dark text-white">
          <div class="absolute inset-0 opacity-40 map-pattern"></div>
          <div class="absolute inset-0 bg-gradient-to-br from-natwayu-green/90 to-natwayu-dark/90"></div>

          <div class="relative z-10 p-10 md:p-16 h-full flex flex-col justify-center">
            <h3 class="text-2xl font-sans font-bold mb-8 text-natwayu-gold">สำนักงานใหญ่</h3>

            <div class="space-y-8">
              <div class="flex items-start">
                <div class="w-10 h-10 rounded-full border border-natwayu-gold flex items-center justify-center flex-shrink-0 mr-4">
                  <i class="fas fa-map-marker-alt text-natwayu-gold"></i>
                </div>
                <div>
                  <p class="font-bold uppercase tracking-wider text-sm mb-1 font-sans">ที่อยู่</p>
                  <p class="text-gray-300 font-light font-body">155/53 หมู่ที่ 3 อำเภอ พระนครศรีอยุธยา <br>จังหวัดพระนครศรีอยุธยา 13000</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="w-10 h-10 rounded-full border border-natwayu-gold flex items-center justify-center flex-shrink-0 mr-4">
                  <i class="fas fa-phone text-natwayu-gold"></i>
                </div>
                <div>
                  <p class="font-bold uppercase tracking-wider text-sm mb-1 font-sans">โทรศัพท์</p>
                  <p class="text-gray-300 font-light font-body">035-951-545</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="w-10 h-10 rounded-full border border-natwayu-gold flex items-center justify-center flex-shrink-0 mr-4">
                  <i class="fas fa-envelope text-natwayu-gold"></i>
                </div>
                <div>
                  <p class="font-bold uppercase tracking-wider text-sm mb-1 font-sans">อีเมล</p>
                  <p class="text-gray-300 font-light font-body">contact@natwayuproperty.co.th</p>
                </div>
              </div>
            </div>

            <!-- Mini Visual Map Indicator -->
            <div class="mt-12 w-full h-40 bg-white/10 rounded border border-white/20 flex items-center justify-center relative overflow-hidden group cursor-pointer">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3865.534875400162!2d100.59975879999999!3d14.3384289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e275ce0f35c1af%3A0x62ddc5ca457f21fd!2z4Lia4Lij4Li04Lip4Lix4LiXIOC4hOC4iuC4o-C4seC4geC4qeC5jOC4geC4suC4o-C4muC4seC4jeC4iuC4teC5geC4peC4sOC4geC4juC4q-C4oeC4suC4oiDguIjguLPguIHguLHguJQ!5e0!3m2!1sth!2sth!4v1768285728444!5m2!1sth!2sth" 
                width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade">
              </iframe>
              <div class="absolute bottom-2 right-2 text-xs bg-black/50 px-2 py-1 rounded text-white font-sans">
                ดูแผนที่ Google Maps
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
