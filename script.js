/* ========================================
   REPLACE YOUR CURRENT script.js WITH THIS!
   
   ✨ LEVEL 2 AUTOMATION FEATURES:
   1. ⏱️ Auto Reading Time
   2. 📑 Auto Table of Contents
   3. 📊 Auto Post Counter
   4. 📅 Auto Date Formatting
   5. 🔍 Blog Search
   6. 🎯 TOC Smooth Scroll
   7. 🎨 TOC Highlight on Scroll
   8. 🔗 Click Headings to Copy Link
   
   ======================================== */

console.log('🚀 Avery Jensen Website - Enhanced!');

/* MOBILE MENU */
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        navLinks.classList.toggle('active');
    });
}

/* SMOOTH SCROLL */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            window.scrollTo({ 
                top: target.offsetTop - 80, 
                behavior: 'smooth' 
            });
        }
    });
});

/* SCROLL ANIMATIONS */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

/* SCROLL TO TOP */
const scrollBtn = document.querySelector('.scroll-to-top');
if (scrollBtn) {
    window.addEventListener('scroll', () => {
        scrollBtn.classList.toggle('visible', window.pageYOffset > 300);
    });
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* FORMS */
document.querySelectorAll('.newsletter-form, .sidebar-newsletter-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thanks for subscribing! 🎉');
        form.reset();
    });
});

/* ========================================
   ✨ BLOG AUTOMATION FEATURES ✨
   ======================================== */

// 1. ⏱️ AUTO READING TIME
function calculateReadingTime() {
    const article = document.querySelector('.article-content');
    const readingTime = document.querySelector('.reading-time');
    
    if (article && readingTime) {
        const wordCount = article.textContent.trim().split(/\s+/).length;
        const minutes = Math.ceil(wordCount / 200);
        readingTime.textContent = `${minutes} min read`;
        console.log(`✅ Reading time: ${minutes} min`);
    }
}

// 2. 📑 AUTO TABLE OF CONTENTS
function generateTableOfContents() {
    const tocList = document.querySelector('.toc-list');
    const article = document.querySelector('.article-content');
    
    if (!tocList || !article) return;
    
    const headings = article.querySelectorAll('h2, h3');
    if (headings.length === 0) return;
    
    tocList.innerHTML = '';
    
    headings.forEach((heading, i) => {
        if (!heading.id) {
            heading.id = heading.textContent
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '') || `heading-${i}`;
        }
        
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${heading.id}`;
        a.textContent = heading.textContent;
        
        if (heading.tagName === 'H3') {
            a.style.paddingLeft = '1rem';
            a.style.fontSize = '0.9rem';
        }
        
        li.appendChild(a);
        tocList.appendChild(li);
    });
    
    console.log(`✅ TOC: ${headings.length} items`);
}

// 3. 📊 AUTO POST COUNTER
function updatePostCounts() {
    const categoryLinks = document.querySelectorAll('.categories-list a');
    
    categoryLinks.forEach(link => {
        const categoryName = link.textContent.split('(')[0].trim().toLowerCase();
        const count = link.querySelector('.count');
        
        if (count) {
            const cards = document.querySelectorAll('.blog-card, .blog-post-card');
            let total = 0;
            
            cards.forEach(card => {
                const category = card.querySelector('.post-category')?.textContent.toLowerCase();
                if (category?.includes(categoryName.split(' ')[0])) total++;
            });
            
            if (total > 0) count.textContent = `(${total})`;
        }
    });
    
    console.log('✅ Post counts updated');
}

// 4. 📅 AUTO DATE FORMATTING
function formatDates() {
    document.querySelectorAll('time[datetime]').forEach(time => {
        const date = new Date(time.getAttribute('datetime'));
        if (!time.title) {
            time.title = date.toLocaleDateString('en-US', { 
                weekday: 'long',
                year: 'numeric', 
                month: 'long', 
                day: 'numeric'
            });
        }
    });
    console.log('✅ Dates formatted');
}

// 5. 🎯 TOC SMOOTH SCROLL
function setupTocScrolling() {
    document.querySelectorAll('.toc-list a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                window.scrollTo({ 
                    top: target.offsetTop - 100, 
                    behavior: 'smooth' 
                });
                document.querySelectorAll('.toc-list a').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
}

// 6. 🎨 TOC HIGHLIGHT ON SCROLL
function highlightTocOnScroll() {
    const article = document.querySelector('.article-content');
    if (!article) return;
    
    const headings = article.querySelectorAll('h2, h3');
    const tocLinks = document.querySelectorAll('.toc-list a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        headings.forEach(heading => {
            const rect = heading.getBoundingClientRect();
            if (rect.top <= 150 && rect.top >= -50) {
                current = heading.id;
            }
        });
        
        if (current) {
            tocLinks.forEach(link => {
                link.classList.toggle('active', 
                    link.getAttribute('href') === `#${current}`);
            });
        }
    });
}

// 7. 🔍 BLOG SEARCH
function setupBlogSearch() {
    const searchForm = document.querySelector('.search-form');
    const searchInput = searchForm?.querySelector('input[type="search"]');
    
    if (!searchForm) return;
    
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const term = searchInput.value.toLowerCase().trim();
        if (!term) return;
        
        const cards = document.querySelectorAll('.blog-card, .blog-post-card, .featured-post');
        let found = 0;
        
        cards.forEach(card => {
            const title = card.querySelector('.blog-title, .post-title')?.textContent.toLowerCase() || '';
            const excerpt = card.querySelector('.blog-excerpt, .post-excerpt')?.textContent.toLowerCase() || '';
            
            if (title.includes(term) || excerpt.includes(term)) {
                card.style.display = '';
                found++;
            } else {
                card.style.display = 'none';
            }
        });
        
        console.log(`🔍 Found ${found} posts for "${term}"`);
        
        if (found === 0) {
            alert(`No posts found for "${term}"`);
            cards.forEach(card => card.style.display = '');
            searchInput.value = '';
        }
    });
}

// 8. 🔗 CLICK HEADINGS TO COPY LINK
function setupHeadingLinks() {
    const article = document.querySelector('.article-content');
    if (!article) return;
    
    article.querySelectorAll('h2, h3').forEach(heading => {
        if (heading.id) {
            heading.style.cursor = 'pointer';
            heading.title = 'Click to copy link';
            
            heading.addEventListener('click', () => {
                const url = `${window.location.origin}${window.location.pathname}#${heading.id}`;
                
                navigator.clipboard.writeText(url).then(() => {
                    const msg = document.createElement('span');
                    msg.textContent = ' 🔗 Copied!';
                    msg.style.cssText = 'color: #d4a574; font-size: 0.9rem; margin-left: 1rem;';
                    heading.appendChild(msg);
                    setTimeout(() => msg.remove(), 2000);
                });
            });
        }
    });
}

/* ========================================
   🚀 INITIALIZE EVERYTHING
   ======================================== */

function initAllFeatures() {
    console.log('✨ Initializing automation...');
    
    calculateReadingTime();
    generateTableOfContents();
    updatePostCounts();
    formatDates();
    setupTocScrolling();
    highlightTocOnScroll();
    setupBlogSearch();
    setupHeadingLinks();
    
    console.log('🎉 All features loaded!');
}

// Run when ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllFeatures);
} else {
    initAllFeatures();
}