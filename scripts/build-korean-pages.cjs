// Korean copy supplied in the PozStar Pilot webpage decks dated 261211 and 261230.
// Keep the current English markup, assets, and installation data in sync.
const fs = require('node:fs');
const path = require('node:path');
const { decodeHTML, escapeText, escapeAttribute } = require('entities');
const root = path.resolve(__dirname, '..');
const copy = {
    'PozStar Pilot - Machine Guidance and Field Positioning': 'PozStar Pilot | 정밀 3D 레벨기 · 머신 가이던스',
    'Precision Machine Guidance. Simplified.': '정밀 3D 레벨기 | 머신 가이던스, 더 쉽고 간편하게.',
    'PozStar Pilot combines centimeter-level RTK GNSS positioning, intuitive guidance software, and wireless installation into one efficient workflow for construction and surveying professionals.': 'PozStar Pilot은 센티미터급 RTK GNSS 위치 측정 기술과 직관적인 소프트웨어, 무선 설치 시스템을 하나로 통합한 솔루션입니다. 건설 및 측량 현장에서 더욱 정밀하고 효율적인 작업을 경험할 수 있습니다.',
    'Watch Pilot Videos': '제품 영상 보기',
    'Watch Pilot Video': '제품 영상 보기',
    'View Case Studies': '설치 사례 보기',
    'View All Case Studies': '전체 설치 사례 보기',
    'See PozStar Pilot in action.': '현장에서 만나는 PozStar Pilot',
    'Explore real-world installations of PozStar Pilot across various excavator brands, models, and jobsite environments.': '다양한 굴착기 브랜드와 모델, 작업 환경에 적용된 PozStar Pilot의 실제 설치 사례를 확인해 보세요.',
    'View the PozStar Pilot installation on a DEVELON DX65MT-7K': '디벨론 DX65MT-7K의 PozStar Pilot 설치 사례 보기',
    'View the PozStar Pilot installation on a YANMAR VIO35': '얀마 VIO35의 PozStar Pilot 설치 사례 보기',
    'View the PozStar Pilot installation on a HYUNDAI HW155A': '현대 HW155A의 PozStar Pilot 설치 사례 보기',
    'View the PozStar Pilot installation on a VOLVO EW140E': '볼보 EW140E의 PozStar Pilot 설치 사례 보기',
    'Contact Sales': '제품 문의',
    'RTK Accuracy': 'RTK 정밀도',
    'Reliable centimeter-level positioning': '신뢰할 수 있는 센티미터급 위치 정확도',
    '100% Wireless': '100% 무선 시스템',
    'No cables or machine modifications': '케이블 연결 및 장비 구조 변경 없이 설치',
    'Real-Time Guidance': '실시간 굴착 작업',
    'Smooth, low-latency guidance': '지연 없는 실시간 굴착 작업 지원',
    '30-Minute Setup': '30분 설치',
    'Ready to work in 30 minutes': '설치 후 약 30분 만에 작업 시작',
    'Why PozStar Pilot?': 'PozStar Pilot을 선택하는 이유',
    'Four powerful differentiators. Maximum value.': '4가지 핵심 경쟁력으로 완성하는 작업의 차이',
    'A field-ready guidance system built for fast installation, reliable centimeter-level positioning, responsive real-time guidance, and maximum productivity': '간편한 설치, 신뢰할 수 있는 센티미터급 위치 정확도, 빠르고 정확한 실시간 굴착 작업 지원으로 현장 생산성을 높이는 솔루션입니다.',
    'No drilling, cables, or machine modification. Wireless GNSS and IMU make installation quick and clean.': '타공, 케이블 연결 및 장비 개조가 필요 없습니다. 무선 GNSS와 IMU 센서를 통해 빠르고 간편하게 설치할 수 있습니다.',
    'Centimeter Precision': '센티미터급 정밀도',
    'Advanced RTK GNSS delivers dependable centimeter-level positioning in challenging field conditions.': '고성능 RTK GNSS 기술을 통해 까다로운 작업 환경에서도 신뢰할 수 있는 센티미터급 위치 정확도를 제공합니다.',
    'Low-latency guidance gives operators smooth, responsive feedback for productive daily work.': '빠른 응답 속도와 부드러운 실시간 작업 안내를 통해 굴착기 운용자의 작업 효율을 높여줍니다.',
    'Ready in 30 Minutes': '30분 만에 작업 준비 완료',
    'Install, configure, and begin working in about 30 minutes to keep machine downtime to a minimum.': '약 30분 만에 설치와 설정을 마치고 바로 작업을 시작할 수 있어 장비 준비 시간을 줄이고 작업 효율을 높여줍니다.',
    'Centimeter-level accuracy with real-time 3D machine guidance': '센티미터급 정확도의 실시간 3D 레벨기 (머신 가이던스)',
    'Live operator guidance': '실시간 굴착 작업 안내',
    'Purpose-built field software': '현장 작업에 최적화된 전용 소프트웨어',
    'Fast deployment': '신속한 현장 도입',
    'Easy to demo. Easy to move. Ready to work.': '간편한 시연, 손쉬운 장비 이동, 신속한 작업 시작',
    'A compact, portable system designed for fast demonstrations, easy machine transfer, and field deployment in approximately 30 minutes.': '컴팩트한 휴대형 시스템으로 빠른 제품 시연과 간편한 장비 간 이동이 가능하며, 약 30분 만에 현장 작업을 시작할 수 있습니다.',
    'For Dealers': '판매점 및 유통업체',
    'Live Demo Ready': '간편한 현장 시연',
    'Ready to demonstrate in just 30 minutes': '약 30분 만에 시연 준비 완료',
    'Install and start working in about 30 minutes': '약 30분 만에 설치 및 작업 시작',
    'Ideal for Rental': '임대 사업에 최적화',
    'Perfect for demonstrations and short-term rental': '제품 시연 및 단기 임대에 적합',
    'One receiver.': '1대의 GNSS 수신기로',
    'Multiple Excavators': '여러 대의 굴착기에 활용',
    'Transfer the system between machines for maximum utilization.': '굴착기 간 시스템을 간편하게 이동하여 활용도를 극대화할 수 있습니다.',
    'For Contractors': '건설업체 및 장비 운용자',
    'Easy Transfer': '간편한 장비 이동',
    'Move between excavators in minutes': '몇 분 만에 다른 굴착기로 시스템 이동 가능',
    'Lower Investment': '초기 투자비용 절감',
    'One system for multiple excavators': '1대의 시스템으로 여러 대의 굴착기에 활용',
    'Maximum Utilization': '장비 활용도 극대화',
    'Increase equipment use and return on investment': '장비 가동률 및 투자수익률 향상',
    'Easy Installation': '간편한 설치',
    'No drilling or cables': '타공 및 케이블 연결 불필요',
    'Reliable and cable-free': '케이블이 없이 간편하게 설치',
    'From installation to work': '설치부터 작업까지',
    'Move in Minutes': '몇 분 내 장비 이동',
    'Fast machine transfer': '신속한 장비 간 이동',
    'One Receiver': '1대의 GNSS 수신기',
    'Two field applications': '굴착기 및 측량용으로 활용',
    'Applications': '활용 분야',
    'One receiver. Two applications.': '1개의 GNSS 수신기 | 굴착기 가이던스 + 측량',
    'Use the same GNSS receiver for machine guidance or precision surveying to maximize equipment utilization and reduce overall investment.': '1대의 GNSS 수신기를 3D 레벨기(머신 가이던스)와 정밀 측량에 활용하여 장비 활용도를 극대화하고 전체 투자비용을 절감할 수 있습니다.',
    'Excavator Guidance': '3D 레벨기(머신 가이던스)',
    'GNSS Receiver': 'GNSS 수신기',
    'Centimeter accuracy': '센티미터급 위치 정확도',
    'Multi-constellation': '다중 위성항법시스템 지원',
    'Rugged construction': '견고한 내구성',
    'Bluetooth and Wi-Fi': 'Bluetooth 및 Wi-Fi 지원',
    'Survey Rover': '측량용 GNSS 로버',
    'System Configuration': '시스템 구성',
    'Core components and optional modules.': '기본 구성품 및 선택 옵션',
    'A scalable system combining essential hardware with optional modules to match different machines, workflows, and project requirements.': '필수 하드웨어를 기본으로 제공하며, 사용 장비와 작업 환경, 프로젝트의 필요에 따라 추가 구성을 선택할 수 있는 확장형 시스템입니다.',
    'Core Components | 4 essential components': '기본 구성품 | 4가지 핵심 구성품',
    'PozStar P5': 'PozStar P5 EX',
    'Smart GNSS Receiver': '고성능 GNSS 수신기',
    'Excavator-grade IMU': '굴착기 작업에 최적화된 IMU',
    'Real-time bucket tracking': '실시간 버킷 위치 측정',
    'High-precision positioning': '고정밀 위치 측정',
    'Tablet & Bracket': '태블릿 및 거치대',
    'Machine Guidance Display': '3D 레벨기 작업 화면',
    'CAD drawing visualization': 'CAD 도면 시각화',
    'Optimized for construction': '건설 현장에 최적화',
    'Real-time CAD display': '실시간 CAD 도면 표시',
    'Wireless IMU Module': '무선 IMU 센서',
    'Solar Charging Technology': '태양광 충전 기술 적용',
    'Cable-free installation': '케이블 없는 무선 설치',
    'Minimal maintenance': '유지관리 최소화',
    'Solar-powered operation': '태양광 충전 방식',
    'Rugged Carrying Case': '전용 하드 케이스',
    'Impact-resistant construction': '충격에 강한 견고한 구조',
    'Dust and moisture protection': '먼지 및 습기 보호',
    'Convenient transport': '편리한 운반',
    'Custom foam interior': '맞춤형 내부 완충재',
    'Optional Modules | Expand your system': '추가 구성 옵션 | 측량 활용 확대',
    'Survey Rover Kit': '측량용 로버 키트',
    'Expand to precision survey': '정밀 측량까지 활용',
    'Survey rover conversion': '측량용 로버로 전환',
    'PozPad survey software': 'PozPad 측량 소프트웨어',
    'Stakeout and CAD workflows': '측설 및 CAD 기반 측량 작업',
    'Precision Base Station': '고정밀 GNSS 기준국',
    'Independent RTK coverage': '독립적인 RTK 작업 환경 구축',
    'Stable RTK corrections': '안정적인 RTK 보정정보 제공',
    'Reliable field performance': '신뢰할 수 있는 현장 성능',
    'Business Benefits': '도입 효과',
    'Maximize productivity and profitability.': '생산성과 수익성 극대화',
    'Reduce downtime, complete more work with greater accuracy, and improve project efficiency while maximizing your return on investment.': '장비의 작업 지연을 줄이고, 더욱 높은 정확도로 더 많은 작업을 수행하여 프로젝트 효율성과 투자수익률을 극대화할 수 있습니다.',
    'Precision': '정밀한 작업',
    'Consistent excavation quality': '균일한 굴착 품질',
    'Centimeter-level positioning': '센티미터급 위치 정확도',
    'Reduce rework and over-excavation': '재작업·불필요한 굴착 감소',
    'Consistent digging accuracy': '일관된 굴착 정확도 유지',
    'Productivity': '생산성 향상',
    'Complete projects faster': '공사 기간 단축',
    'Faster excavation workflow': '굴착 작업 효율 향상',
    'Reduced surveying time': '측량 작업 시간 단축',
    'Higher operator efficiency': '장비 운용 효율 향상',
    'Cost Efficiency': '비용 절감',
    'Reduce operating costs': '장비 운영비용 절감',
    'Lower fuel and material waste': '연료 및 자재 낭비 감소',
    'Less downtime': '장비 가동 중단 최소화',
    'Reduced labor requirements': '인력 투입 및 인건비 절감',
    'Flexibility': '폭넓은 활용성',
    'Adapt to any jobsite': '다양한 작업 현장에 대응',
    'Easy installation': '간편한 설치',
    'Quick machine transfer': '신속한 장비 간 이동',
    'Less surveying time': '측량 작업 시간 단축',
    'Less rework and material waste': '재작업 및 자재 낭비 감소',
    'Lower fuel consumption': '연료 소비 절감',
    'Higher equipment utilization': '장비 활용도 향상',
    'Faster installation and transfer': '설치 및 장비 이동 시간 단축',
    'See PozStar Pilot in motion.': 'PozStar Pilot, 현장에서 확인하다',
    'Watch precise positioning and machine guidance come together in real field operations.': '정밀한 위치 측정과 3D 레벨기(머신 가이던스)가 실제 건설 현장에서 어떻게 구현되는지 확인해 보세요.',
    'Open YouTube Channel': 'PozStar Pilot YouTube 채널',
    'Complete Solution': '통합 솔루션',
    'Everything working as one.': '모든 기술의 완벽한 통합',
    'PozStar Pilot brings together hardware, software, and wireless technology into one seamless workflow for machine guidance and surveying.': 'PozStar Pilot은 하드웨어, 소프트웨어, 무선 기술을 하나로 통합하여 3D 레벨기(머신 가이던스)와 정밀 측량을 아우르는 효율적인 현장 작업 환경을 제공합니다.',
    'Case Studies | PozStar Pilot': '설치 사례 | PozStar Pilot',
    'Case Studies': '설치 사례',
    'Home': '홈',
    'Smart GNSS RTK guidance with wireless IMU technology for precise bucket positioning and flexible excavator compatibility.': 'GNSS RTK와 무선 IMU 기술로 버킷 위치를 정밀하게 측정하며, 다양한 굴착기에 간편하게 적용할 수 있는 3D 레벨기(머신 가이던스) 시스템입니다.',
    'Key Features': '주요 특징',
    'Wireless GNSS and IMU for simple, hassle-free installation.': 'GNSS와 IMU가 무선으로 연결되어 복잡한 배선 없이 간편하게 설치.',
    'Real-time bucket guidance for precise and efficient excavation.': '버킷 위치의 실시간 확인으로 더욱 정밀하고 효율적인 굴착 작업',
    'Quick installation and setup to get you working in just 30 minutes.': '약 30분 만에 설치 및 설정을 완료하고 작업을 시작',
    'Centimeter-Level Accuracy': '센티미터급 정밀도',
    'RTK positioning for accurate bucket positioning and excavation.': 'RTK 위치 측정 기술을 통해 정확한 버킷 위치 확인 및 정밀 굴착 작업',
    'Browse by Category': '유형별 설치 사례',
    'Enable JavaScript to filter by category. All installations are shown below.': '유형별로 보려면 JavaScript를 활성화해 주세요. 아래에 전체 설치 사례가 표시됩니다.',
    'Latest Installations': '최신 설치 사례',
    'Newest first': '최신순',
    '3.5 Ton Class': '3.5톤급',
    '6 Ton Class': '6톤급',
    '16 Ton Class': '16톤급',
    '20 Ton Class': '20톤급',
    'Swing Boom': '스윙 붐',
    'Swing Arm': '스윙 암',
    'Rotate Link': '회전링크',
    'Tilt Rotator': '틸트로테이터',
    'Bucket Replacement': '버킷 교체',
    'Two Machines': '굴착기 2대 설치',
    'Three Machines': '굴착기 3대 설치',
    '2 YANMAR & 1 DEVELON': '얀마 2대 및 디벨론 1대',
    '2 VOLVO & 1 DEVELON': '볼보 2대 및 디벨론 1대',
    'No installations in this category yet. Choose another category or All Installations.': '이 유형의 설치 사례가 아직 없습니다. 다른 유형 또는 전체 설치 사례를 선택해 주세요.',
    'Breadcrumb': '현재 위치',
    'Close photo viewer': '사진 보기 닫기',
    'Previous photo': '이전 사진',
    'Next photo': '다음 사진',
    'Excavator using PozStar guidance': 'PozStar 가이던스를 사용하는 굴착기',
    'PozStar Pilot guidance display': 'PozStar Pilot 굴착 작업 안내 화면',
    'PozStar Pilot application interface': 'PozStar Pilot 전용 소프트웨어 화면',
    'One PozStar receiver used across multiple excavators': '여러 대의 굴착기에 활용하는 PozStar GNSS 수신기',
    'lower_investment': '초기 투자비용 절감',
    'Excavator guidance for level, trenching, slope, land grading, and field ridge work': '레벨, 터파기, 경사면, 정지 및 두둑 작업을 위한 굴착기 가이던스',
    'Survey rover for surveying, stakeout, topographic survey, CAD checks, and data collection': '측량, 측설, 지형 측량, CAD 검증 및 데이터 수집을 위한 GNSS 로버',
    'PozStar P5 receiver': 'PozStar P5 EX GNSS 수신기',
    'Tablet and bracket': '태블릿 및 거치대',
    'Wireless IMU module': '무선 IMU 센서',
    'Rugged carrying case': '전용 하드 케이스',
    'Survey rover kit': '측량용 로버 키트',
    'PozStar S5 base station': 'PozStar S5 GNSS 기준국'
};

