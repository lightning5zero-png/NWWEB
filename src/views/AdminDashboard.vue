<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../lib/supabaseClient'
import { 
  Plus, Edit2, Trash2, LogOut, Upload, Loader2, 
  Home, Bed, Bath, Maximize, MapPin, Tag, Image as ImageIcon,
  X, ExternalLink, FileText
} from 'lucide-vue-next'

const router = useRouter()
const properties = ref([])
const loading = ref(true)
const modalOpen = ref(false)

const provinces = [
  'กรุงเทพมหานคร', 'พระนครศรีอยุธยา', 'นนทบุรี', 'ปทุมธานี', 'สมุทรปราการ',
  'ชลบุรี', 'เชียงใหม่', 'ภูเก็ต', 'ประจวบคีรีขันธ์', 'กาญจนบุรี', 'ระยอง'
]
const isEditing = ref(false)
const submitLoading = ref(false)
const uploadLoading = ref(false)

const propertyForm = ref({
  id: null,
  title: '',
  price: '',
  location: '',
  beds: '',
  baths: '',
  area: '',
  image_url: '', // Main Image
  images: [],     // Gallery Images
  tag: 'แนะนำ',
  type: 'บ้านเดี่ยว',
  description: '',
  map_link: ''
})

const fetchProperties = async () => {
  loading.value = true
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (!error) properties.value = data
  loading.value = false
}

const handleLogout = async () => {
  await supabase.auth.signOut()
  router.push('/admin/login')
}

const openAddModal = () => {
  isEditing.value = false
  propertyForm.value = {
    id: null,
    title: '',
    price: '',
    location: '',
    beds: '',
    baths: '',
    area: '',
    image_url: '',
    images: [],
    tag: 'แนะนำ',
    type: 'บ้านเดี่ยว',
    description: '',
    map_link: ''
  }
  modalOpen.value = true
}

const openEditModal = (property) => {
  isEditing.value = true
  propertyForm.value = { 
    ...property,
    images: property.images || [] // Ensure it's an array
  }
  modalOpen.value = true
}

