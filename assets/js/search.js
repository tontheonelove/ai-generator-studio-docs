// ==================== SEARCH DATA ====================
const searchData = [
    // ===== Home =====
    { title: 'หน้าแรก', description: 'หน้าหลักของเอกสาร AI Generator Studio', url: 'index.html', category: 'เริ่มต้น' },

    // ===== Getting Started =====
    { title: 'Quick Start', description: 'เริ่มต้นใช้งานอย่างรวดเร็ว', url: 'getting-started.html', category: 'เริ่มต้น' },
    { title: 'การติดตั้ง Windows', description: 'รัน run_windows_only.bat', url: 'getting-started.html#installation', category: 'ติดตั้ง' },
    { title: 'การติดตั้ง Linux', description: 'รัน run_linux_only.sh', url: 'getting-started.html#installation', category: 'ติดตั้ง' },

        // ===== Configuration =====
    { title: 'Configuration', description: 'ตั้งค่า config.json และ ComfyUI', url: 'configuration.html', category: 'ตั้งค่า' },
    { title: 'config.json', description: 'ไฟล์ตั้งค่า path ของ ComfyUI', url: 'configuration.html#config-json', category: 'ตั้งค่า' },
    { title: 'ComfyUI Path', description: 'ตั้งค่า path input/output', url: 'configuration.html#comfyui-path', category: 'ตั้งค่า' },
    { title: 'ComfyUI Setup', description: 'ติดตั้งและรัน ComfyUI', url: 'configuration.html#comfyui-setup', category: 'ตั้งค่า' },
    { title: 'Workflow Setup', description: 'Load workflow เข้า ComfyUI', url: 'configuration.html#workflow-setup', category: 'ตั้งค่า' },
    { title: 'Custom Nodes', description: 'ติดตั้ง custom nodes ที่จำเป็น', url: 'configuration.html#custom-nodes', category: 'ตั้งค่า' },
    { title: 'Models Directory', description: 'ตำแหน่งวาง models ใน ComfyUI', url: 'configuration.html#models-directory', category: 'ตั้งค่า' },

    // ===== Features =====
    { title: 'ภาพรวมฟีเจอร์', description: 'ฟีเจอร์ทั้งหมดของ AI Generator Studio', url: 'features.html', category: 'ฟีเจอร์' },
    { title: 'Image Generation', description: 'สร้างรูปภาพ รองรับ 6 โมเดล + LoRA', url: 'features.html#image-tab', category: 'ฟีเจอร์' },
    { title: 'Z-Image Turbo', description: 'โมเดล Standard สำหรับ Gen รูป', url: 'features.html#image-tab', category: 'โมเดล' },
    { title: 'Flux 2 Klein-GGUF', description: 'โมเดล GGUF Quantized', url: 'features.html#image-tab', category: 'โมเดล' },
    { title: 'Qwen Image 2512-GGUF', description: 'โมเดล GGUF Quantized', url: 'features.html#image-tab', category: 'โมเดล' },
    { title: 'Wan2.2 Image', description: 'โมเดล Standard', url: 'features.html#image-tab', category: 'โมเดล' },
    { title: 'MeinaMix Anime', description: 'โมเดล Anime Style', url: 'features.html#image-tab', category: 'โมเดล' },
    { title: 'Surprise Me', description: 'สุ่ม Prompt อัตโนมัติ 15+ ตัวอย่าง', url: 'features.html#image-tab', category: 'ฟีเจอร์' },
    { title: 'LoRA Selector', description: 'เลือก LoRA ที่ตรงกับแต่ละ Model', url: 'features.html#image-tab', category: 'ฟีเจอร์' },
    { title: 'Video Generation', description: 'สร้างวิดีโอจากภาพ รองรับ Lipsync', url: 'features.html#video-tab', category: 'ฟีเจอร์' },
    { title: 'LTX Video 2.3', description: 'โมเดล Gen วิดีโอ', url: 'features.html#video-tab', category: 'โมเดล' },
    { title: 'LTX 2.3 Lipsync', description: 'โมเดล Lipsync วิดีโอจากเสียง', url: 'features.html#video-tab', category: 'โมเดล' },
    { title: 'Audio Generation', description: 'สร้างเพลงและดนตรี AceStep 1.5', url: 'features.html#audio-tab', category: 'ฟีเจอร์' },
    { title: 'AceStep 1.5 Audio', description: 'โมเดลสร้างเพลง รองรับทั้งเนื้อร้องและบรรเลง', url: 'features.html#audio-tab', category: 'โมเดล' },
    { title: 'Image Edit', description: 'แก้ไขรูปภาพ Face Swap + Edit', url: 'features.html#edit-tab', category: 'ฟีเจอร์' },
    { title: 'Flux Face Swap', description: 'สลับหน้าระหว่างรูป 2 รูป', url: 'features.html#edit-tab', category: 'โมเดล' },
    { title: 'Qwen Image Edit', description: 'แก้ไขรูปด้วย Prompt', url: 'features.html#edit-tab', category: 'โมเดล' },
    { title: 'Tools', description: 'เครื่องมือเสริม RTX Upscale', url: 'features.html#tools-tab', category: 'ฟีเจอร์' },
    { title: 'RTX Image Upscale', description: 'Upscale รูปเป็น 4K', url: 'features.html#tools-tab', category: 'โมเดล' },
    { title: 'RTX Video Upscale', description: 'Upscale วิดีโอเป็น 4K', url: 'features.html#tools-tab', category: 'โมเดล' },
    { title: 'Core Features', description: 'ระบบหลัก: Generation, Display, Gallery', url: 'features.html#core-features', category: 'ระบบ' },
    { title: 'Real-time Streaming (SSE)', description: 'เห็น Progress แบบ Live', url: 'features.html#core-features', category: 'ระบบ' },
    { title: 'Gallery System', description: 'ดูประวัติผลงานเก่า รองรับ PNG, MP4, MP3', url: 'features.html#core-features', category: 'ระบบ' },
    { title: 'UI/UX Features', description: 'Dark Theme, Glass-morphism, Animations', url: 'features.html#ui-ux', category: 'UI' },
    { title: 'Technical Stack', description: 'FastAPI, ComfyUI, TailwindCSS, SQLite', url: 'features.html#tech-stack', category: 'Tech' },

    // ===== API Reference =====
    { title: 'API Reference', description: 'เอกสาร REST API ทั้งหมด', url: 'api-reference.html', category: 'API' },
    { title: 'Upload APIs', description: 'POST /api/upload-image, video, audio', url: 'api-reference.html#upload-apis', category: 'API' },
    { title: 'POST /api/upload-image', description: 'อัปโหลดรูปภาพ', url: 'api-reference.html#upload-apis', category: 'API' },
    { title: 'POST /api/upload-video', description: 'อัปโหลดวิดีโอ', url: 'api-reference.html#upload-apis', category: 'API' },
    { title: 'POST /api/upload-audio', description: 'อัปโหลดไฟล์เสียง', url: 'api-reference.html#upload-apis', category: 'API' },
    { title: 'Generation APIs (SSE)', description: 'SSE Streaming สำหรับ Gen', url: 'api-reference.html#generation-apis', category: 'API' },
    { title: 'POST /api/generate-stream', description: 'Gen รูป/แก้ไขรูป (SSE)', url: 'api-reference.html#generation-apis', category: 'API' },
    { title: 'POST /api/generate-video-stream', description: 'Gen วิดีโอ (SSE)', url: 'api-reference.html#generation-apis', category: 'API' },
    { title: 'POST /api/generate-audio-stream', description: 'Gen เพลง (SSE)', url: 'api-reference.html#generation-apis', category: 'API' },
    { title: 'POST /api/tools-stream', description: 'Upscale รูป/วิดีโอ (SSE)', url: 'api-reference.html#generation-apis', category: 'API' },
    { title: 'Utility APIs', description: 'GET /api/status, history, version', url: 'api-reference.html#utility-apis', category: 'API' },
    { title: 'GET /api/status', description: 'เช็คสถานะระบบ', url: 'api-reference.html#utility-apis', category: 'API' },
    { title: 'GET /api/history', description: 'ดึงประวัติผลงาน', url: 'api-reference.html#utility-apis', category: 'API' },
    { title: 'GET /api/version', description: 'เช็คเวอร์ชัน', url: 'api-reference.html#utility-apis', category: 'API' },
    { title: 'POST /api/cancel', description: 'ยกเลิกการ Gen', url: 'api-reference.html#utility-apis', category: 'API' },

    // ===== Changelog =====
    { title: 'Version History', description: 'ประวัติเวอร์ชัน v1.0, v1.5, v3.0', url: 'changelog.html', category: 'ช่วยเหลือ' },
    { title: 'Version 3.0', description: 'เพิ่ม Audio, Tools, Lipsync (2 มิ.ย. 2569)', url: 'changelog.html', category: 'Version' },
    { title: 'Version 1.5', description: 'เพิ่ม Video Generation, Edit Tab (27 พ.ค. 2569)', url: 'changelog.html', category: 'Version' },
    { title: 'Version 1.0', description: 'Initial Release: Image Gen, LoRA, Gallery', url: 'changelog.html', category: 'Version' },
];

