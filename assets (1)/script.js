const cvs = [
    {
        name: "Đỗ Chí Thịnh",
        role: "Sinh viên CNTT",
        skills: ["HTML", "CSS", "JavaScript"],
        image: "assets/CV4.png",
        link: "https://wimtp.github.io/dochithinh/"
    },
    {
        name: "Nguyễn Văn Tốt",
        role: "Sinh viên CNTT",
        skills: ["HTML", "CSS"],
        image: "assets/CV3.png",
        link: "https://wimtp.github.io/nguyenvantot/"
    },
    {
        name: "Trương Minh Khánh",
        role: "Sinh viên CNTT",
        skills: ["JavaScript", "UI"],
        image: "assets/CV1.png",
        link: "https://wimtp.github.io/tmkhanh/"
    },
    {
        name: "Phạm Sỹ Khánh",
        role: "Sinh viên CNTT",
        skills: ["Web", "Frontend"],
        image: "assets/CV7.png",
        link: "https://wimtp.github.io/phamsykhanh/"
    },
    {
        name: "Huỳnh Trường Duy",
        role: "Sinh viên CNTT",
        skills: ["Backend", "Database"],
        image: "assets/CV2.png",
        link: "https://wimtp.github.io/htduy/"
    },
    {
        name: "Thái Trường Phát",
        role: "Sinh viên CNTT",
        skills: ["HTML", "CSS", "JS"],
        image: "assets/CV6.png",
        link: "https://wimtp.github.io/ttphat/"
    },
    {
        name: "Vưu Quốc Huy",
        role: "Sinh viên CNTT",
        skills: ["Web", "Frontend"],
        image: "assets/CV5.png",
        link: "https://wimtp.github.io/vuquochuy.github.io/"
    },
    {
        name: "Thái Ngọc Đặng",
        role: "Sinh viên CNTT",
        skills: ["Design", "UI/UX"],
        image: "assets/CV8.png",
        link: "https://wimtp.github.io/tndang/"
    }
];

let currentIndex = 0;

// Initialize footer with all names
function initFooter() {
    const footer = document.getElementById('footerNames');
    footer.innerHTML = '';
    cvs.forEach((cv, index) => {
        const btn = document.createElement('button');
        btn.textContent = cv.name;
        btn.className = index === currentIndex ? 'active' : '';
        btn.onclick = () => selectCV(index);
        footer.appendChild(btn);
    });
}

// Display current CV
function displayCV() {
    const cv = cvs[currentIndex];
    
    // Update profile section
    document.getElementById('name').textContent = cv.name;
    document.getElementById('role').textContent = cv.role;
    
    // Update skills
    const skillsDiv = document.getElementById('skills');
    skillsDiv.innerHTML = '';
    cv.skills.forEach(skill => {
        const span = document.createElement('span');
        span.textContent = skill;
        skillsDiv.appendChild(span);
    });
    
    // Update image
    document.getElementById('cvImage').src = cv.image;
    document.getElementById('cvImage').alt = cv.name;
    
    // Generate QR code URL
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(cv.link)}`;
    document.getElementById('qr').src = qrUrl;
    
    // Update footer active button
    document.querySelectorAll('.footer button').forEach((btn, index) => {
        btn.className = index === currentIndex ? 'active' : '';
    });
}

// Next CV
function nextCV() {
    currentIndex = (currentIndex + 1) % cvs.length;
    displayCV();
}

// Select specific CV
function selectCV(index) {
    currentIndex = index;
    displayCV();
}

// View portfolio
function viewPortfolio() {
    const cv = cvs[currentIndex];
    window.open(cv.link, '_blank');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initFooter();
    displayCV();
});
