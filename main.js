//changing nav bar color/////

window.addEventListener('scroll', () => {
document.querySelector('nav').classList.toggle
('window-scroll',window.scrollY > 0)

})


//show/hide faq answers

const faqs= document.querySelectorAll('.faq');

faqs.forEach(faq => {
    faq.addEventListener('click', () => {
        faq.classList.toggle('open');

        // Change icon between plus and xmark
        const icon = faq.querySelector('.faq_icon i');
        if (icon) {
            if (icon.classList.contains('fa-plus')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-plus';
            }
        }
    });
});


////SHOW/// HIDE NAV MENU
const menu= document.querySelector(".nav_menu");
const menubtn= document.querySelector("#open-menu-btn");
const closebtn= document.querySelector("#close-menu-btn");

menubtn.addEventListener('click',() => {
    menu.style.display ="flex";
    closebtn.style.display="inline-block";
    menubtn.style.display="none";
})


/////close menu bar
const closenav =() =>{
     menu.style.display ="none";
    closebtn.style.display="none";
    menubtn.style.display="inline-block";
}

closebtn.addEventListener('click' , closenav);

    // Reset menu visibility if user resizes back to desktop view
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            menu.style.display = 'flex';
            menubtn.style.display = 'none';
            closebtn.style.display = 'none';
        } else {
            menu.style.display = 'none';
            menubtn.style.display = 'inline-block';
            closebtn.style.display = 'none';
        }
    });
    


    

    // ============================================================
// INTERACTIVE 9-COURSE SYLLABUS DROPDOWN & NEXT/PREV SWITCHER
// ============================================================
const bduCourses = [
    {
        id: "python",
        badge: "BDU • CORE PROGRAMMING",
        title: "Python for Data Science",
        credits: "4 Credit Hours",
        level: "Year 2 • Semester I",
        image: "./image/phyton.jpg",
        description: "Build practical fluency in Python for cleaning, transforming, and analyzing structured and unstructured datasets across real-world applications.",
        topics: [
            "Python Syntax & Data Structures",
            "NumPy Vectorized Computing",
            "Data Wrangling with Pandas",
            "Exploratory Data Analysis (EDA)",
            "Matplotlib & Seaborn Visuals",
            "Working with APIs & JSON"
        ]
    },
    {
        id: "cpp",
        badge: "BDU • ALGORITHMS & SYSTEMS",
        title: "C++ & Data Structures",
        credits: "4 Credit Hours",
        level: "Year 1 • Semester II",
        image: "./image/cpp.jpg",
        description: "Master high-performance computing under the hood by implementing core data structures and algorithmic optimizations essential for large-scale processing.",
        topics: [
            "Pointers & Memory Management",
            "Object-Oriented Programming",
            "Trees, Graphs & Hash Tables",
            "Sorting & Searching Algorithms",
            "Time & Space Complexity (Big-O)",
            "Standard Template Library (STL)"
        ]
    },
    {
        id: "math",
        badge: "BDU • QUANTITATIVE FOUNDATIONS",
        title: "Mathematics for Data Science",
        credits: "4 Credit Hours",
        level: "Year 2 • Semester I",
        image: "./image/maths.jpg",
        description: "Develop the mathematical intuition powering modern machine learning algorithms, optimization, and multidimensional data transformations.",
        topics: [
            "Vectors, Matrices & Eigenvalues",
            "Multivariable Calculus & Gradients",
            "Singular Value Decomposition (SVD)",
            "Vector Spaces & Linear Projections",
            "Partial Derivatives & Chain Rule",
            "Convex Optimization Basics"
        ]
    },
    {
        id: "sql",
        badge: "BDU • DATA MANAGEMENT",
        title: "SQL & Database Systems",
        credits: "3 Credit Hours",
        level: "Year 2 • Semester II",
        image: "./image/sql.jpg",
        description: "Learn how to design relational schemas, write complex analytical SQL queries, and manage both SQL and NoSQL databases at scale.",
        topics: [
            "Relational Schema & Normalization",
            "Joins, Subqueries & CTEs",
            "Window Functions for Analytics",
            "Indexing & Query Optimization",
            "PostgreSQL & MySQL Administration",
            "Intro to NoSQL (MongoDB)"
        ]
    },
    {
        id: "ml",
        badge: "BDU • ARTIFICIAL INTELLIGENCE",
        title: "Machine Learning",
        credits: "4 Credit Hours",
        level: "Year 3 • Semester I",
        image: "./image/ai.jpg",
        description: "Train, evaluate, and deploy supervised and unsupervised learning models using Scikit-Learn to solve predictive problems.",
        topics: [
            "Linear & Logistic Regression",
            "Decision Trees & Random Forests",
            "Support Vector Machines (SVM)",
            "K-Means & Hierarchical Clustering",
            "Cross-Validation & Hyperparameter Tuning",
            "Feature Engineering & Pipelines"
        ]
    },
    {
        id: "stats",
        badge: "BDU • STATISTICAL INFERENCE",
        title: "Probability & Applied Statistics",
        credits: "3 Credit Hours",
        level: "Year 2 • Semester II",
        image: "./image/stat.jpg",
        description: "Use statistical reasoning and R/Python tooling to test hypotheses, quantify uncertainty, and extract reliable conclusions from noisy data.",
        topics: [
            "Probability Distributions & Bayes Theorem",
            "Confidence Intervals & Sampling",
            "A/B Testing & Hypothesis Testing",
            "ANOVA & Chi-Square Tests",
            "Time Series Forecasting Basics",
            "Statistical Modeling in R & Python"
        ]
    },
    {
        id: "dataviz",
        badge: "BDU • ANALYTICS & STORYTELLING",
        title: "Data Visualization & BI",
        credits: "3 Credit Hours",
        level: "Year 3 • Semester I",
        image: "./image/data visuization.jpg",
        description: "Transform complex datasets into clear visual narratives and interactive executive dashboards that support data-driven decision-making.",
        topics: [
            "Visual Perception & Design Principles",
            "Interactive Dashboards with Plotly",
            "Power BI & Tableau Workflows",
            "Geospatial Mapping & Heatmaps",
            "Communicating Insights to Stakeholders",
            "Avoiding Misleading Charts"
        ]
    },
    {
        id: "bigdata",
        badge: "BDU • DISTRIBUTED COMPUTING",
        title: "Big Data Engineering",
        credits: "4 Credit Hours",
        level: "Year 3 • Semester II",
        image: "./image/big data.jpg",
        description: "Architect scalable ETL pipelines and process massive datasets across distributed clusters using Apache Spark and cloud tools.",
        topics: [
            "Distributed File Systems (HDFS)",
            "Apache Spark & PySpark",
            "ETL & Data Warehousing Concepts",
            "Stream Processing Fundamentals",
            "Docker & Cloud Deployment Basics",
            "Data Governance & Quality"
        ]
    },
    {
        id: "deeplearning",
        badge: "BDU • ADVANCED AI",
        title: "Deep Learning & Neural Networks",
        credits: "4 Credit Hours",
        level: "Year 4 • Semester I",
        image: "./image/neural netowrk.jpg",
        description: "Explore deep neural architectures for computer vision and natural language processing using PyTorch and TensorFlow.",
        topics: [
            "Perceptrons & Backpropagation",
            "Convolutional Neural Networks (CNNs)",
            "Recurrent Networks & Transformers",
            "Natural Language Processing (NLP)",
            "Transfer Learning & Pretrained Models",
            "Model Deployment & Ethics in AI"
        ]
    }
];

