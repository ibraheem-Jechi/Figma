 const button = document.getElementById("joinButton");

    button.addEventListener("click", function() {
      alert("Welcome to the world of web!");
    })


    const icon1 = document.getElementById("vec1");
    const message = document.getElementById("message");

    icon1.addEventListener("click", function() {
      message.textContent = "You clicked me! I'm displaying your message written in JS!";
    })
   
function display(){
    const sec1 = document.getElementById("sec1");
     if (sec1.style.display === "none") {
        sec1.style.display = "flex";
      } else {
        sec1.style.display = "none";
      }
    }

    const img = document.getElementById('img-jui');

    img.addEventListener('mouseover', function () {
      img.src = 'Illustration.png'; 
    });
    img.addEventListener('mouseout', function () {
      img.src = 'Illustration 2.png'; 
    });

    const list = document.getElementById("itemList");
  const button1 = document.getElementById("showMoreBtn");
  const message1 = document.getElementById("noMoreMsg");

  let count = 0;
  const maxItems = 16;
  const itemsPerClick = 4;

  function addItems() {
    for (let i = 0; i < itemsPerClick; i++) {
      if (count >= maxItems) {
        button1.style.display = "none";
        message1.style.display = "block";
        return;
      }
      count++;
      const li = document.createElement("li");
      li.textContent = "Item " + count + "  ";
      list.appendChild(li);
    }
  }

  // Add first 4 items on page load
  addItems();

  // Add click listener using addEventListener
  button1.addEventListener("click", addItems);

//7
  const colors = ['#a1f0adff', '#94ffe8ff', '#f58e7bff', '#f4f774ff']; // Add your 4 color codes here
  let currentColorIndex = 0;

  const pinkSection = document.getElementById('pinkSection');
  const ctaJoinBtn = document.getElementById('ctaJoinBtn');

  ctaJoinBtn.addEventListener('click', () => {
    currentColorIndex = (currentColorIndex + 1) % colors.length;
    pinkSection.style.backgroundColor = colors[currentColorIndex];
  });

  //8
  const nav = document.querySelector('.nav');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
      nav.style.position = 'fixed';
      nav.style.top = '0';
      nav.style.width = '100%';
      nav.style.background = '#F4F4F4';
      nav.style.zIndex = '1000';
    } else {
      nav.style.position = 'static';
      nav.style.background = 'transparent';
    }
  });

  //9
 
(function() {
  const toggleBtn = document.getElementById('themeToggle');
  const KEY = 'theme';
  const icon = toggleBtn.querySelector('i');

  function applyTheme(theme, save = true) {
    if (theme === 'dark') {
      document.body.classList.add('darkmode');
      icon.className = 'fa-solid fa-moon';
    } else {
      document.body.classList.remove('darkmode');
      icon.className = 'fa-solid fa-sun';
    }
    if (save) localStorage.setItem(KEY, theme);
  }

  function getInitialTheme() {
    const saved = localStorage.getItem(KEY);
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  toggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.contains('darkmode');
    applyTheme(isDark ? 'light' : 'dark');
  });

  applyTheme(getInitialTheme(), false);
})();




  //10

  const offerEndTime = new Date().getTime() + 60 * 60 * 1000; // 1 hour from now

  const countdownEl = document.getElementById('countdown');

  const timer = setInterval(() => {
    const now = new Date().getTime();
    const timeLeft = offerEndTime - now;

    if (timeLeft <= 0) {
      clearInterval(timer);
      countdownEl.textContent = "Offer expired!";
      countdownEl.style.color = "#888";
    } else {
      const hours = Math.floor(timeLeft / (1000 * 60 * 60));
      const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

      countdownEl.textContent = 
        `${hours.toString().padStart(2, '0')}:` +
        `${minutes.toString().padStart(2, '0')}:` +
        `${seconds.toString().padStart(2, '0')}`;
    }
  }, 1000);

