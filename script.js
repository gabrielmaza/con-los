'use strict';
document.addEventListener('DOMContentLoaded', () => {
    // Initialize UI elements
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile Menu Logic
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = !mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden');
            menuToggle.querySelector('.menu-icon').classList.toggle('hidden');
            menuToggle.querySelector('.close-icon').classList.toggle('hidden');
        });
    }

    // Fetch and Process Data
    fetch('data.json')
        .then(res => res.json())
        .then(data => {
            const stats = calculateMetrics(data.pages);
            renderStats(stats);
            renderTable(data.pages);
            renderGlossary();
            
            // Global function for filtering exposed to window
            window.renderTable = (sortBy) => {
                let sorted = [...data.pages];
                if (sortBy === 'clicks') sorted.sort((a, b) => b.clicks - a.clicks);
                if (sortBy === 'ctr') sorted.sort((a, b) => b.ctr - a.ctr);
                renderTableUI(sorted);
            };
        });

    function calculateMetrics(pages) {
        const totalClicks = pages.reduce((sum, p) => sum + p.clicks, 0);
        const totalImpressions = pages.reduce((sum, p) => sum + p.impressions, 0);
        const avgCtr = (totalClicks / totalImpressions) * 100;
        const avgPos = pages.reduce((sum, p) => sum + p.position, 0) / pages.length;

        return {
            totalClicks,
            totalImpressions,
            avgCtr: avgCtr.toFixed(2),
            avgPos: avgPos.toFixed(2)
        };
    }

    function renderStats(stats) {
        const container = document.getElementById('global-stats');
        const metrics = [
            { label: 'Total Clicks', value: stats.totalClicks, icon: 'mouse-pointer-2', color: 'text-blue-600' },
            { label: 'Impresiones', value: stats.totalImpressions.toLocaleString(), icon: 'eye', color: 'text-purple-600' },
            { label: 'CTR Promedio', value: stats.avgCtr + '%', icon: 'trending-up', color: 'text-[#f50000]' },
            { label: 'Posición Media', value: stats.avgPos, icon: 'bar-chart', color: 'text-emerald-600' }
        ];

        container.innerHTML = metrics.map(m => `
            <div class="metric-card bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div class="flex justify-between items-start mb-4">
                    <div class="p-2 bg-slate-50 rounded-lg">
                        <i data-lucide="${m.icon}" class="w-6 h-6 ${m.color}"></i>
                    </div>
                </div>
                <h3 class="text-slate-500 text-sm font-medium">${m.label}</h3>
                <p class="text-3xl font-bold text-slate-900 mt-1">${m.value}</p>
            </div>
        `).join('');
        
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function renderTableUI(pages) {
        const tbody = document.getElementById('pages-table-body');
        tbody.innerHTML = pages.map(p => `
            <tr class="border-b border-slate-100">
                <td class="p-4">
                    <div class="max-w-xs md:max-w-md truncate font-medium text-slate-700">
                        ${p.url.replace('https://docs.div.zone/docs/', '.../')}
                    </div>
                </td>
                <td class="p-4 text-center font-bold">${p.clicks}</td>
                <td class="p-4 text-center text-slate-500">${p.impressions}</td>
                <td class="p-4 text-center">
                    <span class="px-2 py-1 rounded text-xs font-bold ${p.ctr > 5 ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}">
                        ${p.ctr}%
                    </span>
                </td>
                <td class="p-4 text-center text-slate-600">${p.position}</td>
            </tr>
        `).join('');
    }

    function renderTable(pages) {
        renderTableUI(pages);
    }

    function renderGlossary() {
        const glossary = [
            {
                title: 'Impresiones',
                desc: 'Cuántas veces un usuario vio un enlace a tu sitio en los resultados de búsqueda. No requiere un clic.',
                icon: 'eye'
            },
            {
                title: 'CTR (Click-Through Rate)',
                desc: 'El porcentaje de impresiones que resultaron en un clic. Se calcula como (Clicks / Impresiones) x 100.',
                icon: 'percent'
            },
            {
                title: 'Posición Media',
                desc: 'El ranking promedio de tu página para las consultas. Un número menor (ej. 1.0) es mejor.',
                icon: 'award'
            }
        ];

        const container = document.getElementById('glossary');
        container.innerHTML = glossary.map(item => `
            <div class="glossary-card bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                <i data-lucide="${item.icon}" class="w-10 h-10 text-[#f50000] mb-4"></i>
                <h3 class="text-xl font-bold mb-3">${item.title}</h3>
                <p class="text-slate-600 leading-relaxed">${item.desc}</p>
            </div>
        `).join('');
        
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }
});