const courseModal = document.getElementById('courseModal');
const courseModalCard = document.getElementById('courseModalCard');
const modalContent = document.getElementById('modalContent');
const openCourseBtns = document.querySelectorAll('.open-course-btn');
const closeModalBtn = document.getElementById('closeModalBtn');
const prevCourseBtn = document.getElementById('prevCourseBtn');
const nextCourseBtn = document.getElementById('nextCourseBtn');

let currentCourseIndex = 0;

if (courseModal && modalContent) {
    const renderCourse = (index, animateSwitch = false) => {
        const course = bduCourses[index];
        if (!course) return;

        const updateDOM = () => {
            const badgeEl = document.getElementById('modalBadge');
            const titleEl = document.getElementById('modalTitle');
            const creditsEl = document.getElementById('modalCredits');
            const levelEl = document.getElementById('modalLevel');
            const imgEl = document.getElementById('modalImg');
            const descEl = document.getElementById('modalDesc');
            const counterEl = document.getElementById('modalCounter');
            const topicsList = document.getElementById('modalTopics');

            if (badgeEl) badgeEl.textContent = course.badge;
            if (titleEl) titleEl.textContent = course.title;
            if (creditsEl) creditsEl.textContent = course.credits;
            if (levelEl) levelEl.textContent = course.level;
            if (imgEl) imgEl.src = course.image;
            if (descEl) descEl.textContent = course.description;
            if (counterEl) counterEl.textContent = `${index + 1} / ${bduCourses.length}`;
            if (topicsList) {
                topicsList.innerHTML = course.topics.map(topic => `<li>${topic}</li>`).join('');
            }
            if (courseModalCard) {
                courseModalCard.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };

        if (animateSwitch) {
            modalContent.classList.add('switching');
            setTimeout(() => {
                updateDOM();
                modalContent.classList.remove('switching');
            }, 220);
        } else {
            updateDOM();
        }
    };

    const openCourseModal = (courseId) => {
        const foundIndex = bduCourses.findIndex(c => c.id === courseId);
        currentCourseIndex = foundIndex !== -1 ? foundIndex : 0;
        renderCourse(currentCourseIndex, false);
        courseModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeCourseModal = () => {
        courseModal.classList.remove('active');
        document.body.style.overflow = '';
    };

    openCourseBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openCourseModal(btn.dataset.course);
        });
    });

    if (nextCourseBtn) {
        nextCourseBtn.addEventListener('click', () => {
            currentCourseIndex = (currentCourseIndex + 1) % bduCourses.length;
            renderCourse(currentCourseIndex, true);
        });
    }

    if (prevCourseBtn) {
        prevCourseBtn.addEventListener('click', () => {
            currentCourseIndex = (currentCourseIndex - 1 + bduCourses.length) % bduCourses.length;
            renderCourse(currentCourseIndex, true);
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeCourseModal);
    }

courseModal.addEventListener('click', (e) => {
if (e.target === courseModal) closeCourseModal();
});
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape' && courseModal.classList.contains('active')) {
closeCourseModal();
}
});
const urlParams = new URLSearchParams(window.location.search);
const requestedCourse = urlParams.get('course');
if (requestedCourse) {
openCourseModal(requestedCourse);
}
}