// ==================== AUTO-CREATE SEARCH MODAL ====================
function createSearchModal() {
    // ถ้ามีอยู่แล้ว ไม่ต้องสร้าง
    if (document.getElementById('search-modal')) {
        return {
            modal: document.getElementById('search-modal'),
            overlay: document.getElementById('search-overlay'),
            input: document.getElementById('modal-search-input'),
            results: document.getElementById('search-results')
        };
    }

    // 🎯 FIX: ใช้ flex + justify-center แทน mx-auto ที่ conflict
    const modalHTML = `
        <div id="search-modal" class="fixed inset-0 z-[100] hidden">
            <!-- Overlay -->
            <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" id="search-overlay"></div>
            
            <!-- Modal Container - ใช้ flex center -->
            <div class="relative z-10 flex items-start justify-center min-h-screen pt-20 px-4 pointer-events-none">
                <div class="w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden pointer-events-auto">
                    <!-- Search Input -->
                    <div class="flex items-center px-4 border-b border-gray-200 dark:border-gray-700">
                        <i class="fas fa-search text-gray-400"></i>
                        <input type="text" id="modal-search-input" placeholder="พิมพ์เพื่อค้นหา..."
                            class="flex-1 px-4 py-4 bg-transparent text-sm focus:outline-none text-gray-900 dark:text-gray-100" autofocus>
                        <kbd class="px-2 py-1 text-xs font-medium text-gray-400 bg-gray-100 dark:bg-gray-800 rounded">ESC</kbd>
                    </div>
                    <!-- Results -->
                    <div id="search-results" class="max-h-96 overflow-y-auto p-2">
                        <div class="p-8 text-center text-gray-400">
                            <i class="fas fa-search text-3xl mb-3"></i>
                            <p>เริ่มพิมพ์เพื่อค้นหาเอกสาร</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // เพิ่มเข้า body
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    return {
        modal: document.getElementById('search-modal'),
        overlay: document.getElementById('search-overlay'),
        input: document.getElementById('modal-search-input'),
        results: document.getElementById('search-results')
    };
}

// ==================== SEARCH MODAL LOGIC ====================
document.addEventListener('DOMContentLoaded', () => {
    const headerSearchInput = document.getElementById('search-input');
    
    if (!headerSearchInput) return;

    // สร้าง modal (ถ้ายังไม่มี)
    const { modal, overlay, input: modalSearchInput, results: searchResults } = createSearchModal();

    // เปิด modal เมื่อกดที่ช่อง search ใน header
    headerSearchInput.addEventListener('focus', (e) => {
        e.target.blur();
        modal.classList.remove('hidden');
        setTimeout(() => modalSearchInput?.focus(), 100);
    });

    // ปิด modal เมื่อกดที่ overlay
    if (overlay) {
        overlay.addEventListener('click', () => {
            closeModal(modal, modalSearchInput, searchResults);
        });
    }

    // ค้นหาแบบ real-time
    if (modalSearchInput) {
        modalSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            
            if (query.length === 0) {
                resetSearchResults(searchResults);
                return;
            }

            const results = searchData.filter(item =>
                item.title.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query)
            );

            if (results.length === 0) {
                searchResults.innerHTML = `
                    <div class="p-8 text-center text-gray-400">
                        <i class="fas fa-search-minus text-3xl mb-3"></i>
                        <p>ไม่พบผลลัพธ์สำหรับ "${escapeHtml(e.target.value)}"</p>
                    </div>
                `;
                return;
            }

            // จัดกลุ่มตาม category
            const grouped = {};
            results.forEach(item => {
                if (!grouped[item.category]) grouped[item.category] = [];
                grouped[item.category].push(item);
            });

            let html = '';
            for (const [category, items] of Object.entries(grouped)) {
                html += `<div class="px-3 pt-3 pb-1">
                    <span class="text-xs font-semibold text-gray-400 uppercase">${category}</span>
                </div>`;
                items.forEach(item => {
                    const highlightedTitle = highlightMatch(item.title, query);
                    const highlightedDesc = highlightMatch(item.description, query);
                    html += `
                        <a href="${item.url}" class="flex items-start gap-3 px-3 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition group">
                            <i class="fas fa-file-alt text-gray-300 dark:text-gray-600 mt-1 group-hover:text-blue-500 transition"></i>
                            <div class="flex-1 min-w-0">
                                <div class="text-sm font-medium text-gray-900 dark:text-gray-200">${highlightedTitle}</div>
                                <div class="text-xs text-gray-500 dark:text-gray-400 truncate">${highlightedDesc}</div>
                            </div>
                            <i class="fas fa-arrow-right text-gray-300 dark:text-gray-600 opacity-0 group-hover:opacity-100 transition mt-1"></i>
                        </a>
                    `;
                });
            }

            searchResults.innerHTML = html;
        });

        // Enter เพื่อไปที่ผลลัพธ์แรก
        modalSearchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const firstResult = searchResults.querySelector('a');
                if (firstResult) {
                    window.location.href = firstResult.href;
                }
            }
        });
    }

    // Keyboard shortcut: Ctrl+K
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            modal.classList.toggle('hidden');
            if (!modal.classList.contains('hidden')) {
                modalSearchInput?.focus();
            } else {
                closeModal(modal, modalSearchInput, searchResults);
            }
        }

        if (e.key === 'Escape') {
            closeModal(modal, modalSearchInput, searchResults);
        }
    });
});

// ==================== HELPER FUNCTIONS ====================
function closeModal(modal, input, results) {
    if (modal) modal.classList.add('hidden');
    if (input) input.value = '';
    resetSearchResults(results);
}

function resetSearchResults(resultsElement) {
    if (resultsElement) {
        resultsElement.innerHTML = `
            <div class="p-8 text-center text-gray-400">
                <i class="fas fa-search text-3xl mb-3"></i>
                <p>เริ่มพิมพ์เพื่อค้นหาเอกสาร</p>
            </div>
        `;
    }
}

function highlightMatch(text, query) {
    if (!query) return escapeHtml(text);
    const regex = new RegExp(`(${escapeRegex(query)})`, 'gi');
    return escapeHtml(text).replace(regex, '<mark>$1</mark>');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}