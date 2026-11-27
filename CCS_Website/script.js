const app = document.getElementById("app");
const nav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");
const toast = document.getElementById("toast");

const announcements = [
  ["Enrollment for 1st Semester A.Y. 2026-2027 is now open!", "Sept 1, 2026"],
  ["CCS Orientation Schedule", "Aug 28, 2026"],
  ["Capstone Title Hearing Schedule", "Aug 25, 2026"],
  ["Updated Class Schedules", "Aug 20, 2026"],
  ["Scholarship Opportunities", "Aug 15, 2026"],
  ["CCS Events and Activities", "Aug 10, 2026"],
  ["Guidelines and Forms", "Aug 5, 2026"]
];

const pages = {
home: () => `
  <div class="home-layout">
    <section>
      <h1 class="page-title">Welcome to the CCS Website!</h1>
      <p class="page-subtitle"><em>Explore. Learn. Innovate. Be a Lasallian IT Professional.</em></p>
      <div class="home-hero">
        <img src="assets/home-hero.jpg" alt="College of Computer Studies students">
        <div class="hero-copy"><h2>Nurturing <span>Excellence.</span></h2><p>Empowering knowledge, building a brighter future.</p></div>
      </div>
      <p class="intro-copy">The College of Computer Studies (CCS) is dedicated to developing competent, ethical, and service-oriented professionals in the field of computing. Guided by Lasallian values, we strive to provide quality education, relevant skills, and meaningful experiences that prepare our students for the challenges of a digital world.</p>
      <a class="btn" href="#about">Read more about CCS →</a>
      <div class="quick-grid">
        <a class="quick-link" href="#programs"><span>🎓</span>Programs Offered</a>
        <a class="quick-link" href="#faculty"><span>👨‍🏫</span>Faculty &amp; Staff</a>
        <a class="quick-link" href="#calendar"><span>🗓️</span>Academic Calendar</a>
        <a class="quick-link" href="#gallery"><span>🖼️</span>Gallery</a>
        <a class="quick-link" href="#downloads"><span>📥</span>Downloads</a>
        <a class="quick-link" href="#contact"><span>📞</span>Contact Us</a>
      </div>
    </section>
    <aside class="announcement-card">
      <h3>🔔 Announcements</h3>
      <ul class="announcement-list">${announcements.map(a=>`<li>${a[0]}<small>${a[1]}</small></li>`).join("")}</ul>
      <div class="announcement-footer"><a class="btn btn-outline" href="#resources">View All Announcements →</a></div>
    </aside>
  </div>`,
about: () => `
  <h1 class="page-title">About CCS</h1><div class="content-grid">
    <div class="stack">
      <article class="panel"><h3>Our Mission</h3><p>The College of Computer Studies (CCS) is committed to forming competent, ethical, and service-oriented computing professionals guided by Lasallian values. We aim to develop graduates who will contribute meaningfully to society through technology.</p></article>
      <article class="panel"><h3>Our Vision</h3><p>To be a leading college in producing IT professionals who are globally competitive, socially responsible, and deeply grounded in Lasallian traditions of faith, service, and communion.</p></article>
      <article class="panel"><h3>Core Values</h3><ul class="values-list"><li>Faith — Rooted in Lasallian spirituality and Catholic identity</li><li>Service — Committed to community and societal transformation</li><li>Communion — Building a collaborative and inclusive academic community</li><li>Excellence — Pursuing quality in education, research, and practice</li><li>Integrity — Upholding honesty and professionalism in all endeavors</li></ul></article>
      <article class="panel"><h3>History</h3><p>The College of Computer Studies was established as part of De La Salle John Bosco College’s commitment to providing relevant and quality higher education. Over the years, the college has grown to become a recognized center for computing education in the region, producing graduates who excel in various fields of IT and computer science.</p></article>
    </div>
    <aside class="stats">
      <div class="stat-card"><span class="emoji">🎓</span><strong>1,200+</strong><small>Students Enrolled</small></div>
      <div class="stat-card"><span class="emoji">🏆</span><strong>20+</strong><small>Years of Excellence</small></div>
      <div class="stat-card"><span class="emoji">💼</span><strong>95%</strong><small>Graduate Employment Rate</small></div>
      <div class="stat-card"><span class="emoji">📚</span><strong>4</strong><small>Programs Offered</small></div>
    </aside>
  </div>`,
programs: () => `
  <h1 class="page-title">Programs Offered</h1><p class="page-subtitle">The College of Computer Studies offers the following CHED-accredited programs:</p>
  <div class="program-grid">
    <article class="program-card"><div class="program-head"><span class="emoji">💻</span><div><small>BSIT</small><strong>Bachelor of Science in Information Technology</strong></div></div><div class="program-body"><p>Focuses on the application of computing technologies to support organizational and societal needs. Covers networking, web development, database management, and systems analysis.</p><div class="pills"><span class="pill">4 Years</span><span class="pill gold">148 Units</span></div></div></article>
    <article class="program-card"><div class="program-head"><span class="emoji">🖥️</span><div><small>BSCS</small><strong>Bachelor of Science in Computer Science</strong></div></div><div class="program-body"><p>Emphasizes theoretical foundations and practical applications of computing. Covers algorithms, programming languages, software engineering, and artificial intelligence.</p><div class="pills"><span class="pill">4 Years</span><span class="pill gold">152 Units</span></div></div></article>
  </div>
  <section class="requirements"><h3>Admission Requirements</h3><ul><li>Senior High School graduate (for college programs)</li><li>Completed Grade 10 (for ACT program)</li><li>Passing score in the college entrance examination</li><li>Medical certificate from a licensed physician</li><li>Certificate of Good Moral Character</li><li>2×2 ID picture (recent)</li></ul></section>`,
faculty: () => `
  <h1 class="page-title">Faculty &amp; Staff</h1>
  <p class="page-subtitle">
    Meet the dedicated educators and professionals of the College of Computer Studies.
  </p>

  <div class="faculty-banner">
    <img src="assets/faculty-banner.jpg" alt="CCS Faculty Members">
    <strong>Our Dedicated Faculty Members</strong>
  </div>

  <div class="people-grid">

    <article class="person-card featured">
      <div class="faculty-photo">
        <img src="assets/faculty/jumandos.jpeg"
             alt="Glogerine Jumandos"
             onerror="this.style.display='none'; this.parentElement.classList.add('no-photo');">
        <span class="photo-fallback">GJ</span>
      </div>
      <div class="faculty-info">
        <span class="person-tag">Dean</span>
        <strong>Glogerine Jumandos</strong>
        <small>Dean, College of Computer Studies</small>
      </div>
    </article>

    <article class="person-card">
      <div class="faculty-photo">
        <img src="assets/faculty/goyo.jpeg"
             alt="Ronelyn Goyo"
             onerror="this.style.display='none'; this.parentElement.classList.add('no-photo');">
        <span class="photo-fallback">RG</span>
      </div>
      <div class="faculty-info">
        <span class="person-tag">Program In-Charge</span>
        <strong>Ronelyn Goyo</strong>
        <small>PIC – Program In-Charge</small>
      </div>
    </article>

    <article class="person-card">
      <div class="faculty-photo">
        <img src="assets/faculty/libar.jpeg"
             alt="Lawrence Lihar"
             onerror="this.style.display='none'; this.parentElement.classList.add('no-photo');">
        <span class="photo-fallback">LL</span>
      </div>
      <div class="faculty-info">
        <span class="person-tag">Faculty</span>
        <strong>Lawrence Lihar</strong>
        <small>CCS Faculty</small>
      </div>
    </article>

    <article class="person-card">
      <div class="faculty-photo">
        <img src="assets/faculty/peruda.jpeg"
             alt="Raymon Peruda"
             onerror="this.style.display='none'; this.parentElement.classList.add('no-photo');">
        <span class="photo-fallback">RP</span>
      </div>
      <div class="faculty-info">
        <span class="person-tag">Faculty</span>
        <strong>Raymon Peruda</strong>
        <small>CCS Faculty</small>
      </div>
    </article>

    <article class="person-card">
      <div class="faculty-photo">
        <img src="assets/faculty/olaguir.jpeg"
             alt="Dether John Olaguir"
             onerror="this.style.display='none'; this.parentElement.classList.add('no-photo');">
        <span class="photo-fallback">DJ</span>
      </div>
      <div class="faculty-info">
        <span class="person-tag">Faculty</span>
        <strong>Dether John Olaguir</strong>
        <small>CCS Faculty</small>
      </div>
    </article>

  </div>
`,
calendar: () => {
 const months = [
 ["August 2026", [["Aug 4","First Day of Classes, 1st Semester A.Y. 2026-2027"],["Aug 15","National Heroes Day (No Classes)"],["Aug 21","Ninoy Aquino Day (No Classes)"],["Aug 28","CCS College Orientation"]]],
 ["September 2026", [["Sep 5","Capstone Title Hearing (3rd Year)"],["Sep 12","IT Week Celebration"],["Sep 19","Midterm Examination Period Begins"],["Sep 26","Midterm Examination Period Ends"]]],
 ["October 2026", [["Oct 3","Capstone Defense (4th Year)"],["Oct 10","Foundation Day — De La Salle John Bosco College"],["Oct 24","Submission of Midterm Grades"],["Oct 31","All Saints’ Day (No Classes)"]]],
 ["November 2026", [["Nov 1-2","All Saints’ / All Souls’ Day Holiday"],["Nov 14","CCS Recognition Program"],["Nov 21","Final Examination Period Begins"],["Nov 28","Final Examination Period Ends"]]],
 ["December 2026", [["Dec 5","Submission of Final Grades"],["Dec 8","Feast of the Immaculate Conception (No Classes)"],["Dec 12","Last Day of 1st Semester"],["Dec 25","Christmas Day Holiday"]]],
 ["January 2026", [["Jan 5","First Day of Classes, 2nd Semester A.Y. 2026-2027"],["Jan 12","Enrollment for 2nd Semester Ends"],["Jan 26","Chinese New Year (No Classes)"]]]
 ];
 return `<h1 class="page-title">Academic Calendar</h1><p class="page-subtitle">AY 2026-2027 — College of Computer Studies</p><div class="calendar-grid">${months.map(m=>`<section class="month-card"><h3>${m[0]}</h3>${m[1].map(e=>`<div class="event-row"><time>${e[0]}</time><span>${e[1]}</span></div>`).join("")}</section>`).join("")}</div>`;
},
resources: () => `
  <h1 class="page-title">Resources</h1><p class="page-subtitle">Important announcements, schedules, and student resources from the CCS Department.</p>
  <div class="download-grid">
    <section class="download-card"><div class="card-heading">📢 Latest Announcements</div>${announcements.map(a=>`<div class="file-row"><span class="file-type">NEWS</span><span class="file-name">${a[0]}</span><small>${a[1]}</small></div>`).join("")}</section>
    <section class="download-card"><div class="card-heading">🗓️ Student Information</div><div class="file-row"><span class="file-type doc">INFO</span><span class="file-name">Academic Calendar</span><a href="#calendar" aria-label="Open academic calendar">↗</a></div><div class="file-row"><span class="file-type doc">INFO</span><span class="file-name">Programs Offered</span><a href="#programs" aria-label="Open programs">↗</a></div><div class="file-row"><span class="file-type doc">INFO</span><span class="file-name">Faculty &amp; Staff Directory</span><a href="#faculty" aria-label="Open faculty">↗</a></div></section>
  </div>`,
gallery: () => `
  <h1 class="page-title">Gallery</h1>
  <div class="filters" role="group" aria-label="Filter gallery">
    <button class="filter-btn active" data-filter="All">All</button><button class="filter-btn" data-filter="Academic">Academic</button><button class="filter-btn" data-filter="Campus Life">Campus Life</button><button class="filter-btn" data-filter="Faculty">Faculty</button><button class="filter-btn" data-filter="Cultural">Cultural</button>
  </div>
  <div class="gallery-grid">
    ${galleryItem("gallery-award.jpg","Academic","Certificate Recognition Ceremony")}
    ${galleryItem("gallery-assembly.jpg","Campus Life","College Assembly")}
    ${galleryItem("gallery-faculty.jpg","Faculty","Faculty at Campus Event")}
    ${galleryItem("gallery-class.jpg","Academic","Class Achievement Milestone")}
    ${galleryItem("gallery-cultural.jpg","Cultural","Cultural Festival Performance")}
    ${galleryItem("gallery-dance.jpg","Cultural","Cultural Dance Competition")}
  </div>`,
downloads: () => `
  <h1 class="page-title">Downloads</h1><p class="page-subtitle">Official forms, templates, and documents from the CCS Department.</p>
  <div class="download-grid">
    ${downloadGroup("📁 Forms & Documents", [["PDF","Enrollment Form AY 2026-2027","245 KB"],["PDF","Adding/Dropping of Subjects Form","120 KB"],["PDF","Request for Certification Form","98 KB"],["PDF","Leave of Absence Form","110 KB"],["PDF","Scholarship Application Form","320 KB"]])}
    ${downloadGroup("📁 Capstone / Research", [["PDF","Capstone Manual AY 2026-2027","1.2 MB"],["DOCX","Title Proposal Template","48 KB"],["DOCX","Chapter 1-3 Template","85 KB"],["PDF","Defense Evaluation Sheet","76 KB"],["PDF","Plagiarism Checklist","64 KB"]])}
    ${downloadGroup("📁 Academic Policies", [["PDF","CCS Student Handbook 2026","2.1 MB"],["PDF","Grading System Guidelines","156 KB"],["PDF","Academic Integrity Policy","200 KB"],["PDF","Attendance Policy","134 KB"]])}
    ${downloadGroup("📁 Curriculum", [["PDF","BSIT Curriculum Checklist","380 KB"],["PDF","BSCS Curriculum Checklist","376 KB"],["PDF","BSIS Curriculum Checklist","364 KB"],["PDF","ACT Curriculum Checklist","210 KB"]])}
  </div><p class="form-note">Note: The screenshot provides document titles only. Actual downloadable files were not included in the supplied materials; ask the CCS office for official copies.</p>`,
links: () => `
  <h1 class="page-title">Useful Links</h1><p class="page-subtitle">Curated links for CCS students, faculty, and staff.</p>
  <div class="links-grid">
    ${linkGroup("🏫 DLSJBC Official Sites", [["DLSJBC Official Website","Main institutional website","https://www.dlsjbc.edu.ph/"],["DLSJBC Student Portal","Grades, enrollment, and student records","#"],["DLSJBC Library","Online library catalog and resources","#"]])}
    ${linkGroup("🏛️ Government & Regulatory", [["CHED — Commission on Higher Education","Philippine higher education regulatory body","https://ched.gov.ph/"],["TESDA","Technical Education and Skills Development Authority","https://www.tesda.gov.ph/"],["PRC — Professional Regulation Commission","Professional board examinations","https://www.prc.gov.ph/"]])}
    ${linkGroup("🔬 Academic & Research", [["Google Scholar","Academic papers and citations","https://scholar.google.com/"],["IEEE Xplore","Technology research and publications","https://ieeexplore.ieee.org/"],["ResearchGate","Connect with researchers worldwide","https://www.researchgate.net/"]])}
    ${linkGroup("💡 Learning & Development", [["Cisco NetAcad","Networking and cybersecurity courses","https://www.netacad.com/"],["freeCodeCamp","Free web development curriculum","https://www.freecodecamp.org/"],["GitHub Education","Free developer tools for students","https://education.github.com/"],["Microsoft Learn","Free Microsoft technology training","https://learn.microsoft.com/"]])}
  </div>`,
contact: () => `
  <h1 class="page-title">Contact Us</h1>
  <div class="contact-layout">
    <aside class="contact-info">
      <article class="contact-card"><h3>📍 Address</h3><p>De La Salle John Bosco College<br>Bislig City, Surigao del Sur<br>Philippines 8311</p></article>
      <article class="contact-card"><h3>📞 Phone</h3><p>(086) 853-2491<br>(086) 853-2492</p></article>
      <article class="contact-card"><h3>📧 Email</h3><p>ccs@dlsjbc.edu.ph<br>dean.ccs@dlsjbc.edu.ph</p></article>
      <article class="contact-card"><h3>🕒 Office Hours</h3><p>Mon – Fri: 8:00 AM – 5:00 PM<br>Sat: 8:00 AM – 12:00 PM</p></article>
    </aside>
    <section class="contact-card contact-form"><h3>Send Us a Message</h3>
      <form id="contactForm">
        <div class="form-grid">
          <div class="form-field"><label for="fullName">Full Name *</label><input id="fullName" name="fullName" placeholder="Juan dela Cruz" required></div>
          <div class="form-field"><label for="email">Email Address *</label><input id="email" name="email" type="email" placeholder="juan@example.com" required></div>
          <div class="form-field full"><label for="subject">Subject *</label><input id="subject" name="subject" placeholder="e.g. Enrollment Inquiry" required></div>
          <div class="form-field full"><label for="message">Message *</label><textarea id="message" name="message" placeholder="Write your message here..." required></textarea></div>
        </div>
        <button class="btn" type="submit">Send Message →</button>
        <p class="form-note">This is a front-end demonstration. To receive messages, connect the form to an approved email or server endpoint.</p>
      </form>
    </section>
  </div>`
};