const uploadFile = async (file) => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`
  const filePath = `property-images/${fileName}`

  const { error: uploadError } = await supabase.storage
    .from('property-images')
    .upload(filePath, file)

  if (uploadError) throw uploadError

  const { data: { publicUrl } } = supabase.storage
    .from('property-images')
    .getPublicUrl(filePath)

  return publicUrl
}

const handleMainImageUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return
  
  uploadLoading.value = true
  try {
    propertyForm.value.image_url = await uploadFile(file)
  } catch (error) {
    alert('อัปโหลดรูปล้มเหลว: ' + error.message)
  }
  uploadLoading.value = false
}

const handleGalleryUpload = async (event) => {
  const files = Array.from(event.target.files)
  if (files.length === 0) return

  uploadLoading.value = true
  try {
    const uploadPromises = files.map(file => uploadFile(file))
    const urls = await Promise.all(uploadPromises)
    propertyForm.value.images = [...propertyForm.value.images, ...urls]
  } catch (error) {
    alert('อัปโหลดแกลเลอรีล้มเหลว: ' + error.message)
  }
  uploadLoading.value = false
}

const removeGalleryImage = (index) => {
  propertyForm.value.images.splice(index, 1)
}

const handleSubmit = async () => {
  submitLoading.value = true
  const { id, ...data } = propertyForm.value
  
  const payload = {
    ...data,
    beds: data.beds || null,
    baths: data.baths || null
  }

  let error
  if (isEditing.value) {
    ({ error } = await supabase
      .from('properties')
      .update(payload)
      .eq('id', id))
  } else {
    ({ error } = await supabase
      .from('properties')
      .insert([payload]))
  }

  if (error) {
    alert('เกิดข้อผิดพลาด: ' + error.message)
  } else {
    modalOpen.value = false
    fetchProperties()
  }
  submitLoading.value = false
}

const handleDelete = async (id) => {
  if (!confirm('ยืนยันการลบรายการนี้?')) return
  
  const { error } = await supabase
    .from('properties')
    .delete()
    .eq('id', id)

  if (error) {
    alert('ลบไม่สำเร็จ: ' + error.message)
  } else {
    fetchProperties()
  }
}

const handlePriceInput = (e) => {
  let val = e.target.value
  // Keep only digits
  let digits = val.replace(/\D/g, '')
  if (!digits) {
    propertyForm.value.price = ''
    return
  }
  // Format with commas and prepend ฿
  propertyForm.value.price = '฿' + Number(digits).toLocaleString()
}

onMounted(() => {
  fetchProperties()
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <!-- Navbar -->
    <nav class="bg-natwayu-dark text-white px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-[60]">
      <div class="flex items-center space-x-3">
        <div class="w-8 h-8 border border-natwayu-gold flex items-center justify-center">
          <span class="text-natwayu-gold font-serif font-bold">N</span>
        </div>
        <span class="font-sans font-bold uppercase tracking-widest hidden sm:inline">Admin Dashboard</span>
      </div>
      <div class="flex items-center space-x-4">
        <button @click="openAddModal" class="bg-natwayu-gold hover:bg-natwayu-goldlight text-natwayu-dark px-4 py-2 rounded-md font-bold text-sm flex items-center space-x-2 transition-colors">
          <Plus class="w-4 h-4" />
          <span class="hidden sm:inline">เพิ่มทรัพย์สิน</span>
        </button>
        <button @click="handleLogout" class="text-gray-300 hover:text-white transition-colors">
          <LogOut class="w-5 h-5" />
        </button>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-1 p-6 max-w-7xl mx-auto w-full">
      <div v-if="loading" class="flex flex-col items-center justify-center h-64 text-gray-400">
        <Loader2 class="w-10 h-10 animate-spin mb-2" />
        <p>กำลังโหลดข้อมูล...</p>
      </div>

      <div v-else-if="properties.length === 0" class="bg-white rounded-lg p-12 text-center border-2 border-dashed border-gray-200">
        <Home class="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 class="text-lg font-bold text-gray-900 mb-1">ยังไม่มีรายการทรัพย์สิน</h3>
        <p class="text-gray-500 mb-6 font-body">เริ่มเพิ่มรายการแรกของคุณเพื่อแสดงบนหน้าเว็บไซต์</p>
        <button @click="openAddModal" class="inline-flex items-center px-6 py-3 bg-natwayu-green text-white rounded-md font-bold hover:bg-natwayu-dark transition-colors">
          เพิ่มรายการใหม่
        </button>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="prop in properties" :key="prop.id" class="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col group">
          <div class="relative h-48 overflow-hidden">
            <img :src="prop.image_url || 'https://via.placeholder.com/800x600?text=No+Image'" class="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500">
            <div class="absolute top-3 left-3 bg-natwayu-gold text-natwayu-dark text-[10px] font-bold px-2 py-1 rounded uppercase">
              {{ prop.tag }}
            </div>
          </div>
          <div class="p-5 flex-1 flex flex-col">
            <div class="flex justify-between items-start mb-2">
              <h3 class="font-sans font-bold text-natwayu-green text-lg line-clamp-1">{{ prop.title }}</h3>
            </div>
            <p class="text-natwayu-gold font-bold text-lg mb-4 font-sans">{{ prop.price }}</p>
            
            <div class="flex items-center text-gray-500 text-xs mb-4">
              <MapPin class="w-3 h-3 mr-1 text-gray-400" />
              <span class="line-clamp-1">{{ prop.location }}</span>
            </div>

            <div class="flex justify-between items-center pt-4 border-t border-gray-100 mt-auto">
              <div class="flex space-x-2">
                <button @click="openEditModal(prop)" class="p-2 text-gray-400 hover:text-natwayu-green hover:bg-green-50 rounded-full transition-all">
                  <Edit2 class="w-4 h-4" />
                </button>
                <button @click="handleDelete(prop.id)" class="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
                  <Trash2 class="w-4 h-4" />
                </button>
              </div>
              <div class="flex flex-col items-end">
                <span class="text-gray-400 text-[10px] font-mono">{{ prop.type }}</span>
                <span class="text-[9px] text-gray-300">{{ prop.images?.length || 0 }} รูป</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Modal Form -->
    <div v-if="modalOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div class="absolute inset-0 bg-natwayu-dark/60 backdrop-blur-sm" @click="modalOpen = false"></div>
      <div class="relative bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden max-h-[90vh] flex flex-col">
        <div class="bg-natwayu-dark p-6 text-white flex justify-between items-center">
          <h2 class="text-xl font-bold font-sans">{{ isEditing ? 'แก้ไขข้อมูลทรัพย์สิน' : 'เพิ่มทรัพย์สินใหม่' }}</h2>
          <button @click="modalOpen = false" class="text-gray-400 hover:text-white">✕</button>
        </div>
        
        <form @submit.prevent="handleSubmit" class="p-8 overflow-y-auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="md:col-span-2">
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2">ชื่อรายการ / หัวข้อ</label>
              <input v-model="propertyForm.title" required class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold font-sans" placeholder="เช่น วิลล่าหรู สุขุมวิท">
            </div>
            
            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2">ราคา</label>
              <input 
                :value="propertyForm.price" 
                @input="handlePriceInput"
                required 
                class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold font-sans" 
                placeholder="เช่น ฿45,000,000"
              >
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2">จังหวัด / ทำเลที่ตั้ง</label>
              <select v-model="propertyForm.location" required class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold font-sans bg-transparent">
                <option value="" disabled>เลือกจังหวัด</option>
                <option v-for="province in provinces" :key="province" :value="province">{{ province }}</option>
              </select>
            </div>

            <div class="md:col-span-2">
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center justify-between">
                <span>รูปภาพหลัก (Main Image)</span>
                <Loader2 v-if="uploadLoading" class="w-3 h-3 animate-spin text-natwayu-gold" />
              </label>
              <div class="flex items-center space-x-4">
                <div class="flex-1">
                  <input @change="handleMainImageUpload" type="file" accept="image/*" class="hidden" id="mainFile">
                  <label for="mainFile" class="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-3 cursor-pointer hover:border-natwayu-gold transition-colors">
                    <ImageIcon class="w-4 h-4 mr-2 text-gray-400" />
                    <span class="text-xs font-sans text-gray-500">เลือกรูปหลัก</span>
                  </label>
                </div>
                <div v-if="propertyForm.image_url" class="w-16 h-16 rounded overflow-hidden border">
                  <img :src="propertyForm.image_url" class="w-full h-full object-cover">
                </div>
              </div>
            </div>

            <div class="md:col-span-2">
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2">แกลเลอรีรูปภาพ (Gallery Images)</label>
              <div class="grid grid-cols-4 sm:grid-cols-6 gap-3 mb-4">
                <div v-for="(img, idx) in propertyForm.images" :key="idx" class="relative group aspect-square rounded border overflow-hidden">
                  <img :src="img" class="w-full h-full object-cover">
                  <button @click="removeGalleryImage(idx)" type="button" class="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <X class="w-3 h-3" />
                  </button>
                </div>
                <label class="flex items-center justify-center aspect-square border-2 border-dashed border-gray-300 rounded cursor-pointer hover:border-natwayu-gold transition-colors">
                  <input @change="handleGalleryUpload" type="file" accept="image/*" multiple class="hidden">
                  <Plus class="w-5 h-5 text-gray-400" />
                </label>
              </div>
            </div>

            <div class="md:col-span-2">
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center">
                <FileText class="w-3 h-3 mr-1" />รายละเอียดทรัพย์สิน
              </label>
              <textarea v-model="propertyForm.description" rows="4" class="w-full border border-gray-200 rounded-md p-3 focus:outline-none focus:border-natwayu-gold font-sans text-sm" placeholder="ใส่ข้อมูลรายละเอียด คอนเซปต์ หรือจุดเด่นของทรัพย์สิน..."></textarea>
            </div>

            <div class="md:col-span-2">
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center">
                <MapPin class="w-3 h-3 mr-1" />ลิงก์ Google Maps
              </label>
              <input v-model="propertyForm.map_link" class="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-natwayu-gold font-sans" placeholder="วางลิงก์จาก Google Maps ที่นี่">
            </div>

            <div class="grid grid-cols-3 gap-4 md:col-span-2">
              <div>
                <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1 flex items-center">
                  <Bed class="w-3 h-3 mr-1" />ห้องนอน
                </label>
                <input v-model.number="propertyForm.beds" type="number" class="w-full border-b border-gray-200 py-1 focus:outline-none font-sans">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1 flex items-center">
                  <Bath class="w-3 h-3 mr-1" />ห้องน้ำ
                </label>
                <input v-model.number="propertyForm.baths" type="number" class="w-full border-b border-gray-200 py-1 focus:outline-none font-sans">
              </div>
              <div>
                <label class="block text-[10px] font-bold text-gray-400 uppercase mb-1 flex items-center">
                  <Maximize class="w-3 h-3 mr-1" />พื้นที่
                </label>
                <input v-model="propertyForm.area" placeholder="เช่น 400 ตร.ม." class="w-full border-b border-gray-200 py-1 focus:outline-none font-sans">
              </div>
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center">
                <Tag class="w-3 h-3 mr-1 text-gray-400" />สถานะ/ป้ายกำกับ
              </label>
              <select v-model="propertyForm.tag" class="w-full border-b border-gray-200 py-2 focus:outline-none font-sans">
                <option>แนะนำ</option>
                <option>มาใหม่</option>
                <option>ที่ดิน</option>
                <option>ลดราคา</option>
                <option>ขายแล้ว</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-500 uppercase mb-2 flex items-center">
                <Home class="w-3 h-3 mr-1 text-gray-400" />ประเภท
              </label>
              <select v-model="propertyForm.type" class="w-full border-b border-gray-200 py-2 focus:outline-none font-sans">
                <option>บ้านเดี่ยว</option>
                <option>คอนโดมิเนียม</option>
                <option>ที่ดิน</option>
                <option>อาคารพาณิชย์</option>
              </select>
            </div>
          </div>
          
          <div class="mt-10 flex space-x-4">
            <button type="button" @click="modalOpen = false" class="flex-1 py-3 border border-gray-300 rounded-md font-bold uppercase text-xs tracking-widest hover:bg-gray-50 transition-colors">ยกเลิก</button>
            <button type="submit" :disabled="submitLoading" class="flex-[2] py-3 bg-natwayu-green text-white rounded-md font-bold uppercase text-xs tracking-widest hover:bg-natwayu-dark transition-colors flex items-center justify-center space-x-2">
              <Loader2 v-if="submitLoading" class="w-4 h-4 animate-spin" />
              <span>{{ isEditing ? 'บันทึกการแก้ไข' : 'เพิ่มรายการ' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Custom scrollbar for webkit */
form::-webkit-scrollbar {
  width: 6px;
}
form::-webkit-scrollbar-track {
  background: #f1f1f1;
}
form::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
form::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
