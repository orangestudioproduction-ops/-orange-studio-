<!-- IMPORTANT: Save this file as index.html (NOT .tsx or .jsx) -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Orange Studio</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-black text-white">

  <!-- Header -->
  <header class="flex items-center justify-between px-6 py-4 border-b border-orange-600">
    <div class="flex items-center gap-3">
      <img src="logo.png" class="h-10" alt="Orange Studio Logo" />
      <h1 class="text-xl font-bold text-orange-500">Orange Studio</h1>
    </div>
    <a href="https://wa.me/919876543210" class="bg-orange-500 px-4 py-2 rounded-xl text-black font-semibold">
      WhatsApp
    </a>
  </header>

  <!-- Hero -->
  <section class="text-center py-20 px-4">
    <h2 class="text-5xl font-bold text-orange-500 mb-4">
      Capture Your Best Moments
    </h2>
    <p class="max-w-xl mx-auto text-lg text-gray-300">
      Professional photography & videography for cricket leagues, events, and brands.
    </p>
    <a href="https://wa.me/919876543210" class="inline-block mt-6 bg-orange-500 text-black px-6 py-3 rounded-2xl">
      Book via WhatsApp
    </a>
  </section>

  <!-- Services -->
  <section class="py-16 px-6">
    <h3 class="text-3xl text-center mb-10 text-orange-500">Our Services</h3>
    <div class="grid md:grid-cols-3 gap-6">
      <div class="p-6 bg-gray-900 rounded-2xl">Cricket Photography</div>
      <div class="p-6 bg-gray-900 rounded-2xl">Event Videography</div>
      <div class="p-6 bg-gray-900 rounded-2xl">Poster & Design</div>
    </div>
  </section>

  <!-- Gallery -->
  <section class="py-16 bg-gray-950 px-6">
    <h3 class="text-3xl text-center mb-10 text-orange-500">Gallery</h3>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="h-40 bg-gray-800 rounded-xl"></div>
      <div class="h-40 bg-gray-800 rounded-xl"></div>
      <div class="h-40 bg-gray-800 rounded-xl"></div>
      <div class="h-40 bg-gray-800 rounded-xl"></div>
    </div>
  </section>

  <!-- Contact -->
  <section class="py-16 text-center">
    <h3 class="text-3xl mb-6 text-orange-500">Contact</h3>
    <p>📍 Bangalore</p>
    <p>📞 +91 98765 43210</p>
  </section>

  <!-- Footer -->
  <footer class="text-center py-6 border-t border-orange-600 text-gray-400">
    © 2026 Orange Studio
  </footer>

</body>
</html>
