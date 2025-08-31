// Modal Signup
const openBtn = document.getElementById('openSignupBtn');
const modal = document.getElementById('signupModal');
const closeBtn = document.getElementById('closeSignup');
openBtn.addEventListener('click',()=> modal.style.display='flex');
closeBtn.addEventListener('click',()=> modal.style.display='none');

const SUPABASE_URL = "https://purjppzbaosbisgkvuzh.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Cover Preview
const coverInput = document.getElementById('cover');
const coverPreview = document.querySelector('.cover-preview');
const coverPreviewImg = document.getElementById('coverPreviewImg');
coverInput.addEventListener('change',()=>{
    const file = coverInput.files[0];
    if(file){
        coverPreview.style.display='block';
        coverPreviewImg.src = URL.createObjectURL(file);
    }
});

// Search / Explorer
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const allSongs = []; // این آرایه حاوی موزیک‌های موجود است

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = allSongs.filter(song =>
    song.name.toLowerCase().includes(query) ||
    song.artist.toLowerCase().includes(query)
  );
  displaySongs(filtered);
});

function displaySongs