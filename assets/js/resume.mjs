/**
 * Render a bilingual, two-page A4 resume.
 *
 * Content is intentionally kept in one local module so GitHub Pages works
 * without a build step or external runtime dependencies.
 */
const PROFILE = {
  name: {vi: 'VI THÀNH SƠN', en: 'VI THANH SON'},
  email: 'sonvi10101999@gmail.com',
  phone: '0337 517 047',
  phoneHref: '+84337517047',
  github: 'https://github.com/Thanhson99',
  linkedin: 'https://www.linkedin.com/in/thanhson99/'
};

const CONTENT = {
  vi: {
    tagline: 'Enterprise Systems  ·  System Integration  ·  AI-Augmented Development',
    location: 'Việt Nam',
    summaryTitle: 'HỒ SƠ CHUYÊN MÔN',
    workTitle: 'KINH NGHIỆM HIỆN TẠI',
    previousTitle: 'KINH NGHIỆM TRƯỚC ĐÂY',
    skillsTitle: 'NĂNG LỰC CỐT LÕI',
    techTitle: 'CÔNG NGHỆ TIÊU BIỂU',
    expertiseTitle: 'NĂNG LỰC KỸ THUẬT',
    educationTitle: 'HỌC VẤN',
    languagesTitle: 'NGOẠI NGỮ',
    summary: 'Kỹ sư phần mềm với hơn 5 năm kinh nghiệm phát triển và duy trì các nền tảng nghiệp vụ trong lĩnh vực tài chính, bảo hiểm và tuyển dụng. Có kinh nghiệm xây dựng ứng dụng mới, mở rộng hệ thống legacy, tích hợp API, thanh toán và hỗ trợ vận hành production. Hiện ứng dụng AI coding assistants trong phân tích yêu cầu, triển khai, refactor và hỗ trợ kiểm thử; tập trung xác minh kết quả theo nghiệp vụ và yêu cầu chất lượng hệ thống.',
    stats: [['5+ năm', 'Kinh nghiệm phần mềm'], ['Nhiều hệ thống', 'Ứng dụng nghiệp vụ'], ['Development + Ops', 'Phát triển & vận hành']],
    core: ['Phân tích yêu cầu và thiết kế luồng nghiệp vụ','Phát triển ứng dụng, API và tích hợp hệ thống','Bảo trì, mở rộng ứng dụng legacy','Tích hợp thanh toán và xử lý dữ liệu','Vận hành production, nâng cấp và bảo mật','AI-assisted implementation & validation'],
    chips: ['PHP','Laravel','JavaScript','Node.js','MySQL','PostgreSQL','Oracle','RabbitMQ','Firebase','Pusher','AWS S3','Docker','Nginx','SonarQube','Burp Suite','Git'],
    hopeeIntro: 'Phát triển, mở rộng và bảo trì các ứng dụng cho khách hàng Nhật Bản, phối hợp xử lý yêu cầu nghiệp vụ, tích hợp hệ thống và hỗ trợ môi trường vận hành.',
    hopeePeriod: '02/2024 – Hiện tại',
    hopeeRole: 'Backend Developer · Khách hàng Nhật Bản',
    projects: [
      {name:'KanyuWeb Ecosystem',type:'Nền tảng bảo hiểm · Nhật Bản',rows:[
        '<strong>KanyuWeb:</strong> phát triển và mở rộng mã nguồn hiện hữu theo thay đổi nghiệp vụ; xử lý các phần liên quan đến giao diện, dữ liệu và tích hợp.',
        '<strong>CMS:</strong> trực tiếp xây dựng hệ thống quản trị nội dung mới từ đầu, tổ chức dữ liệu và phát triển tính năng phục vụ hệ sinh thái bảo hiểm.',
        '<strong>Webhook:</strong> bảo trì, điều chỉnh và mở rộng source cũ; hỗ trợ luồng giao tiếp và tiếp nhận kết quả từ hệ thống liên quan.',
        '<strong>Payment:</strong> tham gia chuyển đổi cổng thanh toán e-SCOTT sang VeriTrans, cập nhật luồng request/response, callback và xử lý trạng thái giao dịch.',
        '<strong>Registration / MyPortal:</strong> tiếp nhận bảo trì, điều tra và khắc phục lỗi phát sinh khi được phân công.',
        '<strong>Infrastructure:</strong> thao tác trên VM, nâng cấp PHP/Nginx và xử lý vấn đề liên quan đến CVE, chú trọng tính tương thích và ổn định hệ thống.'
      ]},
      {name:'Mintoku',type:'Nền tảng tuyển dụng',rows:[
        'Phát triển và duy trì tính năng backend cho nền tảng tuyển dụng; triển khai chat và thông báo thời gian thực với Firebase/Pusher.',
        'Tích hợp AWS S3 để quản lý hình ảnh và media; hỗ trợ điều tra lỗi và duy trì vận hành production.'
      ]},
      {name:'Chargeback Trail',type:'Shopify · Dispute management',rows:[
        'Tham gia phân tích yêu cầu, rà soát hướng triển khai kỹ thuật và các luồng xử lý tranh chấp thanh toán trên Shopify.'
      ]}
    ],
    shbPeriod: '07/2021 – 11/2023',
    shbRole: 'Software Development Specialist · Financial Services',
    shbIntro: 'Tham gia phát triển hệ thống khởi tạo khoản vay và trực tiếp phụ trách phát triển, vận hành ba nền tảng quản trị nội bộ phục vụ các quy trình kinh doanh tại SHB Finance.',
    shbSystems: [
      {icon:'◇',title:'Loan Origination System (LOS)',tag:'Core lending',items:[
        'Phân tích và triển khai luồng khởi tạo, xử lý hồ sơ tín dụng; phát triển API kết nối các hệ thống nội bộ và đối tác.',
        'Tích hợp nhận diện khuôn mặt, xác thực CMND/CCCD, CIC, chữ ký số và nghiệp vụ phát hành thẻ tín dụng.',
        'Tối ưu logic backend, truy vấn Oracle; tham gia xử lý sự cố và hỗ trợ triển khai các thay đổi trên production.'
      ]},
      {icon:'◎',title:'Customer Data Management System',tag:'Phụ trách độc lập',items:[
        'Xây dựng và vận hành hệ thống quản lý dữ liệu khách hàng tập trung; triển khai phân quyền nhiều cấp, cập nhật chức năng và hỗ trợ nghiệp vụ.'
      ]},
      {icon:'▣',title:'Product Configuration Management',tag:'Phụ trách độc lập',items:[
        'Phát triển nền tảng cấu hình sản phẩm tín dụng, tham số nghiệp vụ và hồ sơ yêu cầu; bổ sung tìm kiếm, kiểm tra dữ liệu và theo dõi thay đổi chính sách.'
      ]},
      {icon:'♙',title:'Staff & Access Management',tag:'Phụ trách độc lập',items:[
        'Phát triển và duy trì hệ thống quản lý nhân sự, vai trò và quyền truy cập; cải thiện luồng vận hành và kiểm soát truy cập nội bộ.'
      ]}
    ],
    expertise: [
      {name:'Languages & Web',items:['PHP, JavaScript, Python, Java','Laravel, jQuery, Node.js','Vue.js, React, WordPress']},
      {name:'Data & Messaging',items:['MySQL, PostgreSQL, Oracle','SQL Server, RabbitMQ','Firebase, Pusher, AWS S3']},
      {name:'Infrastructure & Quality',items:['Linux/VM, Nginx, Docker','Git, GitHub Actions, Vite','SonarQube, Burp Suite, CVE']},
      {name:'AI & Delivery',items:['ChatGPT, GitHub Copilot','AI-assisted coding & refactor','Test support, workflow automation','n8n, Ollama (R&D)']}
    ],
    education: ['Đại học Duy Tân','Cử nhân Kỹ thuật Phần mềm · 2017–2021','GPA 3.21/4.00'],
    languages: ['Tiếng Việt — Bản ngữ','Tiếng Anh — Giao tiếp cơ bản'],
    download: 'Lưu PDF',footnote: 'Để lưu PDF: chọn Save as PDF trong hộp thoại in, khổ A4, tỷ lệ 100%, bật in màu nền và tắt headers/footers.'
  },
  en: {
    tagline:'Enterprise Systems  ·  System Integration  ·  AI-Augmented Development',
    location:'Vietnam',
    summaryTitle:'PROFESSIONAL PROFILE',
    workTitle:'CURRENT EXPERIENCE',
    previousTitle:'PREVIOUS EXPERIENCE',
    skillsTitle:'CORE CAPABILITIES',
    techTitle:'SELECTED TECHNOLOGIES',
    expertiseTitle:'TECHNICAL EXPERTISE',
    educationTitle:'EDUCATION',
    languagesTitle:'LANGUAGES',
    summary:'Software Engineer with 5+ years of experience developing and maintaining business applications across financial services, insurance, and recruitment. Experienced in building new applications, extending legacy systems, integrating APIs and payment services, and supporting production environments. Currently uses AI coding assistants for requirement analysis, implementation, refactoring, and test support, with an emphasis on validating business behavior and engineering quality.',
    stats:[['5+ years','Software engineering'],['Multiple systems','Business applications'],['Development + Ops','Delivery & operations']],
    core:['Requirements analysis & business workflows','Application, API & system integration','Legacy modernization and maintenance','Payment integration & data processing','Production support, upgrades & security','AI-assisted implementation & validation'],
    chips:['PHP','Laravel','JavaScript','Node.js','MySQL','PostgreSQL','Oracle','RabbitMQ','Firebase','Pusher','AWS S3','Docker','Nginx','SonarQube','Burp Suite','Git'],
    hopeeIntro:'Develop and maintain software for Japanese clients, translating business requirements into application changes, integrations, and production-ready updates.',
    hopeePeriod:'Feb 2024 – Present',
    hopeeRole:'Backend Developer · Japanese client projects',
    projects:[
      {name:'KanyuWeb Ecosystem',type:'Insurance platform · Japan',rows:[
        '<strong>KanyuWeb:</strong> enhance an existing codebase to support evolving business requirements, including interface, data, and integration changes.',
        '<strong>CMS:</strong> independently build a new content management system from the ground up, organizing content data and administrative workflows.',
        '<strong>Webhook:</strong> maintain and extend the legacy webhook service for interactions and result handling across connected components.',
        '<strong>Payments:</strong> contribute to the migration from e-SCOTT to VeriTrans, adjusting request/response handling, callbacks, and transaction status flows.',
        '<strong>Registration / MyPortal:</strong> provide occasional maintenance, troubleshooting, and targeted bug fixes as the backup developer.',
        '<strong>Infrastructure:</strong> work with VMs and PHP/Nginx upgrades, addressing CVE-related security concerns while considering application compatibility and uptime.'
      ]},
      {name:'Mintoku',type:'Recruitment platform',rows:[
        'Deliver and maintain backend features, including real-time messaging and notifications using Firebase and Pusher.',
        'Integrate AWS S3 for image and media storage; investigate incidents and support production reliability.'
      ]},
      {name:'Chargeback Trail',type:'Shopify · Dispute management',rows:[
        'Participate in requirement analysis and review of technical approaches and payment dispute workflows for a Shopify application.'
      ]}
    ],
    shbPeriod:'Jul 2021 – Nov 2023',
    shbRole:'Software Development Specialist · Financial Services',
    shbIntro:'Contributed to the loan origination platform and independently developed and operated three internal management systems supporting day-to-day business operations.',
    shbSystems:[
      {icon:'◇',title:'Loan Origination System (LOS)',tag:'Core lending',items:[
        'Analyze and implement loan application workflows; develop APIs integrating internal systems and external providers.',
        'Integrate face recognition, identity verification, credit bureau (CIC), digital signatures, and credit card issuance flows.',
        'Optimize backend logic and Oracle queries; troubleshoot production issues and support feature rollouts.'
      ]},
      {icon:'◎',title:'Customer Data Management System',tag:'Independent ownership',items:[
        'Develop and operate centralized customer data management with multi-level access controls, feature enhancements, and operational support.'
      ]},
      {icon:'▣',title:'Product Configuration Management',tag:'Independent ownership',items:[
        'Build and maintain a platform for lending-product parameters, required documents, search, validation, and policy configuration updates.'
      ]},
      {icon:'♙',title:'Staff & Access Management',tag:'Independent ownership',items:[
        'Develop and maintain staff management, roles, and permissions with a focus on internal access governance and business usability.'
      ]}
    ],
    expertise:[
      {name:'Languages & Web',items:['PHP, JavaScript, Python, Java','Laravel, jQuery, Node.js','Vue.js, React, WordPress']},
      {name:'Data & Messaging',items:['MySQL, PostgreSQL, Oracle','SQL Server, RabbitMQ','Firebase, Pusher, AWS S3']},
      {name:'Infrastructure & Quality',items:['Linux/VM, Nginx, Docker','Git, GitHub Actions, Vite','SonarQube, Burp Suite, CVE']},
      {name:'AI & Delivery',items:['ChatGPT, GitHub Copilot','AI-assisted coding & refactor','Test support, workflow automation','n8n, Ollama (R&D)']}
    ],
    education:['Duy Tan University','B.Eng. in Software Engineering · 2017–2021','GPA 3.21/4.00'],
    languages:['Vietnamese — Native','English — Basic communication'],
    download:'Save PDF',footnote:'To save a PDF: select Save as PDF in the print dialog, choose A4, 100% scale, enable background graphics and disable headers/footers.'
  }
};

