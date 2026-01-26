<template>
  <footer class="bg-natwayu-dark pt-20 pb-10 border-t border-natwayu-green">
    <div class="max-w-7xl mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <!-- Brand -->
        <div>
          <div class="flex items-center mb-6">
            <div class="w-8 h-8 border border-natwayu-gold flex items-center justify-center mr-2">
              <span class="text-natwayu-gold font-serif font-bold">N</span>
            </div>
            <h3 class="text-white font-sans font-bold text-lg tracking-widest uppercase">Natwayu</h3>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed mb-6 font-body">
            มาตรฐานใหม่แห่งวงการอสังหาริมทรัพย์ ผสานความดั้งเดิมและนวัตกรรมเพื่อผลลัพธ์ที่เหนือกว่า
          </p>
          <div class="flex space-x-4">
            <a href="https://www.facebook.com/profile.php?id=61571829055497" class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-natwayu-gold hover:bg-natwayu-gold hover:text-natwayu-dark transition-colors"><i class="fab fa-facebook-f"></i></a>
            <a href="#" class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-natwayu-gold hover:bg-natwayu-gold hover:text-natwayu-dark transition-colors"><i class="fab fa-instagram"></i></a>
            <a href="#" class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-natwayu-gold hover:bg-natwayu-gold hover:text-natwayu-dark transition-colors"><i class="fab fa-line"></i></a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-white font-bold uppercase tracking-widest text-sm mb-6 font-sans">สำรวจ</h4>
          <ul class="space-y-3 text-sm text-gray-400 font-body">
            <li><a href="#" class="hover:text-natwayu-gold transition-colors">รายการแนะนำ</a></li>
            <li><a href="#" class="hover:text-natwayu-gold transition-colors">โครงการใหม่</a></li>
            <li><a href="#" class="hover:text-natwayu-gold transition-colors">ทรัพย์สินที่ขายแล้ว</a></li>
            <li><a href="#" class="hover:text-natwayu-gold transition-colors">บทวิเคราะห์ตลาด</a></li>
          </ul>
        </div>

        <!-- Company -->
        <div>
          <h4 class="text-white font-bold uppercase tracking-widest text-sm mb-6 font-sans">บริษัท</h4>
          <ul class="space-y-3 text-sm text-gray-400 font-body">
            <li><a href="#" class="hover:text-natwayu-gold transition-colors">เกี่ยวกับเรา</a></li>
            <li><a href="#" class="hover:text-natwayu-gold transition-colors">ร่วมงานกับเรา</a></li>
            <li><a href="#" class="hover:text-natwayu-gold transition-colors">นโยบายความเป็นส่วนตัว</a></li>
            <li><a href="#" class="hover:text-natwayu-gold transition-colors">เงื่อนไขการใช้งาน</a></li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h4 class="text-white font-bold uppercase tracking-widest text-sm mb-6 font-sans">จดหมายข่าว</h4>
          <p class="text-gray-400 text-sm mb-4 font-body">ติดตามข่าวสารและทรัพย์สินใหม่ๆ ก่อนใคร</p>
          <div class="flex">
            <input type="email" placeholder="อีเมลของคุณ" class="bg-white/5 border border-white/10 text-white px-4 py-2 w-full focus:outline-none focus:border-natwayu-gold text-sm font-sans">
            <button class="bg-natwayu-gold text-natwayu-dark px-4 py-2 uppercase font-bold text-xs hover:bg-white transition-colors font-sans">สมัคร</button>
          </div>
        </div>
      </div>

      <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p class="text-gray-500 text-xs mb-4 md:mb-0 font-sans">&copy; 2024 Natwayu Property. สงวนลิขสิทธิ์</p>
        <div class="flex space-x-6 text-gray-500 text-xs font-sans">
          <a href="#" class="hover:text-white transition-colors">เงื่อนไขการใช้งาน</a>
          <a href="#" class="hover:text-white transition-colors">ความเป็นส่วนตัว</a>
        </div>
      </div>
    </div>
  </footer>
</template>
