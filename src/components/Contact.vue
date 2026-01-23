<script setup>
import { reactive, ref, onMounted } from 'vue'
import { supabase } from '../lib/supabaseClient'
import emailjs from '@emailjs/browser'
import { Loader2, AlertCircle, CheckCircle } from 'lucide-vue-next'

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: ''
})

const loading = ref(false)
const submitted = ref(false)
const error = ref('')
const emailCount = ref(0)
const isLimitReached = ref(false)
const limit = 200

// Fetch current month's submission count
const checkRateLimit = async () => {
  const now = new Date()
  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
  
  const { count, error: countError } = await supabase
    .from('contact_logs')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', firstDay)

  if (!countError) {
    emailCount.value = count || 0
    if (emailCount.value >= limit) {
      isLimitReached.value = true
    }
  }
}

const handleSubmit = async () => {
  if (isLimitReached.value) {
    error.value = 'ขออภัย ขณะนี้โควตาการส่งเมลของเดือนนี้เต็มแล้ว โปรดติดต่อทางโทรศัพท์แทนครับ'
    return
  }

  loading.value = true
  error.value = ''

  try {
    // 1. Send Email via EmailJS
    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'default_service'
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_id'
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (publicKey) {
      await emailjs.send(
        serviceID,
        templateID,
        {
          from_name: `${form.firstName} ${form.lastName}`,
          from_email: form.email,
          from_phone: form.phone,
          message: form.message,
          to_email: 'contact@natwayuproperty.co.th'
        },
        publicKey
      )
    }

    // 2. Log to Supabase for Rate Limiting
    const { error: logError } = await supabase
      .from('contact_logs')
      .insert([{}])

    if (logError) throw logError

    submitted.value = true
    // Reset form
    Object.assign(form, { firstName: '', lastName: '', email: '', phone: '', message: '' })
    checkRateLimit()
  } catch (err) {
    error.value = 'เกิดข้อผิดพลาดในการส่งข้อมูล โปรดลองอีกครั้งหรือติดต่อเราโดยตรงครับ'
    console.error('Submission error:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  checkRateLimit()
})
</script>

<template>
  <section id="contact" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4">
      <div class="flex flex-col lg:flex-row shadow-2xl rounded-sm overflow-hidden border border-gray-100">
        
        <!-- Contact Form (Left) -->
        <div class="w-full lg:w-1/2 p-10 md:p-16 bg-white shrink-0">
          <div v-if="!submitted">
            <div class="mb-2">
              <span class="text-natwayu-gold font-bold tracking-widest uppercase text-xs block font-sans">ติดต่อเรา</span>
            </div>
            <h2 class="text-3xl font-sans text-natwayu-green font-bold mb-8">เริ่มต้นการเดินทางของคุณ</h2>

            <form @submit.prevent="handleSubmit">
              <div v-if="isLimitReached" class="bg-amber-50 border border-amber-200 p-4 rounded-sm flex items-start space-x-3 mb-6">
                <AlertCircle class="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p class="text-xs text-amber-800 font-body">
                  ขณะนี้ระบบส่งเมลอัตโนมัติถึงขีดจำกัดสูงสุดของเดือนนี้แล้ว (200 ฉบับ) 
                  รบกวนติดต่อเราผ่านทาง <strong>Line</strong> หรือ <strong>โทรศัพท์</strong> ขอบคุณครับ
                </p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">ชื่อจริง</label>
                  <input 
                    v-model="form.firstName" 
                    type="text" 
                    required 
                    :disabled="isLimitReached"
                    class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent font-sans disabled:opacity-50"
                  >
                </div>
                <div>
                  <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">นามสกุล</label>
                  <input 
                    v-model="form.lastName" 
                    type="text" 
                    required 
                    :disabled="isLimitReached"
                    class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent font-sans disabled:opacity-50"
                  >
                </div>
              </div>

              <div class="mb-6">
                <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">อีเมล</label>
                <input 
                  v-model="form.email" 
                  type="email" 
                  required 
                  :disabled="isLimitReached"
                  class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent font-sans disabled:opacity-50"
                >
              </div>

              <div class="mb-6">
                <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">เบอร์โทรศัพท์</label>
                <input 
                  v-model="form.phone" 
                  type="tel" 
                  :disabled="isLimitReached"
                  class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent font-sans disabled:opacity-50"
                >
              </div>

              <div class="mb-10">
                <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">ข้อความ / สิ่งที่ต้องการ</label>
                <textarea 
                  v-model="form.message" 
                  rows="4" 
                  :disabled="isLimitReached"
                  class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold transition-colors bg-transparent resize-none font-sans disabled:opacity-50"
                ></textarea>
              </div>

              <div v-if="error" class="text-red-500 text-xs font-body italic mb-4">
                {{ error }}
              </div>

              <button 
                type="submit" 
                :disabled="loading || isLimitReached"
                class="w-full bg-natwayu-green hover:bg-natwayu-dark text-white font-bold uppercase text-sm px-8 py-4 tracking-wider transition-all duration-300 shadow-lg hover:shadow-xl font-sans flex items-center justify-center space-x-3 disabled:opacity-50 disabled:bg-gray-400"
              >
                <Loader2 v-if="loading" class="w-4 h-4 animate-spin" />
                <span>{{ isLimitReached ? 'ส่งเต็มโควตา' : (loading ? 'กำลังส่ง...' : 'ส่งข้อความ') }}</span>
              </button>
            </form>
          </div>

          <!-- Success State -->
          <div v-else class="h-full flex flex-col items-center justify-center text-center py-20 px-4">
            <div class="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <CheckCircle class="w-12 h-12 text-green-500" />
            </div>
            <h3 class="text-2xl font-sans font-bold text-natwayu-dark mb-4">ส่งข้อความสำเร็จ!</h3>
            <p class="text-gray-600 font-body mb-8">ขอบคุณครับ ทีมงานได้รับข้อมูลของคุณเรียบร้อยแล้ว เราจะติดต่อกลับโดยเร็วที่สุด</p>
            <button @click="submitted = false" class="text-natwayu-green font-bold text-xs uppercase tracking-widest border-b-2 border-natwayu-green pb-1 font-sans">ส่งข้อความเพิ่มเติม</button>
          </div>
        </div>

        <!-- Map / Info Side (Right) -->
        <div class="w-full lg:w-1/2 relative bg-natwayu-dark text-white overflow-hidden">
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
                  <p class="text-gray-300 font-light font-body text-sm leading-relaxed">155/53 หมู่ที่ 3 อำเภอ พระนครศรีอยุธยา <br>จังหวัดพระนครศรีอยุธยา 13000</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="w-10 h-10 rounded-full border border-natwayu-gold flex items-center justify-center flex-shrink-0 mr-4">
                  <i class="fas fa-phone text-natwayu-gold"></i>
                </div>
                <div>
                  <p class="font-bold uppercase tracking-wider text-sm mb-1 font-sans">โทรศัพท์</p>
                  <p class="text-gray-300 font-light font-body text-sm">035-951-545</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="w-10 h-10 rounded-full border border-natwayu-gold flex items-center justify-center flex-shrink-0 mr-4">
                  <i class="fas fa-envelope text-natwayu-gold"></i>
                </div>
                <div>
                  <p class="font-bold uppercase tracking-wider text-sm mb-1 font-sans">อีเมล</p>
                  <p class="text-gray-300 font-light font-body text-sm">contact@natwayuproperty.co.th</p>
                </div>
              </div>
            </div>

            <!-- Mini Visual Map Indicator -->
            <div class="mt-12 w-full h-40 bg-white/10 rounded border border-white/20 flex items-center justify-center relative overflow-hidden group cursor-pointer">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3865.534875400162!2d100.59975879999999!3d14.3384289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e275ce0f35c1af%3A0x62ddc5ca457f21fd!2z4Lia4Lij4Li04Lip4Lix4LiXIOC4hOC4iuC4o-C4seC4geC4qeC5jOC4geC4suC4o-C4muC4seC4jeC4iuC4teC5geC4peC4sOC4geC4juC4q-C4oeC4suC4oiDguIjguLPguIHguLHguJQ!5e0!3m2!1sth!2sth!4v1768285728444!5m2!1sth!2sth" 
                class="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                allowfullscreen="" 
                loading="lazy"
              ></iframe>
              <div class="absolute bottom-2 right-2 text-[10px] bg-black/50 px-2 py-1 rounded text-white font-sans pointer-events-none uppercase tracking-widest">
                Google Maps
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
