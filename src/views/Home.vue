<script setup>
import Navbar from '../components/Navbar.vue'
import Hero from '../components/Hero.vue'
import Categories from '../components/Categories.vue'
import FeaturedListings from '../components/FeaturedListings.vue'
import ListPropertyCTA from '../components/ListPropertyCTA.vue'
import AboutUs from '../components/AboutUs.vue'
import Testimonials from '../components/Testimonials.vue'
import Contact from '../components/Contact.vue'
import Footer from '../components/Footer.vue'
</script>

<template>
  <div class="min-h-screen">
    <Navbar />
    <main>
      <Hero />
      <Categories />
      <FeaturedListings />
      <ListPropertyCTA />
      <AboutUs />
      <Testimonials />
      <Contact />
    </main>
    <Footer />
  </div>
</template>