function galleryItem(file, category, title) {
 return `<article class="gallery-card" data-category="${category}"><img src="assets/${file}" alt="${title}" loading="lazy"><div class="gallery-info"><span class="category">${category}</span><strong>${title}</strong><small>AY 2024-2025 · CCS</small></div></article>`;
}
function downloadGroup(title, rows) {
 return `<section class="download-card"><div class="card-heading">${title}</div>${rows.map(r=>`<div class="file-row"><span class="file-type ${r[0]==="DOCX"?"doc":""}">${r[0]}</span><span class="file-name">${r[1]}</span><small>${r[2]}</small><button type="button" class="file-info" aria-label="Information about ${r[1]}" data-file="${r[1]}">↓</button></div>`).join("")}</section>`;
}
function linkGroup(title, rows) {
 return `<section class="link-card"><h3>${title}</h3>${rows.map(r=>`<a class="link-row" href="${r[2]}" ${r[2].startsWith("http")?'target="_blank" rel="noopener noreferrer"':""}><span class="link-icon">🔗</span><span><strong>${r[0]}</strong><small>${r[1]}</small></span><span class="arrow">›</span></a>`).join("")}</section>`;
}
function showToast(message) {
 toast.textContent = message; toast.classList.add("show");
 clearTimeout(showToast.timer); showToast.timer = setTimeout(()=>toast.classList.remove("show"), 3000);
}
function render() {
 const key = (location.hash || "#home").slice(1).toLowerCase();
 const page = pages[key] ? key : "home";
 app.innerHTML = pages[page]();
 document.querySelectorAll(".main-nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${page}`));
 nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false");
 app.focus({preventScroll:true});
 window.scrollTo({top:0, behavior:"smooth"});
}
menuToggle.addEventListener("click", () => {
 const open = nav.classList.toggle("open");
 menuToggle.setAttribute("aria-expanded", String(open));
});
window.addEventListener("hashchange", render);
app.addEventListener("click", e => {
 const filter = e.target.closest("[data-filter]");
 if (filter) {
   document.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active", b===filter));
   document.querySelectorAll(".gallery-card").forEach(card=>card.hidden = filter.dataset.filter !== "All" && card.dataset.category !== filter.dataset.filter);
 }
 const file = e.target.closest("[data-file]");
 if (file) showToast(`"${file.dataset.file}" has no attached official file yet.`);
});
app.addEventListener("submit", e => {
 if (e.target.id === "contactForm") {
   e.preventDefault();
   if (!e.target.reportValidity()) return;
   showToast("Thank you! The demo form is validated, but no message was sent.");
   e.target.reset();
 }
});
render();
