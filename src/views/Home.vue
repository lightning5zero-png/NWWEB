<script setup>
import { reactive } from 'vue'
import Navbar from '../components/Navbar.vue'
import Hero from '../components/Hero.vue'
import Categories from '../components/Categories.vue'
import FeaturedListings from '../components/FeaturedListings.vue'
import ListPropertyCTA from '../components/ListPropertyCTA.vue'
import AboutUs from '../components/AboutUs.vue'
import Testimonials from '../components/Testimonials.vue'
import Contact from '../components/Contact.vue'
import Footer from '../components/Footer.vue'

const searchFilters = reactive({
  location: '',
  type: 'ทั้งหมด',
  budget: 'ทุกระดับราคา'
})

const handleSearch = (filters) => {
  Object.assign(searchFilters, filters)
  // Scroll to featured section
  const featuredSection = document.getElementById('featured')
  if (featuredSection) {
    featuredSection.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <div class="min-h-screen">
    <Navbar />
    <main>
      <Hero @search="handleSearch" />
      <Categories @selectType="(type) => handleSearch({ ...searchFilters, type })" />
      <FeaturedListings :filters="searchFilters" />
      <ListPropertyCTA />
      <AboutUs />
      <Testimonials />
      <Contact />
    </main>
    <Footer />
  </div>
</template>
