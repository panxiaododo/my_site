
// ==================== 1. 打字机效果 ====================
// 请在此处修改你的名字
const myName = "XXX"; 
const text = `你好，我是${myName}`;
const typingElement = document.getElementById('typingText');
let index = 0;

function typeWriter() {
    if (index < text.length) {
        typingElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 150); // 打字速度
    }
}
// 页面加载完成后启动打字机
window.onload = () => {
    typeWriter();
    updateClock(); // 初始化时钟
    loadVisitorCount(); // 初始化访客数
    loadLikeCount(); // 初始化点赞数
};

// ==================== 2. 平滑滚动 ====================
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 监听滚动事件，控制“回到顶部”按钮的显示
window.addEventListener('scroll', () => {
    const btn = document.getElementById('backToTop');
    if (window.scrollY > 300) {
        btn.classList.add('visible');
    } else {
        btn.classList.remove('visible');
    }
});

// ==================== 3. 深色/浅色模式切换 ====================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// 检查本地存储中是否有用户偏好
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '🌙' : '🌞';
}

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '🌙' : '🌞';
    localStorage.setItem('theme', newTheme); // 保存偏好
});

// ==================== 4. 标签弹窗简介 ====================
function showTagInfo(tag) {
    let msg = "";
    if (tag === '运动达人') msg = "我每周至少跑步3次，还擅长篮球哦！🏀";
    else if (tag === '旅行爱好者') msg = "我去过北京、上海和杭州，Next stop: 海边！🏖️";
    else if (tag === '科技迷') msg = "我正在学习Python和网页前端，酷吧？💻";
    alert(msg);
}

// ==================== 5. 技能条动画 ====================
function toggleSkillBar(btn) {
    const container = btn.nextElementSibling;
    if (container.style.display === 'block') {
        container.style.display = 'none';
    } else {
        container.style.display = 'block';
        // 稍微延迟以触发CSS过渡动画
        setTimeout(() => {
            const bars = container.querySelectorAll('.skill-progress');
            bars.forEach(bar => {
                bar.style.width = bar.getAttribute('data-width');
            });
        }, 50);
    }
}

// ==================== 6. 点赞功能 ====================
let likes = parseInt(localStorage.getItem('likes')) || 0;

function loadLikeCount() {
    document.getElementById('likeCount').textContent = likes;
    // 如果已经点赞过，更新按钮状态
    if (localStorage.getItem('hasLiked') === 'true') {
        const btn = document.getElementById('likeBtn');
        btn.classList.add('liked');
        btn.textContent = "谢谢你的鼓励！❤️";
        btn.disabled = true;
    }
}

function handleLike() {
    const btn = document.getElementById('likeBtn');
    if (!btn.classList.contains('liked')) {
        likes++;
        localStorage.setItem('likes', likes);
        localStorage.setItem('hasLiked', 'true');
        document.getElementById('likeCount').textContent = likes;
        btn.classList.add('liked');
        btn.textContent = "谢谢你的鼓励！❤️";
        btn.disabled = true;
    }
}

// ==================== 7. 趣味互动逻辑 ====================
function checkCompatibility(choice) {
    const results = {
        '运动': '太棒了！我们可以一起晨跑！默契度 100% 🏃‍♂️',
        '旅行': '好耶！下次旅行叫上我！默契度 95% 🎒',
        '科技': '极客伙伴！一起写代码吧！默契度 90% 🤖'
    };
    const resultEl = document.getElementById('compatibilityResult');
    resultEl.style.opacity = 0;
    setTimeout(() => {
        resultEl.textContent = results[choice];
        resultEl.style.opacity = 1;
    }, 200);
}

function generateLuckyColor() {
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#1A535C', '#FF9F1C'];
    const messages = ['今天充满活力！', '冷静思考会有好运！', '像阳光一样灿烂！', '沉稳带来成功！', '创意无限的一天！'];
    const randomIndex = Math.floor(Math.random() * colors.length);
    
    const box = document.getElementById('luckyColorBox');
    box.style.backgroundColor = colors[randomIndex];
    document.getElementById('luckyMessage').textContent = messages[randomIndex];
}

// ==================== 8. 留言板功能 ====================
function addComment() {
    const input = document.getElementById('commentInput');
    const text = input.value.trim();
    if (text) {
        const list = document.getElementById('commentsList');
        const newComment = document.createElement('div');
        newComment.className = 'comment-item';
        // 获取当前时间
        const time = new Date().toLocaleTimeString();
        newComment.innerHTML = `<strong>访客 (${time}):</strong> ${text}`;
        list.prepend(newComment); // 添加到列表最前面
        input.value = '';
        alert("收到！我会认真看的 😊");
    } else {
        alert("请先输入内容哦~");
    }
}

// ==================== 9. 实时时钟 ====================
function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleString('zh-CN', { 
        year: 'numeric', month: 'long', day: 'numeric', 
        hour: '2-digit', minute: '2-digit', second: '2-digit',
        hour12: false
    });
    document.getElementById('clock').textContent = timeString;
}
setInterval(updateClock, 1000);

// ==================== 10. 访问计数器 ====================
function loadVisitorCount() {
    let visitors = parseInt(localStorage.getItem('visitors')) || 0;
    // 每次刷新页面增加计数（简单模拟）
    visitors++;
    localStorage.setItem('visitors', visitors);
    document.getElementById('visitorCount').textContent = visitors;
}

// ==================== 11. 烟花粒子特效 ====================
document.addEventListener('click', (e) => {
    // 避免在按钮或输入框上点击时触发烟花，影响操作体验
    if (e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.tagName === 'INPUT') return;

    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffa500'];
    // 生成20个粒子
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        document.body.appendChild(particle);

        const size = Math.random() * 8 + 4;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // 设置初始位置为鼠标点击位置
        particle.style.left = `${e.pageX}px`;
        particle.style.top = `${e.pageY}px`;

        // 计算随机扩散方向
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 100 + 50; // 扩散距离
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.style.setProperty('--x', `${tx}px`);
        particle.style.setProperty('--y', `${ty}px`);

        // 动画结束后移除DOM元素，防止内存泄漏
        setTimeout(() => particle.remove(), 1000);
    }
});

// ==================== 12. 背景音乐模拟 (Web Audio API) ====================
// 注意：由于浏览器自动播放策略，必须由用户交互触发
let audioCtx;
let isPlaying = false;
const musicBtn = document.getElementById('musicBtn');
const musicStatus = document.getElementById('musicStatus');

musicBtn.addEventListener('click', () => {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (isPlaying) {
        // 暂停逻辑
        isPlaying = false;
        musicStatus.textContent = "点击播放背景音乐";
        musicBtn.style.opacity = "0.7";
    } else {
        // 播放逻辑：生成一个简单的正弦波音调作为演示
        isPlaying = true;
        musicStatus.textContent = "正在播放... (演示音效)";
        musicBtn.style.opacity = "1";
        
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // A4音高
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime); // 音量
        
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.5); // 响0.5秒后停止
        
        // 实际项目中，建议使用 <audio> 标签加载mp3文件
        console.log("音乐播放触发（演示模式）");
    }
});
