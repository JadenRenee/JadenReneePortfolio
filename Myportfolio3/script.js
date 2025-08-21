<section class="album">
  <h2>Character Design</h2>
  <div class="art-grid" id="gallery">
    <img src="spiderman_orig.jpg" alt="Character Design 1" />
    <img src="R.jfif" alt="Character Design 2" />
    <img src="superman_orig.jpg" alt="Character Design 3" class="hidden" />
    <!-- Add more images with class="hidden" -->
  </div>
  <button id="loadMoreBtn">Load More</button>
</section>


<script>
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const hiddenImages = document.querySelectorAll("#gallery .hidden");

  loadMoreBtn.addEventListener("click", () => {
    hiddenImages.forEach(img => img.classList.remove("hidden"));
    loadMoreBtn.style.display = "none"; // Hide button after loading
  });
</script>
