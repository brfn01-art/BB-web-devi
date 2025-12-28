// Form gönderimi
const form = document.getElementById("form");
if (form) {
    form.addEventListener("submit", e => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const date = document.getElementById('date').value;
        if (!name || !email || !date) {
            alert('Lütfen tüm alanları doldurun.');
        } else {
            alert("Randevu talebiniz alınmıştır!");
        }
    });
}

// Arka plan hareketi
document.addEventListener("mousemove", e => {
    document.body.style.backgroundPosition = `${e.clientX / 50}px ${e.clientY / 50}px`;
});

// Tema değiştirme
function toggleTheme() {
    document.body.classList.toggle("light");
}

// Dil değiştirme
const texts = {
    tr: { title: "Yeni Nesil Diş Sağlığı" },
    en: { title: "Next Generation Dental Care" }
};
function changeLanguage(lang) {
    const titleElement = document.querySelector('.glow');
    if (titleElement) titleElement.textContent = texts[lang].title;
}
changeLanguage('tr');

// Scroll animasyonu
const faders = document.querySelectorAll('.fade-on-scroll');
window.addEventListener('scroll', () => {
    faders.forEach(fader => {
        const top = fader.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            fader.classList.add('visible');
        }
    });
});

// Loader
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if(loader) loader.style.display = 'none';
});

// Galeri dinamik yükleme
function loadGallery(sectionId, images) {
    const gallerySection = document.getElementById(sectionId);
    if (gallerySection) {
        images.forEach(img => {
            const imgCard = document.createElement('div');
            imgCard.className = 'img-card';
            const imageElement = document.createElement('img');
            imageElement.src = `images/${img}`;
            imgCard.appendChild(imageElement);
            gallerySection.appendChild(imgCard);
        });
    }
}
document.addEventListener('DOMContentLoaded', () => {
    loadGallery('galeri', ['clinic1.jpg','clinic2.jpg','clinic3.jpg','clinic4.jpeg','clinic5.jpeg','clinic6.jpeg']);
});

// Tedavi listesi dinamik yükleme
function loadTreatments(sectionId) {
    const treatmentsSection = document.getElementById(sectionId);
    if(treatmentsSection) {
        const treatments = [
            'Diş Beyazlatma', 
            'Diş İmplantları',
            'Ortodonti (Diş Teli)', 
            'Kanal Tedavisi',   
            'Diş Temizliği ve Kontroller',
            'Estetik Diş Hekimliği',  
            'Çocuk Diş Hekimliği',
            'Protez Dişler',
            'Acil Diş Tedavileri'
        ];
        treatments.forEach(treatment => {
            const li = document.createElement('li');
            li.textContent = treatment;
            treatmentsSection.appendChild(li);
        });
    }
}
document.addEventListener('DOMContentLoaded', () => {
    loadTreatments('treatments-list');
});

// İletişim formu doğrulama
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', e => {
        const name = document.getElementById('contact-name').value; 
        const email = document.getElementById('contact-email').value; 
        const message = document.getElementById('contact-message').value; 
        if(!name || !email || !message) {
            e.preventDefault();
            alert('Lütfen tüm alanları doldurun.');
        }
    });
}

// Ana sayfa hero metni ve buton
document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.querySelector('.hero');
    if(heroSection) {
        const heroText = document.getElementById('hero-text');
        if(heroText) heroText.textContent = "Yeni Nesil Diş Sağlığı Hizmetleriyle Tanışın!";

        const button = document.createElement('button');
        button.textContent = 'Randevu Al';
        button.className = 'btn btn-primary';
        heroSection.appendChild(button);
    }
});

// Hakkımızda sayfası içerik
document.addEventListener('DOMContentLoaded', () => {
    const aboutContent = document.getElementById('about-content');  
    if (aboutContent) {
        aboutContent.innerHTML = `
            <h2>Biz Kimiz?</h2>
            <p>New Face Dental, modern diş hekimliği hizmetleri sunan lider bir kliniktir.</p>
            <h2>Misyonumuz</h2>
            <p>Hastalarımıza en iyi diş bakımını sağlamak ve onların gülüşlerini güzelleştirmek.</p>    
            <h2>Vizyonumuz</h2>
            <p>Diş sağlığında mükemmelliği hedefleyen yenilikçi bir klinik olmak.</p>
        `;
    }
});

// Randevu sayfası tarih alanı minimum
document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('date');
    if(dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
    }
});

// İletişim sayfası harita
document.addEventListener('DOMContentLoaded', () => {
    const mapContainer = document.getElementById('map');  
    if(mapContainer) {
        mapContainer.innerHTML = `
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019123456789!2d-122.419415684681!3d37.77492977975959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5b6f7b7b%3A0x4a5e6b7c8d9e0f1a!2sNew%20Face%20Dental!5e0!3m2!1sen!2sus!4v1616161616161!5m2!1sen!2sus"
                width="100%"
                height="450"
                style="border:0;" 
                allowfullscreen=""
                loading="lazy">
            </iframe>
        `;
    }
});

// Hakkımızda sayfası ekip
document.addEventListener('DOMContentLoaded', () => {
    const teamSection = document.getElementById('team');
    if(teamSection) {
        const teamMembers = [
            { name: 'Dr. Ahmet Yılmaz', role: 'Başhekim' },
            { name: 'Dr. Ayşe Demir', role: 'Ortodontist' },
            { name: 'Dr. Mehmet Kaya', role: 'Protetist' }
        ];
        teamMembers.forEach(member => {
            const memberDiv = document.createElement('div');
            memberDiv.className = 'team-member';
            memberDiv.innerHTML = `<h3>${member.name}</h3><p>${member.role}</p>`;
            teamSection.appendChild(memberDiv);
        });
    }
});

// İletişim sayfası bilgiler
document.addEventListener('DOMContentLoaded', () => {
    const contactInfoSection = document.getElementById('contact-info');
    if(contactInfoSection) {
        const contactInfos = [
            { type: 'Telefon', value: '+90 123 456 7890' },
            { type: 'E-posta', value: 'info@newfacedental.com' },
            { type: 'Adres', value: 'İstanbul, Türkiye' }
        ];
        contactInfos.forEach(info => {
            const infoDiv = document.createElement('div');
            infoDiv.className = 'contact-info-item';
            infoDiv.innerHTML = `<h4>${info.type}</h4><p>${info.value}</p>`;
            contactInfoSection.appendChild(infoDiv);
        });
    }
});

// Ana sayfa "Randevu Al" butonunun çalışması
document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.querySelector('.hero');
    if(heroSection) {
        const button = heroSection.querySelector('.btn.btn-primary');
        if(button) {
            button.addEventListener('click', () => {
                // Randevu sayfasına yönlendir
                window.location.href = 'appointment.html';
            });
        }
    }
});
