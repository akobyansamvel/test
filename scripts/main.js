const coursesData = [
  {
    id: 1,
    title: 'The Ultimate Google Ads Training Course',
    price: 100,
    instructor: 'Jerome Bell',
    category: 'marketing',
    image: 'img/image-1.png'
  },
  {
    id: 2,
    title: 'Product Management Fundamentals',
    price: 480,
    instructor: 'Marvin McKinney',
    category: 'management',
    image: 'img/image-2.png'
  },
  {
    id: 3,
    title: 'HR Management and Analytics',
    price: 200,
    instructor: 'Leslie Alexander Li',
    category: 'hr',
    image: 'img/image-3.png'
  },
  {
    id: 4,
    title: 'Brand Management & PR Communications',
    price: 530,
    instructor: 'Kristin Watson',
    category: 'marketing',
    image: 'img/image-4.png'
  },
  {
    id: 5,
    title: 'Graphic Design Basic',
    price: 500,
    instructor: 'Guy Hawkins',
    category: 'design',
    image: 'img/image-5.png'
  },
  {
    id: 6,
    title: 'Business Development Management',
    price: 400,
    instructor: 'Dianne Russell',
    category: 'management',
    image: 'img/image-6.png'
  },
  {
    id: 7,
    title: 'Highload Software Architecture',
    price: 600,
    instructor: 'Brooklyn Simmons',
    category: 'development',
    image: 'img/image-7.png'
  },
  {
    id: 8,
    title: 'Human Resources - Selection and Recruitment',
    price: 150,
    instructor: 'Kathryn Murphy',
    category: 'hr',
    image: 'img/image-8.png'
  },
  {
    id: 9,
    title: 'User Experience. Human-centered Design',
    price: 240,
    instructor: 'Cody Fisher',
    category: 'design',
    image: 'img/image-1.png'
  },
  {
    id: 10,
    title: 'Digital Marketing Mastery',
    price: 420,
    instructor: 'Michael Chen',
    category: 'marketing',
    image: 'img/image-2.png'
  },
  {
    id: 11,
    title: 'Content Marketing Essentials',
    price: 290,
    instructor: 'Anna Martinez',
    category: 'marketing',
    image: 'img/image-3.png'
  },
  {
    id: 12,
    title: 'Talent Acquisition Excellence',
    price: 280,
    instructor: 'David Kim',
    category: 'hr',
    image: 'img/image-4.png'
  },
  {
    id: 13,
    title: 'Recruitment Strategies & Best Practices',
    price: 320,
    instructor: 'Jennifer Lee',
    category: 'hr',
    image: 'img/image-5.png'
  },
  {
    id: 14,
    title: 'Employee Onboarding & Retention',
    price: 270,
    instructor: 'Thomas Brown',
    category: 'hr',
    image: 'img/image-6.png'
  },
  {
    id: 15,
    title: 'Full Stack Development',
    price: 650,
    instructor: 'James Wilson',
    category: 'development',
    image: 'img/image-7.png'
  },
  {
    id: 16,
    title: 'Frontend Development Mastery',
    price: 580,
    instructor: 'Alexandra Smith',
    category: 'development',
    image: 'img/image-8.png'
  },
  {
    id: 17,
    title: 'Strategic Leadership',
    price: 550,
    instructor: 'Emily Rodriguez',
    category: 'management',
    image: 'img/image-1.png'
  }
];

const state = {
  currentCategory: 'all',
  searchQuery: '',
  displayedCount: 9,
  filteredCourses: []
};

const coursesContainer = document.getElementById('coursesContainer');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filters__button');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const loadMoreContainer = loadMoreBtn.closest('.load-more');

const categoryMap = {
  'all': 'all',
  'marketing': 'marketing',
  'management': 'management',
  'hr': 'hr',
  'design': 'design',
  'development': 'development'
};

const getCategoryClassName = (category) => {
  return `course-card__category_${category}`;
};

const getCategoryDisplayName = (category) => {
  const categoryNames = {
    'marketing': 'Marketing',
    'management': 'Management',
    'hr': 'HR & Recruiting',
    'design': 'Design',
    'development': 'Development'
  };
  return categoryNames[category] || category;
};

const createCourseCard = (course) => {
  return `
    <div class="course-card" data-id="${course.id}">
      <div class="course-card__image-wrapper">
        <img src="${course.image}" alt="${course.title}" class="course-card__image">
      </div>
      <div class="course-card__content">
        <span class="course-card__category ${getCategoryClassName(course.category)}">
          ${getCategoryDisplayName(course.category)}
        </span>
        <h3 class="course-card__title">${course.title}</h3>
        <div class="course-card__footer">
          <div class="course-card__price">$${course.price}</div>
          <div class="course-card__divider"></div>
          <div class="course-card__instructor">${course.instructor}</div>
        </div>
      </div>
    </div>
  `;
};

const filterCourses = () => {
  let filtered = [...coursesData];

  if (state.currentCategory !== 'all') {
    filtered = filtered.filter(course => course.category === state.currentCategory);
  }

  if (state.searchQuery.trim()) {
    const query = state.searchQuery.toLowerCase().trim();
    filtered = filtered.filter(course => 
      course.title.toLowerCase().includes(query)
    );
  }

  state.filteredCourses = filtered;
  return filtered;
};

const renderCourses = () => {
  const filtered = filterCourses();
  const coursesToShow = filtered.slice(0, state.displayedCount);
  
  coursesContainer.innerHTML = coursesToShow
    .map(course => createCourseCard(course))
    .join('');

  if (filtered.length > state.displayedCount) {
    loadMoreContainer.classList.remove('load-more_hidden');
  } else {
    loadMoreContainer.classList.add('load-more_hidden');
  }

  updateFilterCounts();
};

const updateFilterCounts = () => {
  const counts = {
    all: coursesData.length,
    marketing: coursesData.filter(c => c.category === 'marketing').length,
    management: coursesData.filter(c => c.category === 'management').length,
    hr: coursesData.filter(c => c.category === 'hr').length,
    design: coursesData.filter(c => c.category === 'design').length,
    development: coursesData.filter(c => c.category === 'development').length
  };

  filterButtons.forEach(button => {
    const category = button.dataset.category;
    const countElement = button.querySelector('.filters__count');
    if (countElement) {
      countElement.textContent = counts[category] || 0;
    }
  });
};

const handleCategoryFilter = (category) => {
  state.currentCategory = category;
  state.displayedCount = 9; 
  
  filterButtons.forEach(btn => {
    if (btn.dataset.category === category) {
      btn.classList.add('filters__button_active');
    } else {
      btn.classList.remove('filters__button_active');
    }
  });
  
  renderCourses();
};

const handleSearch = (query) => {
  state.searchQuery = query;
  state.displayedCount = 9;
  renderCourses();
};

const handleLoadMore = () => {
  state.displayedCount += 9;
  renderCourses();
};

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    handleCategoryFilter(category);
  });
});

searchInput.addEventListener('input', (e) => {
  handleSearch(e.target.value);
});

loadMoreBtn.addEventListener('click', handleLoadMore);

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
  }
});

const init = () => {
  updateFilterCounts();
  renderCourses();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