function translate(value) {
    const normalized = decodeHTML(value).replace(/\s+/g, ' ').trim();
    if (copy[normalized]) return copy[normalized];
    if (normalized.includes(' · ') && normalized.split(' · ').every(part => copy[part])) {
        return normalized.split(' · ').map(part => copy[part]).join(' · ');
    }
    if (/\b(DEVELON|YANMAR|HYUNDAI|KOBELCO|VOLVO|DOOSAN)\b/.test(normalized)) {
        return normalized.replace(/\b(DEVELON|YANMAR|HYUNDAI|KOBELCO|VOLVO|DOOSAN)\b/g,
            brand => ({ DEVELON: '디벨론', YANMAR: '얀마', HYUNDAI: '현대', KOBELCO: '코벨코', VOLVO: '볼보', DOOSAN: '두산' })[brand])
            .replace(/ & /g, ' 및 ').replace(/ installation photos$/, ' 설치 사진')
            .replace(/ · Photo (\d+) of (\d+)$/, ' · 사진 $1 / $2').replace(/^Enlarge /, '확대 보기: ');
    }
    return null;
}

function buildPage(filename) {
    let html = fs.readFileSync(path.join(root, filename), 'utf8');
    html = html.replace('<html lang="en">', '<html lang="ko">');
    // Skip scripts and comments; translate text nodes while preserving the markup.
    html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<!--[\s\S]*?-->|>([^<>]+)</g, (match, text) => {
        if (!text) return match;
        const translated = translate(text);
        return translated ? '>' + text.match(/^\s*/)[0] + escapeText(translated) + text.match(/\s*$/)[0] + '<' : match;
    });
    html = html.replace(/\b(alt|aria-label|data-caption)="([^"]*)"/g, (match, name, value) => {
        const translated = translate(value);
        return translated ? `${name}="${escapeAttribute(translated)}"` : match;
    });
    html = html.replace(/\b(src|href|data-hls-src)="assets\//g, '$1="../assets/');
    html = html.replace(/\s*<link rel="(?:canonical|alternate)"[^>]*>/g, '');
    html = html.replace('</head>', `    <link rel="stylesheet" href="../assets/css/korean-pages.css">\n    <link rel="canonical" href="https://pozstar.com/Ko/${filename}">\n    <link rel="alternate" hreflang="en" href="https://pozstar.com/${filename}">\n    <link rel="alternate" hreflang="ko" href="https://pozstar.com/Ko/${filename}">\n</head>`);
    const description = filename === 'case-studies.html'
        ? 'PozStar Pilot 3D 레벨기 설치 사례를 굴착기 톤급, 작업 장치 및 장비 구성별로 확인해 보세요.'
        : '센티미터급 RTK GNSS, 무선 IMU 및 직관적인 소프트웨어를 통합한 PozStar Pilot 3D 레벨기(머신 가이던스)를 만나보세요.';
    html = html.replace(/(<meta name="description" content=")[^"]*/, '$1' + description);
    if (filename === 'pozstar-pilot.html') {
        // The differentiator uses a different Korean label from the hero in the deck.
        html = html.replace(/(<h3>)실시간 굴착 작업(<\/h3>)/, '$1실시간 3D 레벨링$2');
        // Preserve the reviewed Korean-only wording, layout, and localized artwork.
        html = html.replace('간편한 시연, 손쉬운 장비 이동, 신속한 작업 시작</h2>', '간편한 시연, 손쉬운 장비 이동, <br> 신속한 작업 시작</h2>');
        html = html.replace('<h3>30분 설치</h3>', '<h3>약 30분 설치</h3>');
        html = html.replace('<h3 style="font-size: 25px;"><span class="pilot-center-demo__eyebrow"', '<h3 style="font-size: 22px;"><span class="pilot-center-demo__eyebrow"');
        html = html.replace('assets/img/Pilot/p5_on_declon.png', 'assets/img/Pilot/p5_on_declon_kr.png');
        html = html.replace('assets/img/Pilot/Survey_rover.png', 'assets/img/Pilot/Survey_rover_kr.png');
    }
    fs.writeFileSync(path.join(root, 'Ko', filename), html);
}

function buildKoreanCaseStudies() { buildPage('case-studies.html'); }
module.exports = { buildKoreanCaseStudies };
if (require.main === module) {
    buildPage('pozstar-pilot.html');
    buildKoreanCaseStudies();
    console.log('Built Korean Pilot and case study pages.');
}
