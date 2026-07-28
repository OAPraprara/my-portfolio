// Navigation Logic
function navTo(sectionId, pushState = true) {
    document.querySelectorAll('#nav-links a').forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('onclick') && link.getAttribute('onclick').includes(sectionId)) {
            link.classList.add('active');
        }
    });

    document.querySelectorAll('main > section').forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (pushState) {
        let path = '/' + sectionId;
        if (sectionId === 'home') path = '/';
        history.pushState({ section: sectionId }, '', path);
    }
}

// Theme logic removed - full dark mode committed

// Populate Data
document.addEventListener('DOMContentLoaded', () => {
    if (typeof portfolioData === 'undefined') {
        console.error("data.js is not loaded.");
        return;
    }

    document.getElementById('hero-img').src = portfolioData.personal.heroImage;
    document.getElementById('hero-name').textContent = portfolioData.personal.name;
    document.getElementById('hero-title').textContent = portfolioData.personal.title;
    document.getElementById('hero-desc').textContent = portfolioData.personal.heroDescription;
    
    const socialsDiv = document.getElementById('hero-socials');
    const socials = [
        { url: portfolioData.contact.linkedin, label: "LinkedIn" },
        { url: portfolioData.contact.github, label: "GitHub" },
        { url: portfolioData.contact.twitter, label: "Twitter" }
    ];
    socialsDiv.innerHTML = socials.map(s => `<a href="${s.url}" target="_blank" style="font-weight: 600;">${s.label}</a>`).join('');

    document.getElementById('about-text').innerHTML = portfolioData.personal.about.map(p => `<p>${p}</p>`).join('');

    document.getElementById('experience-grid').innerHTML = portfolioData.experience.map(exp => `
        <div class="card">
            <h3>${exp.role}</h3>
            <div class="meta">${exp.company} | ${exp.location}</div>
            <div style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">${exp.period}</div>
            <ul>${exp.achievements.map(a => `<li>${a}</li>`).join('')}</ul>
        </div>
    `).join('');

    document.getElementById('leadership-grid').innerHTML = portfolioData.leadership.map(l => `
        <div class="card">
            <h3>${l.title}</h3>
            <div class="meta">${l.organization}</div>
            <ul>${l.achievements.map(a => `<li>${a}</li>`).join('')}</ul>
        </div>
    `).join('');

    const ent = portfolioData.entrepreneurship;
    document.getElementById('entrepreneurship-grid').innerHTML = `
        <div class="card">
            <h3>${ent.role}</h3>
            <div class="meta">${ent.business}</div>
            <p>${ent.description}</p>
            <a href="${ent.link}" target="_blank" class="btn btn-primary" style="align-self: flex-start; margin-top: 1rem;">View Business</a>
        </div>
    `;

    document.getElementById('projects-grid').innerHTML = portfolioData.projects.map(proj => `
        <div class="card">
            <img src="${proj.image}" alt="${proj.title}" class="card-img" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'100%\\' height=\\'200\\'><rect width=\\'100%\\' height=\\'100%\\' fill=\\'%23334155\\'/><text x=\\'50%\\' y=\\'50%\\' fill=\\'%2394a3b8\\' text-anchor=\\'middle\\' dy=\\'.3em\\' font-family=\\'Arial\\' font-size=\\'20\\'>Image Placeholder</text></svg>'">
            <h3>${proj.title}</h3>
            <div class="meta">${proj.category}</div>
            <p>${proj.description}</p>
            <a href="${proj.link}" target="_blank" class="text-primary" style="font-weight: 600;">View Project &rarr;</a>
        </div>
    `).join('');

    document.getElementById('tech-skills').innerHTML = portfolioData.skills.technical.map(s => `<span class="skill-tag">${s}</span>`).join('');
    document.getElementById('soft-skills').innerHTML = portfolioData.skills.soft.map(s => `<span class="skill-tag">${s}</span>`).join('');

    document.getElementById('blog-grid').innerHTML = portfolioData.blog.map(b => `
        <div class="card">
            <h3>${b.title}</h3>
            <div class="meta">${b.date}</div>
            <p>${b.summary}</p>
            <button class="btn btn-primary" style="align-self: flex-start; margin-top: 1rem;" onclick="loadArticle('${b.file}')">Read Article</button>
        </div>
    `).join('');

    document.getElementById('contact-info').innerHTML = `
        <p><strong>Email:</strong> ${portfolioData.contact.email}</p>
        <p><strong>Phone:</strong> ${portfolioData.contact.phone}</p>
    `;
    document.getElementById('email-btn').href = `mailto:${portfolioData.contact.email}`;

    handleInitialRoute();
    initOscilloscope();
});

async function loadArticle(filePath, pushState = true) {
    try {
        const response = await fetch(filePath);
        if (!response.ok) throw new Error("Could not load article");
        const markdown = await response.text();
        
        document.getElementById('article-content').innerHTML = marked.parse(markdown);
        
        navTo('article-view', false);
        
        if (pushState) {
            const article = portfolioData.blog.find(b => b.file === filePath);
            if (article) {
                history.pushState({ section: 'article-view', file: filePath }, '', '/blog/' + article.id);
            }
        }
    } catch (error) {
        console.error(error);
        document.getElementById('article-content').innerHTML = `<h2>Error</h2><p>Sorry, this article could not be loaded. Are you running this on a local server?</p>`;
        navTo('article-view', false);
    }
}

function handleInitialRoute() {
    const path = window.location.pathname;
    
    if (path.startsWith('/blog/') && path.length > 6) {
        const articleId = path.split('/')[2];
        const article = portfolioData.blog.find(b => b.id === articleId);
        if (article) {
            loadArticle(article.file, false);
            return;
        }
    }
    
    const validSections = ['home', 'about', 'experience', 'projects', 'skills', 'blog', 'contact'];
    const section = path.substring(1); 
    
    if (validSections.includes(section)) {
        navTo(section, false);
    } else {
        navTo('home', false);
    }
}

window.addEventListener('popstate', (e) => {
    if (e.state) {
        if (e.state.section === 'article-view') {
            loadArticle(e.state.file, false);
        } else {
            navTo(e.state.section, false);
        }
    } else {
        handleInitialRoute();
    }
});

function initOscilloscope() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width, height;
    function resize() {
        const homeSection = document.getElementById('home');
        if (homeSection) {
            width = canvas.width = homeSection.clientWidth;
            height = canvas.height = homeSection.clientHeight;
        }
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    let time = 0;
    
    function draw() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw grid lines
        ctx.strokeStyle = '#303036';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for(let i=0; i<height; i+=32) { ctx.moveTo(0, i); ctx.lineTo(width, i); }
        for(let i=0; i<width; i+=32) { ctx.moveTo(i, 0); ctx.lineTo(i, height); }
        ctx.stroke();

        // Draw sine wave
        ctx.strokeStyle = '#00F0FF';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00F0FF';
        ctx.beginPath();
        
        const frequency = 0.015;
        const amplitude = height / 4;
        
        for (let i = 0; i < width; i++) {
            const y = height / 2 + Math.sin(i * frequency + time) * amplitude;
            if (i === 0) {
                ctx.moveTo(i, y);
            } else {
                ctx.lineTo(i, y);
            }
        }
        ctx.stroke();
        
        // Reset shadow for next frame
        ctx.shadowBlur = 0;
        
        time += 0.03;
        requestAnimationFrame(draw);
    }
    
    draw();
}

