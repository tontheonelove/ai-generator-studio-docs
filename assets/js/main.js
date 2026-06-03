// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSidebar();
    initTabs();
    initCodeBlocks();
    initTableOfContents();
    initScrollSpy();
    initKeyboardShortcuts();
    initSmoothScroll();

    // Initialize highlight.js
    if (typeof hljs !== 'undefined') {
        hljs.highlightAll();
    }
});

// ==================== THEME TOGGLE ====================
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    }

    themeToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });
}

// ==================== SIDEBAR ====================
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggle = document.getElementById('sidebar-toggle');
    if (!sidebar || !toggle) return;

    // Toggle sidebar on mobile
    toggle.addEventListener('click', () => {
        sidebar.classList.toggle('-translate-x-full');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth < 1024 &&
            !sidebar.contains(e.target) &&
            !toggle.contains(e.target) &&
            !sidebar.classList.contains('-translate-x-full')) {
            sidebar.classList.add('-translate-x-full');
        }
    });

    // Close sidebar on link click (mobile)
    sidebar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 1024) {
                sidebar.classList.add('-translate-x-full');
            }
        });
    });
}

// ==================== TABS ====================
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    if (tabBtns.length === 0) return;

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;

            // Remove active from all tabs in same group
            const parent = btn.closest('.mb-4') || btn.parentElement;
            parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Show/hide tab content
            const container = parent.parentElement;
            container.querySelectorAll('.tab-content').forEach(content => {
                content.classList.add('hidden');
            });

            const targetContent = document.getElementById(`tab-${tabId}`);
            if (targetContent) {
                targetContent.classList.remove('hidden');
            }
        });
    });
}

// ==================== CODE BLOCKS ====================
function initCodeBlocks() {
    // Copy button functionality
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const codeBlock = btn.closest('.code-block');
            const code = codeBlock.querySelector('code').textContent;

            try {
                await navigator.clipboard.writeText(code);
                btn.classList.add('copied');
                const originalHTML = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i> Copied!';

                setTimeout(() => {
                    btn.classList.remove('copied');
                    btn.innerHTML = originalHTML;
                }, 2000);
            } catch (err) {
                console.error('Failed to copy:', err);
            }
        });
    });
}

// ==================== TABLE OF CONTENTS ====================
function initTableOfContents() {
    const toc = document.getElementById('toc');
    if (!toc) return;

    const main = document.querySelector('main');
    const headings = main.querySelectorAll('h2, h3');

    if (headings.length === 0) {
        toc.innerHTML = '<p class="text-gray-400 text-xs">ไม่มีหัวข้อ</p>';
        return;
    }

    let html = '';
    headings.forEach((heading, index) => {
        // Add ID if not exists
        if (!heading.id) {
            heading.id = `heading-${index}`;
        }

        const isSub = heading.tagName === 'H3';
        const icon = heading.querySelector('i')?.className || '';
        const text = heading.textContent.trim();

        html += `<a href="#${heading.id}" class="${isSub ? 'sub' : ''}" data-target="${heading.id}">
            ${text}
        </a>`;
    });

    toc.innerHTML = html;
}

// ==================== SCROLL SPY ====================
function initScrollSpy() {
    const toc = document.getElementById('toc');
    if (!toc) return;

    const headings = document.querySelectorAll('main h2, main h3');
    const tocLinks = toc.querySelectorAll('a');

    if (headings.length === 0 || tocLinks.length === 0) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    tocLinks.forEach(link => link.classList.remove('active'));
                    const activeLink = toc.querySelector(`a[data-target="${entry.target.id}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        },
        {
            rootMargin: '-80px 0px -80% 0px',
            threshold: 0
        }
    );

    headings.forEach(heading => observer.observe(heading));
}

// ==================== KEYBOARD SHORTCUTS ====================
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl+K or Cmd+K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchModal = document.getElementById('search-modal');
            if (searchModal) {
                searchModal.classList.toggle('hidden');
                if (!searchModal.classList.contains('hidden')) {
                    document.getElementById('modal-search-input')?.focus();
                }
            }
        }

        // Escape to close modals
        if (e.key === 'Escape') {
            document.getElementById('search-modal')?.classList.add('hidden');
        }
    });
}

// ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Add a copy button to any code block
 */
function addCopyButton(codeElement) {
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block';
    codeElement.parentNode.insertBefore(wrapper, codeElement);
    wrapper.appendChild(codeElement);

    const header = document.createElement('div');
    header.className = 'flex items-center justify-between px-4 py-2 bg-gray-800 rounded-t-xl border-b border-gray-700';
    header.innerHTML = `
        <span class="text-xs text-gray-400 font-mono">code</span>
        <button class="copy-btn text-xs text-gray-400 hover:text-white transition flex items-center gap-1">
            <i class="fas fa-copy"></i> Copy
        </button>
    `;
    wrapper.insertBefore(header, codeElement);
}

/**
 * Create a callout box
 */
function createCallout(type, title, message) {
    const icons = {
        info: 'fa-info-circle',
        tip: 'fa-lightbulb',
        warning: 'fa-exclamation-triangle',
        danger: 'fa-skull-crossbones'
    };

    return `
        <div class="callout callout-${type} mb-4">
            <div class="flex items-start gap-3">
                <i class="fas ${icons[type]} text-${type === 'info' ? 'blue' : type === 'tip' ? 'green' : type === 'warning' ? 'yellow' : 'red'}-500 mt-0.5"></i>
                <div>
                    <h4 class="font-semibold mb-1">${title}</h4>
                    <p class="text-sm">${message}</p>
                </div>
            </div>
        </div>
    `;
}