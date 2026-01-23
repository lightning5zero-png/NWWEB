<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../lib/supabaseClient'
import { Lock, Mail, Loader2 } from 'lucide-vue-next'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

const handleLogin = async () => {
  loading.value = true
  error.value = ''
  
  const { error: authError } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value
  })

  if (authError) {
    error.value = 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'
    loading.value = false
  } else {
    router.push('/admin')
  }
}
</script>

<template>
  <div class="min-h-screen bg-natwayu-cream flex items-center justify-center px-4">
    <div class="max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden border border-gray-100">
      <div class="bg-natwayu-dark p-8 text-center">
        <div class="inline-flex items-center justify-center w-12 h-12 border-2 border-natwayu-gold mb-4 rounded-sm">
          <span class="text-natwayu-gold font-serif text-xl font-bold">N</span>
        </div>
        <h1 class="text-white text-xl font-sans font-bold uppercase tracking-widest">Admin Login</h1>
        <p class="text-natwayu-gold text-xs uppercase tracking-widest mt-1">Natwayu Property</p>
      </div>
      
      <div class="p-8">
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div v-if="error" class="bg-red-50 text-red-600 p-3 rounded text-sm text-center font-sans">
            {{ error }}
          </div>
          
          <div>
            <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">Email Address</label>
            <div class="relative">
              <Mail class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                v-model="email"
                type="email" 
                required
                class="w-full border border-gray-300 rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-natwayu-gold/50 focus:border-natwayu-gold transition-all font-sans"
                placeholder="admin@example.com"
              >
            </div>
          </div>
          
          <div>
            <label class="block text-xs font-bold text-gray-500 uppercase mb-2 font-sans">Password</label>
            <div class="relative">
              <Lock class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                v-model="password"
                type="password" 
                required
                class="w-full border border-gray-300 rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-natwayu-gold/50 focus:border-natwayu-gold transition-all font-sans"
                placeholder="••••••••"
              >
            </div>
          </div>
          
          <button 
            type="submit" 
            :disabled="loading"
            class="w-full bg-natwayu-green hover:bg-natwayu-dark text-white font-bold py-3 rounded-md transition-colors flex items-center justify-center space-x-2 font-sans disabled:opacity-50"
          >
            <Loader2 v-if="loading" class="w-4 h-4 animate-spin" />
            <span>{{ loading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ' }}</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