//11

  const techTopics = [
  {
    title: "Artificial Intelligence",
    description: "AI is transforming industries with smart algorithms that learn and adapt.",
    image: "https://itbrief.com.au/uploads/story/2023/11/27/img-d320oqYWscvU8q8HLX0brOyX.webp"
  },
  {
    title: "Blockchain Technology",
    description: "Decentralized ledgers powering cryptocurrencies and secure digital transactions.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG5r3y_SgCN2tjm4d20X0RNvKUjL2LhkVK-g&s"
  },
  {
    title: "Quantum Computing",
    description: "Next-gen computing power using principles of quantum mechanics.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6jHYgDOuy1SAuvHiIywpm1BQbrvlIoBunBw&s"
  },
  {
    title: "Internet of Things (IoT)",
    description: "Connected devices exchanging data to automate and optimize tasks.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdj3FPqF8XUwIu3RWo_XDRMzYEGno9vybK7Q&s"
  },
  {
    title: "Cybersecurity",
    description: "Protecting systems and data from digital threats and attacks.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSlO8a7Lj9thnn6Vq0tJWSsfco5P6GXQP6rg&s"
  },
  {
    title: "Cloud Computing",
    description: "On-demand computing services over the internet with scalable resources.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEHFiIsoH2SCN7M_mmUTJTbHvnmj93njtVZg&s"
  },
  {
    title: "Augmented Reality (AR)",
    description: "Blending virtual elements with the real world for enhanced experiences.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXDIDaYdsFYyD3jjJMC9qJYqcWePmaAj1trw&s"
  },
  {
    title: "Machine Learning",
    description: "A subset of AI enabling systems to learn from data without being explicitly programmed.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNfpmedpItT1_g5aIKDyhfY_rGl_T-TDrmbA&s"
  },
  {
    title: "5G Networks",
    description: "The latest generation of mobile networks offering ultra-fast data speeds and low latency.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSztRun9HkRYoCUlD9vl9rh0hxlvNb_wmv1NQ&s"
  }
];

const postsContainer = document.getElementById('postsContainer');
const searchInput = document.getElementById('searchInput');

function renderPosts(posts) {
  postsContainer.innerHTML = ''; // Clear previous

  posts.forEach(post => {
    const postDiv = document.createElement('div');
    postDiv.className = 'post';

    postDiv.innerHTML = `
      <img src="${post.image}" alt="${post.title}">
      <div class="post-content">
        <h3>${post.title}</h3>
        <p>${post.description}</p>
      </div>
    `;

    postsContainer.appendChild(postDiv);
  });
}

function filterPosts() {
  const searchTerm = searchInput.value.toLowerCase();
  const filtered = techTopics.filter(post =>
    post.title.toLowerCase().includes(searchTerm) ||
    post.description.toLowerCase().includes(searchTerm)
  );
  renderPosts(filtered);
}

searchInput.addEventListener('keyup', filterPosts);

renderPosts(techTopics); // Load all on page load

//12
// Fetch and display the first 9 posts from the API
const imageLinks = [
  'https://itbrief.com.au/uploads/story/2023/11/27/img-d320oqYWscvU8q8HLX0brOyX.webp',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG5r3y_SgCN2tjm4d20X0RNvKUjL2LhkVK-g&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6jHYgDOuy1SAuvHiIywpm1BQbrvlIoBunBw&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdj3FPqF8XUwIu3RWo_XDRMzYEGno9vybK7Q&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSlO8a7Lj9thnn6Vq0tJWSsfco5P6GXQP6rg&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEHFiIsoH2SCN7M_mmUTJTbHvnmj93njtVZg&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXDIDaYdsFYyD3jjJMC9qJYqcWePmaAj1trw&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNfpmedpItT1_g5aIKDyhfY_rGl_T-TDrmbA&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSztRun9HkRYoCUlD9vl9rh0hxlvNb_wmv1NQ&s'
];

fetch('https://jsonplaceholder.typicode.com/posts')
  .then(response => response.json())
  .then(posts => {
    const apiPostsContainer = document.getElementById('apiPostsContainer');

    posts.slice(0, 9).forEach((post, index) => {
      const postDiv = document.createElement('div');
      postDiv.classList.add('api-post');

      const imageUrl = imageLinks[index] || 'fallback-image.jpg'; // fallback if missing

      postDiv.innerHTML = `
        <img src="${imageUrl}" alt="Post image" style="width:100%; height:auto; border-radius:8px; margin-bottom:10px;">
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      `;

      apiPostsContainer.appendChild(postDiv);
    });
  })
  .catch(error => console.error('Error fetching posts:', error));