/**
 * Read the selected language and fall back to Vietnamese.
 *
 * @returns {'vi'|'en'} Supported language code.
 */
function initialLanguage() {
  const query = new URLSearchParams(window.location.search).get('lang');
  if (query === 'vi' || query === 'en') return query;
  try {
    const saved = window.localStorage.getItem('resume-language');
    return saved === 'en' ? 'en' : 'vi';
  } catch {
    return 'vi';
  }
}

/**
 * Build the section heading with a consistent visual hierarchy.
 *
 * @param {string} label Visible section heading.
 * @param {string} glyph Decorative icon text.
 * @returns {string} Static HTML markup.
 */
function heading(label, glyph) {
  return '<div class="section-heading"><span class="symbol" aria-hidden="true">' + glyph + '</span><h2>' + label + '</h2></div>';
}

/**
 * Render all resume sections in a fixed two-page structure.
 *
 * @param {'vi'|'en'} lang Selected language.
 * @returns {void}
 */
function render(lang) {
  const t = CONTENT[lang];
  const contact = [
    ['✉', '<a href="mailto:' + PROFILE.email + '">' + PROFILE.email + '</a>'],
    ['☎', '<a href="tel:' + PROFILE.phoneHref + '">' + PROFILE.phone + '</a>'],
    ['⌖', t.location],
    ['⌘', '<a href="' + PROFILE.github + '" target="_blank" rel="noopener noreferrer">github.com/Thanhson99</a>'],
    ['in', '<a href="' + PROFILE.linkedin + '" target="_blank" rel="noopener noreferrer">linkedin.com/in/thanhson99</a>']
  ].map(function (item) {
    return '<div><span class="glyph" aria-hidden="true">' + item[0] + '</span><span>' + item[1] + '</span></div>';
  }).join('');

  const stats = t.stats.map(function (item, i) {
    return '<div class="stat"><span class="symbol" aria-hidden="true">' + ['◇','▤','⌘'][i] + '</span><div><strong>' + item[0] + '</strong><span>' + item[1] + '</span></div></div>';
  }).join('');

  const projects = t.projects.map(function (project, i) {
    return '<section class="project"><div class="project-title"><span class="num">' + String(i + 1).padStart(2,'0') + '</span><strong>' + project.name + '</strong><em>— ' + project.type + '</em></div><ul class="project-list">' + project.rows.map(function (point) {return '<li>' + point + '</li>';}).join('') + '</ul></section>';
  }).join('');

  const systems = t.shbSystems.map(function (system) {
    return '<section class="system"><div class="system-icon" aria-hidden="true">' + system.icon + '</div><div><h3>' + system.title + '<span>' + system.tag + '</span></h3><ul class="body">' + system.items.map(function (point) {return '<li>' + point + '</li>';}).join('') + '</ul></div></section>';
  }).join('');

  const expertise = t.expertise.map(function (item) {
    return '<div class="expert"><h4>' + item.name + '</h4><ul>' + item.items.map(function (v) {return '<li>' + v + '</li>';}).join('') + '</ul></div>';
  }).join('');

  document.getElementById('resume').innerHTML =
    '<article class="sheet page-one" aria-label="Page 1">' +
      '<header class="hero"><h1>' + PROFILE.name[lang] + '</h1><p class="role">Software Engineer</p><p class="tagline">' + t.tagline + '</p></header>' +
      '<div class="content"><aside class="side">' +
        '<div class="contact">' + contact + '</div>' +
        '<div class="statbox">' + stats + '</div>' +
        '<div class="side-title"><span class="symbol" aria-hidden="true">✧</span>' + t.skillsTitle + '</div>' +
        '<ul class="side-list">' + t.core.map(function (v) {return '<li>' + v + '</li>';}).join('') + '</ul>' +
        '<div class="side-title"><span class="symbol" aria-hidden="true">▦</span>' + t.techTitle + '</div>' +
        '<div class="chips">' + t.chips.map(function (v) {return '<span>' + v + '</span>';}).join('') + '</div>' +
      '</aside><div class="maincol">' +
        heading(t.summaryTitle, '♙') + '<p class="summary">' + t.summary + '</p>' +
        heading(t.workTitle, '▣') +
        '<div class="company"><div><p class="name">HOPEE Co., Ltd.</p><p class="role-line">' + t.hopeeRole + '</p></div><span class="date-chip">' + t.hopeePeriod + '</span></div>' +
        '<p class="company-blurb">' + t.hopeeIntro + '</p>' +
        projects +
      '</div></div><span class="page-number">01 / 02</span></article>' +
    '<article class="sheet page-two" aria-label="Page 2">' +
      '<div class="topline"><strong>' + PROFILE.name[lang] + '</strong><span>Software Engineer · 02 / 02</span></div>' +
      heading(t.previousTitle, '▣') +
      '<div class="company"><div><p class="name">SHB Finance</p><p class="role-line">' + t.shbRole + '</p></div><span class="date-chip">' + t.shbPeriod + '</span></div>' +
      '<p class="shb-intro">' + t.shbIntro + '</p>' +
      systems +
      heading(t.expertiseTitle,'◇') +
      '<div class="expertise">' + expertise + '</div>' +
      '<div class="education-grid">' +
        '<section>' + heading(t.educationTitle, '▤') + '<p class="block-title">' + t.education[0] + '</p><p>' + t.education[1] + '</p><p class="muted">' + t.education[2] + '</p></section>' +
        '<section>' + heading(t.languagesTitle, '◎') + '<p>' + t.languages.join('<br>') + '</p></section>' +
      '</div><span class="page-number">02 / 02</span></article>';

  document.documentElement.lang = lang;
  document.title = PROFILE.name[lang] + ' | Software Engineer';
  document.querySelector('[data-ui="download"]').textContent = t.download;
  document.querySelector('[data-ui="footnote"]').textContent = t.footnote;
  document.querySelector('[data-ui="title"]').textContent = lang === 'vi' ? 'Hồ sơ nghề nghiệp' : 'Professional Resume';
  document.querySelectorAll('[data-lang]').forEach(function (button) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
  try { window.localStorage.setItem('resume-language', lang); } catch { /* Private browsing fallback. */ }
}

document.querySelectorAll('[data-lang]').forEach(function (button) {
  button.addEventListener('click', function () { render(button.dataset.lang); });
});
document.getElementById('downloadPdf').addEventListener('click', function () { window.print(); });
render(initialLanguage());
