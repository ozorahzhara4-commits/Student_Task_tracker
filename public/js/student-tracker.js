(() => {
    'use strict';

    const STORAGE_KEY = 'campusmate.student-tracker.v1';
    const statusLabels = { todo: 'Belum dimulai', progress: 'Dikerjakan', done: 'Selesai' };
    const statusColumns = [
        { id: 'todo', title: 'Belum dimulai', className: 'column-todo' },
        { id: 'progress', title: 'Sedang dikerjakan', className: 'column-progress' },
        { id: 'done', title: 'Selesai', className: 'column-done' },
    ];
    const priorityLabels = { high: 'Tinggi', medium: 'Sedang', low: 'Rendah' };
    const viewTitles = { dashboard: 'Ringkasan', board: 'Papan tugas', planner: 'Planner kuliah', research: 'Ruang riset' };
    const today = new Date();
    let currentView = 'dashboard';
    let searchQuery = '';
    let weekOffset = 0;
    let toastTimer;

    const dateKey = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const dateAfter = (days) => {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return dateKey(date);
    };

    const newId = () => (window.crypto && window.crypto.randomUUID
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

    const createSampleTasks = () => [
        {
            id: newId(),
            title: 'Susun ringkasan bacaan mingguan',
            course: 'Metodologi Penelitian',
            dueDate: dateAfter(1),
            priority: 'high',
            status: 'todo',
            description: 'Baca materi dan catat tiga ide utama dengan kata-katamu sendiri.',
            createdAt: Date.now() - 3000,
            sample: true,
        },
        {
            id: newId(),
            title: 'Latihan soal limit dan turunan',
            course: 'Kalkulus',
            dueDate: dateAfter(3),
            priority: 'medium',
            status: 'progress',
            description: 'Kerjakan soal latihan 1 sampai 8, lalu tandai bagian yang masih membingungkan.',
            createdAt: Date.now() - 2000,
            sample: true,
        },
        {
            id: newId(),
            title: 'Buat outline presentasi kelompok',
            course: 'Komunikasi',
            dueDate: dateAfter(5),
            priority: 'low',
            status: 'todo',
            description: '',
            createdAt: Date.now() - 1000,
            sample: true,
        },
        {
            id: newId(),
            title: 'Tulis refleksi materi pertemuan 8',
            course: 'Pancasila',
            dueDate: dateAfter(-1),
            priority: 'low',
            status: 'done',
            description: '',
            createdAt: Date.now(),
            sample: true,
        },
    ];

    const loadState = () => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === null) {
                return { tasks: createSampleTasks(), research: [] };
            }

            const parsed = JSON.parse(saved);
            if (!parsed || !Array.isArray(parsed.tasks) || !Array.isArray(parsed.research)) {
                throw new Error('Format penyimpanan tidak sesuai.');
            }

            return { tasks: parsed.tasks, research: parsed.research };
        } catch (error) {
            console.error('Data Campusmate tidak dapat dibaca:', error);
            return { tasks: [], research: [], storageError: true };
        }
    };

    const state = loadState();

    const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    })[character]);

    const toLocalDate = (value) => {
        const [year, month, day] = value.split('-').map(Number);
        return new Date(year, month - 1, day);
    };

    const formatDate = (value, options = { day: 'numeric', month: 'short' }) => {
        if (!value) return 'Tanpa tanggal';
        return new Intl.DateTimeFormat('id-ID', options).format(toLocalDate(value));
    };

    const startOfWeek = (date) => {
        const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const offset = (monday.getDay() + 6) % 7;
        monday.setDate(monday.getDate() - offset);
        return monday;
    };

    const persist = () => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                tasks: state.tasks,
                research: state.research,
            }));
        } catch (error) {
            console.error('Perubahan Campusmate gagal disimpan:', error);
            throw new Error('Perubahan belum tersimpan. Periksa ruang penyimpanan browser.');
        }
    };

    const showToast = (message, isError = false) => {
        const region = document.getElementById('toast-region');
        const toast = document.createElement('div');
        toast.className = `toast${isError ? ' error' : ''}`;
        toast.textContent = message;
        region.append(toast);
        window.setTimeout(() => toast.remove(), 3400);
    };

    const safeUrl = (rawUrl) => {
        if (!rawUrl) return '';
        try {
            const url = new URL(rawUrl);
            return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
        } catch {
            return '';
        }
    };

    const priorityRank = { high: 0, medium: 1, low: 2 };
    const unfinishedTasks = () => state.tasks.filter((task) => task.status !== 'done');
    const taskIsOverdue = (task) => task.status !== 'done' && task.dueDate < dateKey(new Date());

    const suggestedTask = () => unfinishedTasks().sort((first, second) => {
        const firstDue = first.dueDate || '9999-12-31';
        const secondDue = second.dueDate || '9999-12-31';
        return Number(taskIsOverdue(second)) - Number(taskIsOverdue(first))
            || priorityRank[first.priority] - priorityRank[second.priority]
            || firstDue.localeCompare(secondDue);
    })[0];

    const renderDashboard = () => {
        const active = unfinishedTasks();
        const todayKey = dateKey(new Date());
        const endOfWeek = new Date();
        endOfWeek.setDate(endOfWeek.getDate() + (7 - ((endOfWeek.getDay() + 6) % 7)) - 1);
        const weekEndKey = dateKey(endOfWeek);
        const completed = state.tasks.filter((task) => task.status === 'done').length;
        const dueThisWeek = active.filter((task) => task.dueDate && task.dueDate >= todayKey && task.dueDate <= weekEndKey).length;

        document.getElementById('stat-total').textContent = state.tasks.length;
        document.getElementById('stat-progress').textContent = state.tasks.filter((task) => task.status === 'progress').length;
        document.getElementById('stat-done').textContent = completed;
        document.getElementById('stat-week').textContent = dueThisWeek;
        document.getElementById('nav-task-count').textContent = active.length;
        document.getElementById('completion-note').textContent = completed
            ? `${completed} langkah sudah kamu selesaikan.`
            : 'Satu langkah lebih dekat.';
        document.getElementById('today-label').textContent = new Intl.DateTimeFormat('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
        }).format(new Date()).toLocaleUpperCase('id-ID');

        const upcoming = active
            .filter((task) => task.dueDate)
            .sort((first, second) => first.dueDate.localeCompare(second.dueDate))
            .slice(0, 4);
        document.getElementById('upcoming-list').innerHTML = upcoming.length
            ? upcoming.map((task) => {
                const due = toLocalDate(task.dueDate);
                const day = new Intl.DateTimeFormat('id-ID', { day: 'numeric' }).format(due);
                const weekday = new Intl.DateTimeFormat('id-ID', { weekday: 'short' }).format(due);
                return `<article class="upcoming-item">
                    <span class="upcoming-date"><b>${day}</b><small>${escapeHtml(weekday)}</small></span>
                    <span class="upcoming-copy"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(task.course || 'Mata kuliah belum diisi')}</small></span>
                    <span class="priority-pill priority-${escapeHtml(task.priority)}">${priorityLabels[task.priority] || 'Sedang'}</span>
                </article>`;
            }).join('')
            : '<div class="empty-state"><strong>Belum ada tenggat mendatang.</strong>Tambahkan tugas untuk mulai menyusun rencana.</div>';

        const focus = suggestedTask();
        document.getElementById('assistant-suggestion').innerHTML = focus
            ? `<div class="focus-suggestion"><strong>Langkah berikutnya</strong><p>${taskIsOverdue(focus) ? 'Tugas ini melewati tenggat. Coba pecah menjadi langkah kecil:' : `Prioritas ${priorityLabels[focus.priority]?.toLowerCase() || 'sedang'} dengan tenggat ${formatDate(focus.dueDate)}:`} <b>${escapeHtml(focus.title)}</b></p><button type="button" data-action="focus-task" data-id="${escapeHtml(focus.id)}">${focus.status === 'progress' ? 'Lanjutkan tugas' : 'Mulai tugas'} →</button></div>`
            : '<div class="empty-state"><strong>Ruang untuk tugas berikutnya.</strong>Semua tugasmu selesai. Nikmati jeda sejenak atau tambahkan rencana baru.</div>';

        const recent = [...state.tasks].sort((first, second) => (second.createdAt || 0) - (first.createdAt || 0)).slice(0, 3);
        document.getElementById('recent-list').innerHTML = recent.length
            ? recent.map((task) => `<article class="recent-card">
                <div class="recent-card-top"><span class="course-chip">${escapeHtml(task.course || 'Tanpa mata kuliah')}${task.sample ? ' · Contoh' : ''}</span><span class="priority-pill priority-${escapeHtml(task.priority)}">${priorityLabels[task.priority] || 'Sedang'}</span></div>
                <h3>${escapeHtml(task.title)}</h3>
                <div class="recent-card-bottom"><span>${task.dueDate ? `Tenggat ${formatDate(task.dueDate)}` : 'Tanpa tenggat'}</span><span class="recent-status"><i class="status-dot ${escapeHtml(task.status)}"></i>${statusLabels[task.status] || 'Belum dimulai'}</span></div>
            </article>`).join('')
            : '<div class="empty-state"><strong>Belum ada aktivitas.</strong>Tugas yang kamu tambahkan akan muncul di sini.</div>';
    };

    const matchesSearch = (task) => {
        if (!searchQuery) return true;
        const searchable = [task.title, task.course, task.description].join(' ').toLocaleLowerCase('id-ID');
        return searchable.includes(searchQuery.toLocaleLowerCase('id-ID'));
    };

    const renderBoard = () => {
        const selectedCourse = document.getElementById('course-filter').value;
        const sortMethod = document.getElementById('sort-filter').value;
        const courses = [...new Set(state.tasks.map((task) => task.course.trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id'));
        const courseSelect = document.getElementById('course-filter');
        const previousCourse = courseSelect.value;
        courseSelect.innerHTML = '<option value="">Semua mata kuliah</option>'
            + courses.map((course) => `<option value="${escapeHtml(course)}">${escapeHtml(course)}</option>`).join('');
        courseSelect.value = courses.includes(previousCourse) ? previousCourse : '';

        const visibleTasks = state.tasks.filter((task) => matchesSearch(task) && (!courseSelect.value || task.course === courseSelect.value));
        visibleTasks.sort((first, second) => {
            if (sortMethod === 'priority') return priorityRank[first.priority] - priorityRank[second.priority] || first.dueDate.localeCompare(second.dueDate);
            if (sortMethod === 'created') return (second.createdAt || 0) - (first.createdAt || 0);
            return (first.dueDate || '9999-12-31').localeCompare(second.dueDate || '9999-12-31');
        });
        document.getElementById('board-count').textContent = `${visibleTasks.length} ${visibleTasks.length === 1 ? 'tugas' : 'tugas'}${searchQuery ? ` · hasil untuk “${searchQuery}”` : ''}`;

        document.getElementById('board-columns').innerHTML = statusColumns.map((column) => {
            const tasks = visibleTasks.filter((task) => task.status === column.id);
            return `<section class="board-column ${column.className}" data-drop-status="${column.id}">
                <div class="column-heading"><i class="column-indicator"></i><strong>${column.title}</strong><span class="column-count">${tasks.length}</span><button class="column-add" data-action="new-task" aria-label="Tambah tugas">+</button></div>
                <div class="column-cards">${tasks.length ? tasks.map(renderTaskCard).join('') : `<div class="column-empty">${searchQuery ? 'Tidak ada tugas yang cocok.' : 'Tugas akan muncul di sini.'}</div>`}</div>
            </section>`;
        }).join('');
    };

    const renderTaskCard = (task) => {
        const overdue = taskIsOverdue(task);
        return `<article class="task-card" draggable="true" data-task-card data-id="${escapeHtml(task.id)}">
            <div class="task-card-head"><span class="course-chip">${escapeHtml(task.course || 'Tanpa mata kuliah')}${task.sample ? ' · Contoh' : ''}</span>
                <span class="task-actions"><button class="card-action" data-action="edit-task" data-id="${escapeHtml(task.id)}" aria-label="Edit ${escapeHtml(task.title)}"><svg viewBox="0 0 24 24"><path d="m14 5 5 5M4 20l4.5-.8L19 8.7a2.1 2.1 0 0 0-3-3L5.5 16.2z"/></svg></button><button class="card-action" data-action="delete-task" data-id="${escapeHtml(task.id)}" aria-label="Hapus ${escapeHtml(task.title)}">×</button></span>
            </div>
            <h3>${escapeHtml(task.title)}</h3>
            ${task.description ? `<p class="task-card-description">${escapeHtml(task.description)}</p>` : ''}
            <div class="task-card-meta"><span class="task-due${overdue ? ' overdue' : ''}"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M16 3v4M8 3v4M3.5 10h17"/></svg>${overdue ? 'Lewat · ' : ''}${formatDate(task.dueDate)}</span>
                <select data-action="change-status" data-id="${escapeHtml(task.id)}" aria-label="Status ${escapeHtml(task.title)}">${statusColumns.map((status) => `<option value="${status.id}"${task.status === status.id ? ' selected' : ''}>${statusLabels[status.id]}</option>`).join('')}</select>
            </div>
            <span class="priority-pill priority-${escapeHtml(task.priority)}">${priorityLabels[task.priority] || 'Sedang'}</span>
        </article>`;
    };

    const renderPlanner = () => {
        const start = startOfWeek(new Date());
        start.setDate(start.getDate() + (weekOffset * 7));
        const end = new Date(start);
        end.setDate(end.getDate() + 6);
        const localeMonth = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' });
        document.getElementById('calendar-month').textContent = localeMonth.format(start);
        document.getElementById('calendar-range').textContent = `${formatDate(dateKey(start), { day: 'numeric', month: 'short' })} – ${formatDate(dateKey(end), { day: 'numeric', month: 'short', year: 'numeric' })}`;

        const planTasks = state.tasks.filter((task) => task.dueDate && task.status !== 'done')
            .sort((first, second) => first.dueDate.localeCompare(second.dueDate));
        const overdueCount = planTasks.filter(taskIsOverdue).length;
        const suggestion = suggestedTask();
        document.getElementById('planner-headline').textContent = suggestion
            ? `Fokus berikutnya: ${suggestion.title}`
            : 'Satu minggu, satu langkah pada satu waktu.';
        document.getElementById('planner-subtitle').textContent = planTasks.length
            ? `${planTasks.length} tugas memiliki tenggat${overdueCount ? ` · ${overdueCount} perlu perhatian` : ''}. Urutkan langkahmu sesuai waktu dan prioritas.`
            : 'Tugas dengan tenggat akan muncul di kalender mingguanmu.';

        const dayNames = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
        document.getElementById('week-grid').innerHTML = dayNames.map((day, index) => {
            const date = new Date(start);
            date.setDate(date.getDate() + index);
            const key = dateKey(date);
            const isToday = key === dateKey(new Date());
            const tasks = state.tasks.filter((task) => task.dueDate === key);
            return `<article class="week-day${isToday ? ' is-today' : ''}${index > 4 ? ' is-weekend' : ''}">
                <div class="week-day-head"><span class="week-day-name">${day}</span><span class="week-day-number">${date.getDate()}</span></div>
                <div class="week-day-items">${tasks.length ? tasks.map((task) => `<div class="calendar-task${task.priority === 'high' ? ' priority-high' : ''}${task.status === 'done' ? ' is-done' : ''}" title="${escapeHtml(task.title)}">${escapeHtml(task.title)}<small>${escapeHtml(task.course || statusLabels[task.status] || 'Kuliah')}</small></div>`).join('') : '<div class="calendar-empty">—</div>'}</div>
            </article>`;
        }).join('');
    };

    const renderResearch = () => {
        document.getElementById('research-count').textContent = `${state.research.length} ${state.research.length === 1 ? 'SUMBER' : 'SUMBER'}`;
        const grid = document.getElementById('research-grid');
        if (!state.research.length) {
            grid.innerHTML = '<div class="empty-state"><strong>Belum ada sumber tersimpan.</strong>Mulai dengan menelusuri topik atau catat sumber yang sudah kamu temukan.</div>';
            return;
        }

        grid.innerHTML = [...state.research].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).map((source) => {
            const url = safeUrl(source.url);
            return `<article class="research-card">
                <div class="research-card-top"><span class="research-type">${escapeHtml(source.topic || 'Catatan riset')}</span><span class="task-actions"><button class="card-action" data-action="edit-research" data-id="${escapeHtml(source.id)}" aria-label="Edit ${escapeHtml(source.title)}"><svg viewBox="0 0 24 24"><path d="m14 5 5 5M4 20l4.5-.8L19 8.7a2.1 2.1 0 0 0-3-3L5.5 16.2z"/></svg></button><button class="card-action" data-action="delete-research" data-id="${escapeHtml(source.id)}" aria-label="Hapus ${escapeHtml(source.title)}">×</button></span></div>
                <h3>${escapeHtml(source.title)}</h3>
                ${source.notes ? `<p>${escapeHtml(source.notes)}</p>` : '<p>Belum ada catatan. Edit sumber ini untuk menambahkan temuannya.</p>'}
                <div class="research-card-footer"><span>${source.createdDate ? formatDate(source.createdDate, { day: 'numeric', month: 'short', year: 'numeric' }) : 'Tanpa tanggal'}</span>${url ? `<a class="research-card-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Buka sumber <svg viewBox="0 0 24 24"><path d="M14 4h6v6m0-6-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg></a>` : '<span>URL belum dicatat</span>'}</div>
            </article>`;
        }).join('');
    };

    const render = () => {
        renderDashboard();
        renderBoard();
        renderPlanner();
        renderResearch();
    };

    const navigate = (view) => {
        if (!viewTitles[view]) return;
        currentView = view;
        document.querySelectorAll('.page-view').forEach((section) => section.classList.toggle('active', section.dataset.view === view));
        document.querySelectorAll('[data-view-link]').forEach((link) => link.classList.toggle('active', link.dataset.viewLink === view));
        document.getElementById('breadcrumb-title').textContent = viewTitles[view];
        document.getElementById('sidebar').classList.remove('is-open');
        if (view === 'board') renderBoard();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const openModal = (name, record = null) => {
        const modal = document.getElementById(`${name}-modal`);
        const form = document.getElementById(`${name}-form`);
        form.reset();
        form.elements.id.value = record?.id || '';

        if (name === 'task') {
            document.getElementById('task-modal-title').textContent = record ? 'Edit tugas' : 'Tambah tugas';
            document.getElementById('task-submit').textContent = record ? 'Simpan perubahan' : 'Simpan tugas';
            form.elements.title.value = record?.title || '';
            form.elements.course.value = record?.course || '';
            form.elements.dueDate.value = record?.dueDate || dateAfter(1);
            form.elements.priority.value = record?.priority || 'medium';
            form.elements.status.value = record?.status || 'todo';
            form.elements.description.value = record?.description || '';
        } else {
            document.getElementById('research-modal-title').textContent = record ? 'Edit catatan riset' : 'Catat sumber';
            form.elements.title.value = record?.title || '';
            form.elements.url.value = record?.url || '';
            form.elements.topic.value = record?.topic || '';
            form.elements.createdDate.value = record?.createdDate || dateKey(new Date());
            form.elements.notes.value = record?.notes || '';
        }

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        window.setTimeout(() => form.elements.title.focus(), 30);
    };

    const closeModal = (modal) => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    };

    const saveTask = (form) => {
        const data = new FormData(form);
        const id = String(data.get('id') || '');
        const existing = state.tasks.find((task) => task.id === id);
        const title = String(data.get('title') || '').trim();
        const dueDate = String(data.get('dueDate') || '');
        if (!title || !dueDate) return;

        const task = {
            id: existing?.id || newId(),
            title,
            course: String(data.get('course') || '').trim(),
            dueDate,
            priority: ['high', 'medium', 'low'].includes(data.get('priority')) ? data.get('priority') : 'medium',
            status: ['todo', 'progress', 'done'].includes(data.get('status')) ? data.get('status') : 'todo',
            description: String(data.get('description') || '').trim(),
            createdAt: existing?.createdAt || Date.now(),
            sample: false,
        };
        const previousTasks = [...state.tasks];
        if (existing) {
            state.tasks = state.tasks.map((item) => item.id === id ? task : item);
        } else {
            state.tasks.unshift(task);
        }

        try {
            persist();
            closeModal(document.getElementById('task-modal'));
            render();
            showToast(existing ? 'Perubahan tugas tersimpan.' : 'Tugas berhasil ditambahkan.');
        } catch (error) {
            state.tasks = previousTasks;
            showToast(error.message, true);
        }
    };

    const saveResearch = (form) => {
        const data = new FormData(form);
        const id = String(data.get('id') || '');
        const existing = state.research.find((source) => source.id === id);
        const title = String(data.get('title') || '').trim();
        const rawUrl = String(data.get('url') || '').trim();
        if (!title) return;

        if (rawUrl && !safeUrl(rawUrl)) {
            form.elements.url.setCustomValidity('Gunakan tautan dengan awalan https:// atau http://.');
            form.elements.url.reportValidity();
            return;
        }
        form.elements.url.setCustomValidity('');

        const source = {
            id: existing?.id || newId(),
            title,
            url: rawUrl,
            topic: String(data.get('topic') || '').trim(),
            createdDate: String(data.get('createdDate') || ''),
            notes: String(data.get('notes') || '').trim(),
            createdAt: existing?.createdAt || Date.now(),
        };
        const previousSources = [...state.research];
        if (existing) {
            state.research = state.research.map((item) => item.id === id ? source : item);
        } else {
            state.research.unshift(source);
        }

        try {
            persist();
            closeModal(document.getElementById('research-modal'));
            renderResearch();
            showToast(existing ? 'Catatan riset diperbarui.' : 'Sumber berhasil disimpan.');
        } catch (error) {
            state.research = previousSources;
            showToast(error.message, true);
        }
    };

    const updateTaskStatus = (id, status) => {
        const task = state.tasks.find((item) => item.id === id);
        if (!task || !statusLabels[status] || task.status === status) return;
        const previousStatus = task.status;
        task.status = status;
        try {
            persist();
            render();
            showToast(`Tugas dipindahkan ke “${statusLabels[status]}”.`);
        } catch (error) {
            task.status = previousStatus;
            showToast(error.message, true);
        }
    };

    const deleteRecord = (collection, id, label) => {
        const record = collection.find((item) => item.id === id);
        if (!record || !window.confirm(`Hapus ${label} “${record.title}”? Tindakan ini tidak dapat dibatalkan.`)) return;
        const previousRecords = [...collection];
        const remaining = collection.filter((item) => item.id !== id);
        if (collection === state.tasks) state.tasks = remaining;
        else state.research = remaining;
        try {
            persist();
            render();
            showToast(`${label[0].toUpperCase()}${label.slice(1)} berhasil dihapus.`);
        } catch (error) {
            if (collection === state.tasks) state.tasks = previousRecords;
            else state.research = previousRecords;
            showToast(error.message, true);
        }
    };

    document.addEventListener('click', (event) => {
        const viewLink = event.target.closest('[data-view-link]');
        if (viewLink) {
            event.preventDefault();
            navigate(viewLink.dataset.viewLink);
            return;
        }

        const action = event.target.closest('[data-action]');
        if (!action) return;
        const id = action.dataset.id;
        switch (action.dataset.action) {
            case 'new-task':
                openModal('task');
                break;
            case 'new-research':
                openModal('research');
                break;
            case 'close-modal':
                closeModal(action.closest('.modal-backdrop'));
                break;
            case 'edit-task': {
                const task = state.tasks.find((item) => item.id === id);
                if (task) openModal('task', task);
                break;
            }
            case 'delete-task':
                deleteRecord(state.tasks, id, 'tugas');
                break;
            case 'edit-research': {
                const source = state.research.find((item) => item.id === id);
                if (source) openModal('research', source);
                break;
            }
            case 'delete-research':
                deleteRecord(state.research, id, 'sumber');
                break;
            case 'focus-task': {
                const task = state.tasks.find((item) => item.id === id);
                if (task) {
                    updateTaskStatus(task.id, 'progress');
                    navigate('board');
                }
                break;
            }
            default:
                break;
        }
    });

    document.getElementById('task-form').addEventListener('submit', (event) => {
        event.preventDefault();
        saveTask(event.currentTarget);
    });
    document.getElementById('research-form').addEventListener('submit', (event) => {
        event.preventDefault();
        saveResearch(event.currentTarget);
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
        backdrop.addEventListener('mousedown', (event) => {
            if (event.target === backdrop) closeModal(backdrop);
        });
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') document.querySelectorAll('.modal-backdrop.open').forEach(closeModal);
        if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
            event.preventDefault();
            document.getElementById('global-search').focus();
        }
    });

    document.getElementById('global-search').addEventListener('input', (event) => {
        searchQuery = event.currentTarget.value.trim();
        if (searchQuery) navigate('board');
        renderBoard();
    });
    document.getElementById('course-filter').addEventListener('change', renderBoard);
    document.getElementById('sort-filter').addEventListener('change', renderBoard);
    document.getElementById('today-button').addEventListener('click', () => {
        weekOffset = 0;
        navigate('planner');
    });
    document.getElementById('mobile-menu').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('is-open');
    });

    document.getElementById('week-prev').addEventListener('click', () => {
        weekOffset -= 1;
        renderPlanner();
    });
    document.getElementById('week-next').addEventListener('click', () => {
        weekOffset += 1;
        renderPlanner();
    });
    document.getElementById('week-today').addEventListener('click', () => {
        weekOffset = 0;
        renderPlanner();
    });
    document.getElementById('weekly-plan-button').addEventListener('click', () => {
        const focus = suggestedTask();
        if (!focus) {
            showToast('Tambahkan tugas terlebih dahulu untuk membuat saran fokus.');
            return;
        }
        showToast(`Mulai dari “${focus.title}” · prioritas ${priorityLabels[focus.priority].toLowerCase()}, tenggat ${formatDate(focus.dueDate)}.`);
    });

    document.getElementById('web-search-form').addEventListener('submit', (event) => {
        event.preventDefault();
        const query = document.getElementById('web-search-input').value.trim();
        if (!query) return;
        const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        window.open(searchUrl, '_blank', 'noopener,noreferrer');
    });

    document.addEventListener('change', (event) => {
        const statusSelect = event.target.closest('[data-action="change-status"]');
        if (statusSelect) updateTaskStatus(statusSelect.dataset.id, statusSelect.value);
    });

    let draggedTaskId = '';
    document.addEventListener('dragstart', (event) => {
        const card = event.target.closest('[data-task-card]');
        if (!card) return;
        draggedTaskId = card.dataset.id;
        card.classList.add('dragging');
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', draggedTaskId);
    });
    document.addEventListener('dragend', (event) => {
        const card = event.target.closest('[data-task-card]');
        if (card) card.classList.remove('dragging');
        document.querySelectorAll('.board-column.drag-over').forEach((column) => column.classList.remove('drag-over'));
        draggedTaskId = '';
    });
    document.addEventListener('dragover', (event) => {
        const column = event.target.closest('[data-drop-status]');
        if (!column) return;
        event.preventDefault();
        column.classList.add('drag-over');
        event.dataTransfer.dropEffect = 'move';
    });
    document.addEventListener('dragleave', (event) => {
        const column = event.target.closest('[data-drop-status]');
        if (column && !column.contains(event.relatedTarget)) column.classList.remove('drag-over');
    });
    document.addEventListener('drop', (event) => {
        const column = event.target.closest('[data-drop-status]');
        if (!column || !draggedTaskId) return;
        event.preventDefault();
        column.classList.remove('drag-over');
        updateTaskStatus(draggedTaskId, column.dataset.dropStatus);
    });

    render();
    if (state.storageError) {
        showToast('Data lokal tidak dapat dibaca. Tugas belum tersimpan pada sesi ini.', true);
    } else if (!localStorage.getItem(STORAGE_KEY)) {
        try {
            persist();
        } catch (error) {
            showToast(error.message, true);
        }
    }
})();
