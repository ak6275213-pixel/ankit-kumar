// Application Logic for Growth Coach

// Handle Teacher Login
function handleTeacherLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Basic validation
    if (!email || !password) {
        showAlert('Please fill in all fields', 'error');
        return;
    }
    
    // Store credentials in localStorage if remember is checked
    if (remember) {
        localStorage.setItem('teacherEmail', email);
        localStorage.setItem('rememberMe', true);
    } else {
        localStorage.removeItem('teacherEmail');
        localStorage.removeItem('rememberMe');
    }
    
    // Simulate login success
    localStorage.setItem('teacherLoggedIn', true);
    localStorage.setItem('userType', 'teacher');
    localStorage.setItem('userEmail', email);
    
    showAlert('Login successful! Redirecting...', 'success');
    setTimeout(() => {
        window.location.href = 'teacher-dashboard.html';
    }, 1500);
}

// Handle School Login
function handleSchoolLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Basic validation
    if (!email || !password) {
        showAlert('Please fill in all fields', 'error');
        return;
    }
    
    // Store credentials in localStorage if remember is checked
    if (remember) {
        localStorage.setItem('schoolEmail', email);
        localStorage.setItem('rememberMe', true);
    } else {
        localStorage.removeItem('schoolEmail');
        localStorage.removeItem('rememberMe');
    }
    
    // Simulate login success
    localStorage.setItem('schoolLoggedIn', true);
    localStorage.setItem('userType', 'school');
    localStorage.setItem('userEmail', email);
    
    showAlert('Login successful! Redirecting...', 'success');
    setTimeout(() => {
        window.location.href = 'school-dashboard.html';
    }, 1500);
}

// New: reusable validators
function validateEmail(email) {
    // Simple, robust email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return emailRegex.test(String(email).toLowerCase());
}

function validateMobile(mobile) {
    return /^\d{10}$/.test(String(mobile));
}

// Handle Teacher Registration
function handleTeacherRegister(event) {
    event.preventDefault();
    
    const fullName = document.getElementById('fullName').value;
    const mobile = document.getElementById('mobile').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (!fullName || !mobile || !email || !password || !confirmPassword) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showAlert('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showAlert('Password must be at least 6 characters', 'error');
        return;
    }
    
    if (!validateMobile(mobile)) {
        showAlert('Please enter a valid 10-digit mobile number', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showAlert('Please enter a valid email address', 'error');
        return;
    }
    
    // Store registration data
    const teacherData = {
        fullName: fullName,
        mobile: mobile,
        email: email,
        password: password,
        registrationDate: new Date().toISOString(),
        userType: 'teacher'
    };
    
    localStorage.setItem('teacherData_' + email, JSON.stringify(teacherData));
    localStorage.setItem('teacherRegistered', true);
    
    showAlert('Registration successful! Redirecting to login...', 'success');
    setTimeout(() => {
        window.location.href = 'teacher-login.html';
    }, 1500);
}

// Handle School Registration
function handleSchoolRegister(event) {
    event.preventDefault();
    
    const schoolName = document.getElementById('schoolName').value;
    const schoolType = document.getElementById('schoolType').value;
    const principalName = document.getElementById('principalName').value;
    const mobile = document.getElementById('mobile').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validation
    if (!schoolName || !schoolType || !principalName || !mobile || !email || !password || !confirmPassword) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showAlert('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showAlert('Password must be at least 6 characters', 'error');
        return;
    }
    
    if (!validateMobile(mobile)) {
        showAlert('Please enter a valid 10-digit mobile number', 'error');
        return;
    }
    
    if (!validateEmail(email)) {
        showAlert('Please enter a valid email address', 'error');
        return;
    }
    
    // Store registration data
    const schoolData = {
        schoolName: schoolName,
        schoolType: schoolType,
        principalName: principalName,
        mobile: mobile,
        email: email,
        password: password,
        registrationDate: new Date().toISOString(),
        userType: 'school'
    };
    
    localStorage.setItem('schoolData_' + email, JSON.stringify(schoolData));
    localStorage.setItem('schoolRegistered', true);
    
    showAlert('Registration successful! Redirecting to login...', 'success');
    setTimeout(() => {
        window.location.href = 'school-login.html';
    }, 1500);
}

// User Selection from Index
function selectUser(userType) {
    if (userType === 'teacher') {
        window.location.href = 'teacher-login.html';
    } else if (userType === 'school') {
        window.location.href = 'school-login.html';
    }
}

// Show Alert Message
function showAlert(message, type = 'info') {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.maxWidth = '400px';
    
    document.body.appendChild(alertDiv);
    
    // Remove alert after 3 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Check if user is logged in
function checkUserLogin() {
    const teacherLoggedIn = localStorage.getItem('teacherLoggedIn');
    const schoolLoggedIn = localStorage.getItem('schoolLoggedIn');
    
    if (!teacherLoggedIn && !schoolLoggedIn) {
        window.location.href = 'index.html';
    }
}

// Logout function
function logout() {
    localStorage.removeItem('teacherLoggedIn');
    localStorage.removeItem('schoolLoggedIn');
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    window.location.href = 'index.html';
}

// Get user info
function getUserInfo() {
    const userType = localStorage.getItem('userType');
    const userEmail = localStorage.getItem('userEmail');
    
    return {
        type: userType,
        email: userEmail,
        isLoggedIn: userType !== null
    };
}

// Pre-fill login form if remember me was checked
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('email');
    const rememberCheckbox = document.getElementById('remember');

    const savedTeacherEmail = localStorage.getItem('teacherEmail');
    const savedSchoolEmail = localStorage.getItem('schoolEmail');
    const remember = localStorage.getItem('rememberMe') === 'true';

    if (emailInput) {
        if (savedTeacherEmail) {
            emailInput.value = savedTeacherEmail;
        } else if (savedSchoolEmail) {
            emailInput.value = savedSchoolEmail;
        }
    }

    if (rememberCheckbox && remember) {
        rememberCheckbox.checked = true;
    }
});

/**
 * Collect all form inputs into a plain object.
 * Supports: input (text, email, tel, number, password, hidden), textarea, select, checkboxes, radios.
 * Usage: const data = serializeFormToObject('schoolRegisterForm');
 */
function serializeFormToObject(formId) {
    const form = document.getElementById(formId);
    if (!form) return null;

    const data = {};
    const elements = Array.from(form.elements);

    elements.forEach(el => {
        if (!el.name || el.disabled) return;

        const type = el.type;
        const name = el.name;

        if (type === 'checkbox') {
            // collect multiple checkboxes with same name into array, single checkbox as boolean
            if (!data[name]) data[name] = el.checked ? [el.value] : [];
            else if (el.checked) data[name].push(el.value);
        } else if (type === 'radio') {
            if (el.checked) data[name] = el.value;
            else if (data[name] === undefined) data[name] = null;
        } else if (el.tagName.toLowerCase() === 'select' && el.multiple) {
            data[name] = Array.from(el.selectedOptions).map(o => o.value);
        } else if (type === 'file') {
            // store file meta (name, size, type) for client-side use
            if (el.files && el.files[0]) {
                data[name] = {
                    name: el.files[0].name,
                    size: el.files[0].size,
                    type: el.files[0].type
                };
            } else {
                data[name] = null;
            }
        } else {
            data[name] = el.value;
        }
    });

    return data;
}

// Returns an array of upcoming features (title, description, ETA)
function getUpcomingFeatures() {
    return [
        { id: 'saved_profiles', title: 'Saved Profiles', desc: 'Save and revisit favorite teacher/school profiles.', eta: 'Q1 2026' },
        { id: 'advanced_search', title: 'Advanced Search', desc: 'Filter teachers by subject, experience, board and location.', eta: 'Q2 2026' },
        { id: 'in_app_messaging', title: 'In-app Messaging', desc: 'Chat directly with teachers and schools without sharing emails.', eta: 'Q2 2026' },
        { id: 'interview_scheduler', title: 'Interview Scheduler', desc: 'Schedule interviews and send calendar invites.', eta: 'Q3 2026' },
        { id: 'analytics_dashboard', title: 'Analytics Dashboard', desc: 'Insights on views, applications and profile performance.', eta: 'Q3 2026' }
    ];
}

// Teacher-specific upcoming features with icons
function getTeacherUpcomingFeatures() {
	return [
		{ id: 'saved_profiles', icon: '💾', title: 'Saved Profiles', desc: 'Save and revisit favorite teacher/school profiles.', eta: 'Q1 2026' },
		{ id: 'advanced_search', icon: '🔎', title: 'Advanced Search', desc: 'Filter teachers by subject, experience, board and location.', eta: 'Q2 2026' },
		{ id: 'in_app_messaging', icon: '✉️', title: 'In-app Messaging', desc: 'Chat directly with teachers and schools without sharing emails.', eta: 'Q2 2026' },
		{ id: 'interview_scheduler', icon: '📅', title: 'Interview Scheduler', desc: 'Schedule interviews and send calendar invites.', eta: 'Q3 2026' },
		{ id: 'analytics_dashboard', icon: '📈', title: 'Analytics Dashboard', desc: 'Insights on views, applications and profile performance.', eta: 'Q3 2026' }
	];
}

// Show details for an upcoming feature in a modal
function showFeatureDetail(featureId, context = 'global') {
    // context: 'global' or 'teacher'
    let feature = null;
    if (context === 'teacher') {
        feature = getTeacherUpcomingFeatures().find(f => f.id === featureId);
    }
    if (!feature) {
        feature = getUpcomingFeatures().find(f => f.id === featureId) || getTeacherUpcomingFeatures().find(f => f.id === featureId);
    }
    if (!feature) return;

    const modal = createModal(feature.title);
    modal.body.innerHTML = `
        <div style="display:flex;gap:14px;align-items:flex-start;">
            <div style="font-size:40px;line-height:1.1;">${feature.icon || '✨'}</div>
            <div style="flex:1;">
                <h3 style="margin:0 0 8px;">${feature.title}</h3>
                <p style="margin:0 0 12px;color:var(--dark-gray);">${feature.desc}</p>
                <div style="font-size:13px;color:var(--dark-gray);margin-bottom:12px;"><strong>ETA:</strong> ${feature.eta || 'TBD'}</div>
                <div style="display:flex;gap:8px;justify-content:flex-end;">
                    <button class="btn btn-secondary" id="fd_cancel">Close</button>
                    <button class="btn btn-primary" id="fd_subscribe">Notify Me</button>
                </div>
            </div>
        </div>
    `;
    modal.open();

    document.getElementById('fd_cancel').onclick = () => modal.close();
    document.getElementById('fd_subscribe').onclick = () => {
        // Simple client-side "subscribe" that stores interest in localStorage
        const key = 'feature_interest_' + feature.id;
        localStorage.setItem(key, JSON.stringify({ interested: true, context: context, savedAt: new Date().toISOString() }));
        showAlert('You will be notified when this feature is available', 'success');
        modal.close();
    };
}

// Render upcoming features into a container (uses existing card styles)
function renderUpcomingFeatures(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const features = getUpcomingFeatures();
    container.innerHTML = '';

    features.forEach(f => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.cursor = 'pointer';
        card.innerHTML = `
            <h4 style="margin:0 0 8px;">${f.title}</h4>
            <p style="margin:0 0 12px; color:var(--dark-gray); font-size:14px;">${f.desc}</p>
            <p style="margin:0; font-size:12px; color:var(--dark-gray);"><strong>ETA:</strong> ${f.eta}</p>
        `;
        card.onclick = () => showFeatureDetail(f.id, 'global');
        container.appendChild(card);
    });
}

// Render teacher upcoming features (cards with icon + text)
function renderTeacherUpcomingFeatures(containerId) {
	const container = document.getElementById(containerId);
	if (!container) return;
	const features = getTeacherUpcomingFeatures();
	container.innerHTML = '';
	features.forEach(f => {
		const card = document.createElement('div');
		card.className = 'card';
		card.style.cursor = 'pointer';
		card.innerHTML = `
			<div style="display:flex;gap:12px;align-items:flex-start;">
				<div style="font-size:28px;line-height:1;">${f.icon}</div>
				<div style="flex:1;">
					<h4 style="margin:0 0 6px;">${f.title}</h4>
					<p style="margin:0 0 8px;color:var(--dark-gray);font-size:14px;">${f.desc}</p>
					<div style="font-size:12px;color:var(--dark-gray);"><strong>ETA:</strong> ${f.eta}</div>
				</div>
			</div>
		`;
		card.onclick = () => showFeatureDetail(f.id, 'teacher');
		container.appendChild(card);
	});
}

// --- New: School dashboard support ---
// Load stats & wire quick actions for school dashboard
function loadSchoolDashboard() {
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) return;

    // Set welcome email
    const emailEl = document.getElementById('schoolUserEmail');
    if (emailEl) emailEl.textContent = userEmail;

    // Load posted jobs for this school
    const jobs = JSON.parse(localStorage.getItem('schoolJobs_' + userEmail) || '[]');
    const apps = JSON.parse(localStorage.getItem('applications_' + userEmail) || '[]');
    const profilesViewed = parseInt(localStorage.getItem('profilesViewed_' + userEmail) || '0', 10);
    const savedTeachers = JSON.parse(localStorage.getItem('savedTeachers_' + userEmail) || '[]');

    const postedJobsEl = document.getElementById('postedJobsCount');
    const applicantsEl = document.getElementById('applicantsCount');
    const profilesViewedEl = document.getElementById('profilesViewedCount');
    const savedTeachersEl = document.getElementById('savedTeachersCount');

    if (postedJobsEl) postedJobsEl.textContent = jobs.length;
    if (applicantsEl) applicantsEl.textContent = apps.length;
    if (profilesViewedEl) profilesViewedEl.textContent = profilesViewed;
    if (savedTeachersEl) savedTeachersEl.textContent = savedTeachers.length;
}

// Post a new job (simple prompt-based create)
function postNewJob() {
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) { showAlert('Please login first', 'error'); return; }

    const title = prompt('Enter Job Title / Role (e.g., Math Teacher)');
    if (!title) return;

    const jobsKey = 'schoolJobs_' + userEmail;
    const jobs = JSON.parse(localStorage.getItem(jobsKey) || '[]');
    const job = {
        id: 'job_' + Date.now(),
        title: title,
        postedAt: new Date().toISOString()
    };
    jobs.unshift(job);
    localStorage.setItem(jobsKey, JSON.stringify(jobs));
    showAlert('Job posted successfully', 'success');
    loadSchoolDashboard();
}

// Helper: fetch all teacher data objects from localStorage
function getAllTeacherData() {
    const teachers = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('teacherData_')) {
            try {
                const obj = JSON.parse(localStorage.getItem(key));
                if (obj) teachers.push(obj);
            } catch (e) { /* ignore */ }
        }
    }
    return teachers;
}

// Show modal listing teachers and allow view profile (increments profilesViewed)
function searchTeachers() {
    const teachers = getAllTeacherData();
    const modal = createModal('Search Teachers', () => {});

    if (teachers.length === 0) {
        modal.body.innerHTML = '<p>No teacher profiles found yet.</p>';
    } else {
        const list = document.createElement('div');
        list.style.display = 'grid';
        list.style.gap = '12px';
        teachers.forEach(t => {
            const item = document.createElement('div');
            item.className = 'card';
            item.innerHTML = `
                <div style="display:flex;justify-content:space-between;align-items:center;">
                    <div>
                        <strong>${t.fullName || 'Unnamed'}</strong><br>
                        <small style="color:var(--dark-gray)">${t.email || ''} • ${t.mobile || ''}</small>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:6px;">
                        <button class="btn btn-primary" style="padding:8px 12px;" data-email="${t.email}">View Profile</button>
                        <button class="btn btn-secondary" style="padding:8px 12px;" data-save="${t.email}">Save</button>
                    </div>
                </div>
            `;
            list.appendChild(item);
        });
        modal.body.appendChild(list);

        // Delegate buttons inside modal
        list.addEventListener('click', (e) => {
            const v = e.target.getAttribute('data-email');
            const s = e.target.getAttribute('data-save');
            const schoolEmail = localStorage.getItem('userEmail');
            if (v) {
                // increment profiles viewed for this school
                const key = 'profilesViewed_' + schoolEmail;
                const current = parseInt(localStorage.getItem(key) || '0', 10);
                localStorage.setItem(key, current + 1);
                showTeacherDetail(v);
                loadSchoolDashboard();
            } else if (s) {
                const saveKey = 'savedTeachers_' + schoolEmail;
                const arr = JSON.parse(localStorage.getItem(saveKey) || '[]');
                if (!arr.includes(s)) arr.push(s);
                localStorage.setItem(saveKey, JSON.stringify(arr));
                showAlert('Teacher saved', 'success');
                loadSchoolDashboard();
            }
        });
    }

    modal.open();
}

// Show teacher details (simple overlay)
function showTeacherDetail(email) {
    // find teacher data
    const dataRaw = localStorage.getItem('teacherData_' + email);
    const obj = dataRaw ? JSON.parse(dataRaw) : null;
    const modal = createModal('Teacher Profile', () => {});
    if (!obj) {
        modal.body.innerHTML = '<p>Profile not found.</p>';
    } else {
        modal.body.innerHTML = `
            <div style="display:grid;gap:8px;">
                <strong>${obj.fullName || ''}</strong>
                <div><strong>Email:</strong> ${obj.email || ''}</div>
                <div><strong>Mobile:</strong> ${obj.mobile || ''}</div>
                <div><strong>Registered:</strong> ${new Date(obj.registrationDate).toLocaleDateString()}</div>
                <div style="margin-top:8px;"><strong>Bio / Subjects:</strong> ${obj.subjects || '—'}</div>
            </div>
        `;
    }
    modal.open();
}

// View applications submitted to this school's jobs
function viewApplications() {
    const schoolEmail = localStorage.getItem('userEmail');
    const apps = JSON.parse(localStorage.getItem('applications_' + schoolEmail) || '[]');
    const modal = createModal('Applications', () => {});
    if (apps.length === 0) {
        modal.body.innerHTML = '<p>No applications yet.</p>';
    } else {
        const list = document.createElement('div');
        list.style.display = 'grid';
        list.style.gap = '12px';
        apps.forEach(a => {
            const item = document.createElement('div');
            item.className = 'card';
            item.innerHTML = `<strong>${a.applicantName || a.email}</strong><br><small style="color:var(--dark-gray)">${a.email || ''} • ${new Date(a.appliedAt).toLocaleDateString()}</small><p style="margin-top:8px;">${a.message || ''}</p>`;
            list.appendChild(item);
        });
        modal.body.appendChild(list);
    }
    modal.open();
}

// Simple messages modal placeholder
function openMessages() {
    const modal = createModal('Messages', () => {});
    modal.body.innerHTML = '<p>In-app messaging coming soon. You will be able to chat with teachers here.</p>';
    modal.open();
}

// Minimal modal helper (creates DOM, returns {open, close, body})
function createModal(title) {
    // overlay
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.left = '0';
    overlay.style.top = '0';
    overlay.style.right = '0';
    overlay.style.bottom = '0';
    overlay.style.background = 'rgba(0,0,0,0.4)';
    overlay.style.zIndex = '10000';
    overlay.style.display = 'flex';
    overlay.style.alignItems = 'center';
    overlay.style.justifyContent = 'center';

    const box = document.createElement('div');
    box.style.width = '90%';
    box.style.maxWidth = '720px';
    box.style.background = 'var(--white)';
    box.style.borderRadius = '10px';
    box.style.padding = '18px';
    box.style.maxHeight = '80vh';
    box.style.overflow = 'auto';
    box.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';

    const header = document.createElement('div');
    header.style.display = 'flex';
    header.style.justifyContent = 'space-between';
    header.style.alignItems = 'center';
    header.style.marginBottom = '12px';
    header.innerHTML = `<strong style="font-size:18px;">${title}</strong>`;

    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn btn-secondary';
    closeBtn.textContent = 'Close';
    closeBtn.style.marginLeft = '12px';
    closeBtn.onclick = () => document.body.removeChild(overlay);

    header.appendChild(closeBtn);

    const body = document.createElement('div');

    box.appendChild(header);
    box.appendChild(body);
    overlay.appendChild(box);

    return {
        body,
        open() { document.body.appendChild(overlay); },
        close() { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }
    };
}

// --- New: Teacher Quick Actions (search jobs, apply, view my applications, edit profile) ---

function formatDateShort(iso) {
	try { return new Date(iso).toLocaleDateString(); } catch (e) { return iso || ''; }
}

function getAllJobs() {
	const jobs = [];
	for (let i = 0; i < localStorage.length; i++) {
		const key = localStorage.key(i);
		if (key && key.startsWith('schoolJobs_')) {
			const schoolEmail = key.replace('schoolJobs_', '');
			try {
				const arr = JSON.parse(localStorage.getItem(key)) || [];
				arr.forEach(j => jobs.push(Object.assign({}, j, { schoolEmail })));
			} catch (e) { /* ignore malformed entries */ }
		}
	}
	return jobs;
}

function searchJobs() {
	const jobs = getAllJobs();
	const modal = createModal('Available Jobs', () => {});
	if (!jobs.length) {
		modal.body.innerHTML = '<p>No jobs posted yet.</p>';
		modal.open();
		return;
	}
	const list = document.createElement('div');
	list.style.display = 'grid';
	list.style.gap = '12px';
	jobs.forEach(job => {
		const item = document.createElement('div');
		item.className = 'card';
		item.innerHTML = `
			<div style="display:flex;justify-content:space-between;align-items:center;">
				<div>
					<strong>${job.title}</strong><br>
					<small style="color:var(--dark-gray)">${job.schoolEmail} • ${formatDateShort(job.postedAt)}</small>
				</div>
				<div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;">
					<button class="btn btn-primary" style="padding:8px 12px;" data-job="${job.id}" data-school="${job.schoolEmail}">Apply</button>
				</div>
			</div>
		`;
		list.appendChild(item);
	});
	modal.body.appendChild(list);
	list.addEventListener('click', (e) => {
		const jobId = e.target.getAttribute('data-job');
		const schoolEmail = e.target.getAttribute('data-school');
		if (jobId && schoolEmail) applyToJob(jobId, schoolEmail, modal);
	});
	modal.open();
}

function applyToJob(jobId, schoolEmail, modalRef) {
	const teacherEmail = localStorage.getItem('userEmail');
	if (!teacherEmail) { showAlert('Please login first', 'error'); return; }
	const appsKey = 'applications_' + schoolEmail;
	const apps = JSON.parse(localStorage.getItem(appsKey) || '[]');
	if (apps.find(a => a.jobId === jobId && a.email === teacherEmail)) {
		showAlert('You already applied to this job', 'info'); return;
	}
	const teacherRaw = localStorage.getItem('teacherData_' + teacherEmail);
	const teacherName = teacherRaw ? JSON.parse(teacherRaw).fullName : teacherEmail;
	const application = {
		id: 'app_' + Date.now(),
		jobId,
		email: teacherEmail,
		applicantName: teacherName || teacherEmail,
		appliedAt: new Date().toISOString(),
		message: ''
	};
	apps.unshift(application);
	localStorage.setItem(appsKey, JSON.stringify(apps));
	const myKey = 'myApplications_' + teacherEmail;
	const myApps = JSON.parse(localStorage.getItem(myKey) || '[]');
	myApps.unshift(Object.assign({}, application, { schoolEmail }));
	localStorage.setItem(myKey, JSON.stringify(myApps));
	showAlert('Application submitted!', 'success');
	if (modalRef && modalRef.close) modalRef.close();
}

function viewMyApplications() {
	const teacherEmail = localStorage.getItem('userEmail');
	if (!teacherEmail) { showAlert('Please login first', 'error'); return; }
	const myKey = 'myApplications_' + teacherEmail;
	const apps = JSON.parse(localStorage.getItem(myKey) || '[]');
	const modal = createModal('My Applications', () => {});
	if (!apps.length) {
		modal.body.innerHTML = '<p>You have not applied to any jobs yet.</p>';
		modal.open(); return;
	}
	const list = document.createElement('div');
	list.style.display = 'grid'; list.style.gap = '12px';
	apps.forEach(a => {
		const item = document.createElement('div');
		item.className = 'card';
		item.innerHTML = `
			<strong>${a.applicantName || a.email}</strong><br>
			<small style="color:var(--dark-gray)">${a.schoolEmail || ''} • ${formatDateShort(a.appliedAt)}</small>
			<p style="margin-top:8px;">Application ID: ${a.id}</p>
		`;
		list.appendChild(item);
	});
	modal.body.appendChild(list); modal.open();
}

function editProfile() {
	const teacherEmail = localStorage.getItem('userEmail');
	if (!teacherEmail) { showAlert('Please login first', 'error'); return; }
	const raw = localStorage.getItem('teacherData_' + teacherEmail);
	const data = raw ? JSON.parse(raw) : { fullName: '', mobile: '', email: teacherEmail, subjects: '', experience: '' };
	const modal = createModal('Edit Profile', () => {});
	modal.body.innerHTML = `
		<form id="editProfileForm" style="display:grid;gap:10px;">
			<label>Full Name<input type="text" id="ep_fullName" value="${(data.fullName||'')}" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:6px;"></label>
			<label>Mobile<input type="tel" id="ep_mobile" value="${(data.mobile||'')}" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:6px;"></label>
			<label>Subjects<input type="text" id="ep_subjects" value="${(data.subjects||'')}" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:6px;"></label>
			<label>Experience (yrs)<input type="number" id="ep_experience" value="${(data.experience||'')}" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:6px;"></label>
			<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:6px;">
				<button type="button" class="btn btn-secondary" id="ep_cancel">Cancel</button>
				<button type="button" class="btn btn-primary" id="ep_save">Save</button>
			</div>
		</form>
	`;
	modal.open();
	document.getElementById('ep_cancel').onclick = () => modal.close();
	document.getElementById('ep_save').onclick = () => {
		const updated = {
			fullName: document.getElementById('ep_fullName').value,
			mobile: document.getElementById('ep_mobile').value,
			email: teacherEmail,
			subjects: document.getElementById('ep_subjects').value,
			experience: document.getElementById('ep_experience').value,
			registrationDate: data.registrationDate || new Date().toISOString(),
			userType: 'teacher'
		};
		if (updated.mobile && !validateMobile(updated.mobile)) { showAlert('Enter valid 10-digit mobile', 'error'); return; }
		if (updated.email && !validateEmail(updated.email)) { showAlert('Enter valid email', 'error'); return; }
		localStorage.setItem('teacherData_' + teacherEmail, JSON.stringify(updated));
		showAlert('Profile updated', 'success');
		modal.close();
		if (document.getElementById('profileDetails')) loadTeacherProfile();
	};
}

// --- Interview Scheduler ---
// Open a scheduler modal for school to pick teacher/applicant and schedule interview
function openInterviewScheduler() {
	const schoolEmail = localStorage.getItem('userEmail');
	if (!schoolEmail) { showAlert('Please login as school', 'error'); return; }

	// get applicants for this school (applications_<schoolEmail>)
	const apps = JSON.parse(localStorage.getItem('applications_' + schoolEmail) || '[]');

	const modal = createModal('Interview Scheduler');
	modal.body.innerHTML = '';

	// Scheduler form
	const form = document.createElement('div');
	form.innerHTML = `
		<p style="color:var(--dark-gray);">Select applicant (teacher) and schedule interview.</p>
		<label style="display:block;margin:8px 0;">Applicant Email
			<select id="is_applicant" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:6px;">
				<option value="">Select applicant</option>
				${apps.map(a => `<option value="${a.email}" data-job="${a.jobId}">${a.applicantName || a.email} — ${a.email}</option>`).join('')}
			</select>
		</label>
		<label style="display:block;margin:8px 0;">Date & Time
			<input type="datetime-local" id="is_datetime" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:6px;">
		</label>
		<label style="display:block;margin:8px 0;">Location / Link
			<input type="text" id="is_location" placeholder="e.g., Zoom link or school address" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:6px;">
		</label>
		<label style="display:block;margin:8px 0;">Note
			<textarea id="is_note" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:6px;"></textarea>
		</label>
		<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">
			<button class="btn btn-secondary" id="is_cancel">Cancel</button>
			<button class="btn btn-primary" id="is_schedule">Schedule Interview</button>
		</div>
	`;
	modal.body.appendChild(form);
	modal.open();

	document.getElementById('is_cancel').onclick = () => modal.close();
	document.getElementById('is_schedule').onclick = () => {
		const teacherEmail = document.getElementById('is_applicant').value;
		const jobId = (document.querySelector('#is_applicant option:checked') || {}).dataset?.job || null;
		const dt = document.getElementById('is_datetime').value;
		const location = document.getElementById('is_location').value;
		const note = document.getElementById('is_note').value;
		if (!teacherEmail || !dt) { showAlert('Select applicant and date/time', 'error'); return; }
		scheduleInterview(schoolEmail, teacherEmail, jobId, dt, location, note);
		modal.close();
	};
}

// Persist scheduled interview and notify (store for both parties)
function scheduleInterview(schoolEmail, teacherEmail, jobId, datetimeLocal, location, note) {
	// convert local datetime to ISO
	const dtISO = new Date(datetimeLocal).toISOString();

	const interview = {
		id: 'int_' + Date.now(),
		schoolEmail,
		teacherEmail,
		jobId: jobId || null,
		datetime: dtISO,
		location: location || '',
		note: note || '',
		createdAt: new Date().toISOString()
	};

	// store for teacher
	const tKey = 'interviews_' + teacherEmail;
	const tArr = JSON.parse(localStorage.getItem(tKey) || '[]');
	tArr.unshift(interview);
	localStorage.setItem(tKey, JSON.stringify(tArr));

	// store for school
	const sKey = 'interviews_' + schoolEmail;
	const sArr = JSON.parse(localStorage.getItem(sKey) || '[]');
	sArr.unshift(interview);
	localStorage.setItem(sKey, JSON.stringify(sArr));

	showAlert('Interview scheduled and saved for both parties', 'success');

	// optionally offer to download calendar invite for teacher and school creator
	downloadInterviewICS(interview, /*filenamePrefix=*/ 'interview');
}

// Teacher: view interviews (own)
function viewInterviews() {
	const teacherEmail = localStorage.getItem('userEmail');
	if (!teacherEmail) { showAlert('Please login as teacher', 'error'); return; }

	const interviews = JSON.parse(localStorage.getItem('interviews_' + teacherEmail) || '[]');
	const modal = createModal('My Interviews');

	if (!interviews.length) {
		modal.body.innerHTML = '<p>No scheduled interviews.</p>';
		modal.open();
		return;
	}

	const list = document.createElement('div');
	list.style.display = 'grid';
	list.style.gap = '12px';

	interviews.forEach(i => {
		const item = document.createElement('div');
		item.className = 'card';
		item.innerHTML = `
			<strong>${i.schoolEmail}</strong>
			<div style="color:var(--dark-gray);font-size:13px;">${new Date(i.datetime).toLocaleString()}</div>
			<div style="margin-top:8px;">${i.location || '—'}</div>
			<p style="margin-top:8px;color:var(--dark-gray);font-size:13px;">${i.note || ''}</p>
			<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px;">
				<button class="btn btn-primary" data-download="${i.id}">Download .ics</button>
			</div>
		`;
		list.appendChild(item);
	});

	modal.body.appendChild(list);
	modal.open();

	list.addEventListener('click', (e) => {
		const id = e.target.getAttribute('data-download');
		if (id) {
			const interview = interviews.find(x => x.id === id);
			if (interview) downloadInterviewICS(interview, 'interview');
		}
	});
}

// School: view scheduled interviews for this school
function viewInterviewsForSchool() {
	const schoolEmail = localStorage.getItem('userEmail');
	if (!schoolEmail) { showAlert('Please login as school', 'error'); return; }

	const interviews = JSON.parse(localStorage.getItem('interviews_' + schoolEmail) || '[]');
	const modal = createModal('Scheduled Interviews');

	if (!interviews.length) {
		modal.body.innerHTML = '<p>No interviews scheduled.</p>';
		modal.open();
		return;
	}

	const list = document.createElement('div');
	list.style.display = 'grid';
	list.style.gap = '12px';

	interviews.forEach(i => {
		const item = document.createElement('div');
		item.className = 'card';
		item.innerHTML = `
			<strong>Teacher: ${i.teacherEmail}</strong>
			<div style="color:var(--dark-gray);font-size:13px;">${new Date(i.datetime).toLocaleString()}</div>
			<div style="margin-top:8px;">${i.location || '—'}</div>
			<p style="margin-top:8px;color:var(--dark-gray);font-size:13px;">${i.note || ''}</p>
			<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px;">
				<button class="btn btn-primary" data-download="${i.id}">Download .ics</button>
			</div>
		`;
		list.appendChild(item);
	});

	modal.body.appendChild(list);
	modal.open();

	list.addEventListener('click', (e) => {
		const id = e.target.getAttribute('data-download');
		if (id) {
			const interview = interviews.find(x => x.id === id);
			if (interview) downloadInterviewICS(interview, 'interview');
		}
	});
}

// Create and trigger download of .ics file for an interview
function downloadInterviewICS(interview, prefix = 'invite') {
	// Build ICS content
	function toICSDate(iso) {
		const d = new Date(iso);
		const pad = n => String(n).padStart(2,'0');
		return d.getUTCFullYear() +
			pad(d.getUTCMonth()+1) +
			pad(d.getUTCDate()) + 'T' +
			pad(d.getUTCHours()) +
			pad(d.getUTCMinutes()) +
			pad(d.getUTCSeconds()) + 'Z';
	}

	const dtStart = toICSDate(interview.datetime);
	// default duration 30 minutes
	const dtEnd = toICSDate(new Date(new Date(interview.datetime).getTime() + 30*60000).toISOString());

	const uid = interview.id + '@growthcoach.local';
	const summary = `Interview: ${interview.schoolEmail} ↔ ${interview.teacherEmail}`;
	const description = (interview.note || '') + (interview.jobId ? `\nJob ID: ${interview.jobId}` : '');
	const location = interview.location || '';

	const icsLines = [
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		'PRODID:-//GrowthCoach//InterviewScheduler//EN',
		'BEGIN:VEVENT',
		`UID:${uid}`,
		`DTSTAMP:${toICSDate(new Date().toISOString())}`,
		`DTSTART:${dtStart}`,
		`DTEND:${dtEnd}`,
		`SUMMARY:${escapeICS(summary)}`,
		`DESCRIPTION:${escapeICS(description)}`,
		`LOCATION:${escapeICS(location)}`,
		'END:VEVENT',
		'END:VCALENDAR'
	];
	const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
	const url = URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = url;
	a.download = `${prefix}_${interview.id}.ics`;
	document.body.appendChild(a);
	a.click();
	a.remove();
	URL.revokeObjectURL(url);
}

// minimal ICS escaping
function escapeICS(str) {
	if (!str) return '';
	return String(str).replace(/,/g,'\\,').replace(/;/g,'\\;').replace(/\n/g,'\\n');
}

// Consolidated DOMContentLoaded initializer
document.addEventListener('DOMContentLoaded', function() {
	// Prefill login inputs (existing code depends on elements present)
	// ...existing code...

	// Initialize dashboards and components
	if (document.getElementById('schoolDashboard')) {
		checkUserLogin();
		loadSchoolDashboard();
	}
	if (document.getElementById('profileDetails') || document.getElementById('resumeFile')) {
		// teacher dashboard
		checkUserLogin();
		loadTeacherProfile && loadTeacherProfile();
		setupDragAndDrop && setupDragAndDrop();
	}
	// Render upcoming features on teacher dashboard if present
	if (document.getElementById('upcomingFeatures')) {
		renderUpcomingFeatures('upcomingFeatures');
		renderTeacherUpcomingFeatures('upcomingFeatures');
	}
});

// --- Saved Profiles (School) ---
// Show saved teachers for the logged-in school
function viewSavedProfiles() {
    const schoolEmail = localStorage.getItem('userEmail');
    if (!schoolEmail) { showAlert('Please login as school', 'error'); return; }

    const key = 'savedTeachers_' + schoolEmail;
    const saved = JSON.parse(localStorage.getItem(key) || '[]');

    const modal = createModal('Saved Profiles');
    if (!saved.length) {
        modal.body.innerHTML = '<p>No saved profiles yet.</p>';
        modal.open();
        return;
    }

    const list = document.createElement('div');
    list.style.display = 'grid';
    list.style.gap = '12px';

    saved.forEach(email => {
        const raw = localStorage.getItem('teacherData_' + email);
        const t = raw ? JSON.parse(raw) : { fullName: email, email };
        const item = document.createElement('div');
        item.className = 'card';
        item.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                    <strong>${t.fullName || 'Unnamed'}</strong><br>
                    <small style="color:var(--dark-gray)">${t.email || ''} • ${t.mobile || ''}</small>
                </div>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-primary" data-view="${t.email}">View</button>
                    <button class="btn btn-secondary" data-remove="${t.email}">Remove</button>
                    <button class="btn" style="background:var(--primary-blue);color:#fff;" data-msg="${t.email}">Message</button>
                </div>
            </div>
        `;
        list.appendChild(item);
    });

    modal.body.appendChild(list);
    modal.open();

    list.addEventListener('click', (e) => {
        const v = e.target.getAttribute('data-view');
        const r = e.target.getAttribute('data-remove');
        const m = e.target.getAttribute('data-msg');
        if (v) showTeacherDetail(v);
        if (r) {
            removeSavedTeacher(schoolEmail, r);
            modal.close();
            viewSavedProfiles();
        }
        if (m) openMessagingThread(schoolEmail, m);
    });
}

// Remove saved teacher
function removeSavedTeacher(schoolEmail, teacherEmail) {
    const key = 'savedTeachers_' + schoolEmail;
    let arr = JSON.parse(localStorage.getItem(key) || '[]');
    arr = arr.filter(x => x !== teacherEmail);
    localStorage.setItem(key, JSON.stringify(arr));
    showAlert('Removed from saved profiles', 'success');
    loadSchoolDashboard();
}

// --- Advanced Search (School) ---
function openAdvancedSearch() {
    const modal = createModal('Advanced Search - Teachers');
    modal.body.innerHTML = `
        <form id="advSearchForm" style="display:grid;gap:10px;">
            <label>Subject<input type="text" id="adv_subject" placeholder="e.g., Mathematics"></label>
            <label>Min Experience (yrs)<input type="number" id="adv_exp_min" min="0" placeholder="0"></label>
            <label>Max Experience (yrs)<input type="number" id="adv_exp_max" min="0" placeholder="50"></label>
            <label>State<input type="text" id="adv_state" placeholder="State or city"></label>
            <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:6px;">
                <button type="button" class="btn btn-secondary" id="adv_cancel">Cancel</button>
                <button type="button" class="btn btn-primary" id="adv_search">Search</button>
            </div>
        </form>
        <div id="advResults" style="margin-top:12px;"></div>
    `;
    modal.open();
    document.getElementById('adv_cancel').onclick = () => modal.close();
    document.getElementById('adv_search').onclick = () => runAdvancedSearch(modal);
}

function runAdvancedSearch(modalRef) {
    const subject = (document.getElementById('adv_subject').value || '').toLowerCase().trim();
    const minExp = parseFloat(document.getElementById('adv_exp_min').value || '0');
    const maxExpRaw = document.getElementById('adv_exp_max').value;
    const maxExp = maxExpRaw === '' ? Infinity : parseFloat(maxExpRaw);
    const state = (document.getElementById('adv_state').value || '').toLowerCase().trim();

    const teachers = getAllTeacherData();
    const results = teachers.filter(t => {
        const subjects = (t.subjects || '').toLowerCase();
        const exp = parseFloat(t.experience || '0');
        const addr = ((t.address || '') + ' ' + (t.state || '') + ' ' + (t.city || '')).toLowerCase();
        if (subject && !subjects.includes(subject)) return false;
        if (!isNaN(minExp) && exp < minExp) return false;
        if (isFinite(maxExp) && exp > maxExp) return false;
        if (state && !addr.includes(state)) return false;
        return true;
    });

    const out = document.getElementById('advResults');
    out.innerHTML = '';
    if (!results.length) { out.innerHTML = '<p>No matching teachers found.</p>'; return; }

    results.forEach(t => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                    <strong>${t.fullName || 'Unnamed'}</strong><br>
                    <small style="color:var(--dark-gray)">${t.email || ''} • ${t.mobile || ''}</small>
                    <div style="color:var(--dark-gray);font-size:13px;">Subjects: ${t.subjects || '—'} • Exp: ${t.experience || 0} yrs</div>
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;">
                    <button class="btn btn-primary" data-view="${t.email}">View</button>
                    <button class="btn btn-secondary" data-save="${t.email}">Save</button>
                    <button class="btn" style="background:var(--primary-blue);color:#fff;" data-msg="${t.email}">Message</button>
                </div>
            </div>
        `;
        out.appendChild(card);
    });

    out.addEventListener('click', (e) => {
        const v = e.target.getAttribute('data-view');
        const s = e.target.getAttribute('data-save');
        const m = e.target.getAttribute('data-msg');
        const schoolEmail = localStorage.getItem('userEmail');
        if (v) showTeacherDetail(v);
        if (s && schoolEmail) {
            const saveKey = 'savedTeachers_' + schoolEmail;
            const arr = JSON.parse(localStorage.getItem(saveKey) || '[]');
            if (!arr.includes(s)) arr.push(s);
            localStorage.setItem(saveKey, JSON.stringify(arr));
            showAlert('Teacher saved', 'success');
            loadSchoolDashboard();
        }
        if (m) openMessagingThread(schoolEmail, m);
    });
}

// --- In-app Messaging ---
// pairKey is deterministic (school|teacher)
function pairKey(a, b) {
    return [a, b].sort().join('__||__');
}

// Open list of message threads (school view) or direct teacher threads
function openMessages() {
    const userEmail = localStorage.getItem('userEmail');
    const userType = localStorage.getItem('userType');
    if (!userEmail) { showAlert('Please login', 'error'); return; }

    const modal = createModal('Messages');
    modal.body.innerHTML = '';

    if (userType === 'school') {
        // show list of threads for this school
        const allKeys = Object.keys(localStorage).filter(k => k.startsWith('messages_'));
        const threads = [];
        allKeys.forEach(k => {
            try {
                const msgs = JSON.parse(localStorage.getItem(k) || '[]');
                if (!msgs.length) return;
                // if either side is this school, include
                const parts = k.replace('messages_','').split('__||__');
                if (parts.includes(userEmail)) threads.push({ key: k, other: parts.find(p => p !== userEmail) || parts[0], last: msgs[msgs.length-1] });
            } catch(e){}
        });

        if (!threads.length) { modal.body.innerHTML = '<p>No messages yet.</p>'; modal.open(); return; }

        const list = document.createElement('div'); list.style.display='grid'; list.style.gap='10px';
        threads.forEach(t => {
            const node = document.createElement('div');
            node.className = 'card';
            node.innerHTML = `<strong>${t.other}</strong><div style="color:var(--dark-gray);font-size:13px;">${t.last.text || ''}</div><div style="display:flex;justify-content:flex-end;margin-top:8px;"><button class="btn btn-primary" data-open="${t.key}">Open</button></div>`;
            list.appendChild(node);
        });
        modal.body.appendChild(list);
        modal.open();

        list.addEventListener('click',(e)=> {
            const k = e.target.getAttribute('data-open');
            if (k) {
                const parts = k.replace('messages_','').split('__||__');
                const other = parts.find(p => p !== userEmail) || parts[0];
                openMessagingThread(userEmail, other);
                modal.close();
            }
        });
    } else {
        // teacher view: show own threads
        const allKeys = Object.keys(localStorage).filter(k => k.startsWith('messages_'));
        const threads = [];
        allKeys.forEach(k => {
            try {
                const msgs = JSON.parse(localStorage.getItem(k) || '[]');
                if (!msgs.length) return;
                const parts = k.replace('messages_','').split('__||__');
                if (parts.includes(userEmail)) threads.push({ key: k, other: parts.find(p => p !== userEmail) || parts[0], last: msgs[msgs.length-1] });
            } catch(e){}
        });
        if (!threads.length) { modal.body.innerHTML = '<p>No messages yet.</p>'; modal.open(); return; }

        const list = document.createElement('div'); list.style.display='grid'; list.style.gap='10px';
        threads.forEach(t => {
            const node = document.createElement('div');
            node.className = 'card';
            node.innerHTML = `<strong>${t.other}</strong><div style="color:var(--dark-gray);font-size:13px;">${t.last.text || ''}</div><div style="display:flex;justify-content:flex-end;margin-top:8px;"><button class="btn btn-primary" data-open="${t.key}">Open</button></div>`;
            list.appendChild(node);
        });
        modal.body.appendChild(list);
        modal.open();

        list.addEventListener('click',(e)=> {
            const k = e.target.getAttribute('data-open');
            if (k) {
                const parts = k.replace('messages_','').split('__||__');
                const other = parts.find(p => p !== userEmail) || parts[0];
                openMessagingThread(userEmail, other);
                modal.close();
            }
        });
    }
}

// Open messaging thread between two emails (school/teacher)
function openMessagingThread(aEmail, bEmail) {
    const me = localStorage.getItem('userEmail');
    if (!me) { showAlert('Please login', 'error'); return; }
    const key = 'messages_' + pairKey(aEmail, bEmail);
    const msgs = JSON.parse(localStorage.getItem(key) || '[]');

    const modal = createModal('Messages with ' + (aEmail === me ? bEmail : aEmail));
    const container = document.createElement('div');
    container.style.display = 'grid';
    container.style.gap = '8px';
    container.innerHTML = `<div id="msgList" style="max-height:400px;overflow:auto;padding:6px;display:grid;gap:8px;"></div>
        <div style="display:flex;gap:8px;margin-top:8px;">
            <input type="text" id="msg_text" placeholder="Type a message..." style="flex:1;padding:8px;border:1px solid var(--border-color);border-radius:6px;">
            <button class="btn btn-primary" id="msg_send">Send</button>
        </div>`;
    modal.body.appendChild(container);
    modal.open();

    const renderList = () => {
        const listEl = modal.body.querySelector('#msgList');
        listEl.innerHTML = '';
        const stored = JSON.parse(localStorage.getItem(key) || '[]');
        stored.forEach(m => {
            const d = document.createElement('div');
            d.style.padding = '8px';
            d.style.borderRadius = '8px';
            d.style.background = m.from === me ? 'linear-gradient(90deg,#dbeafe,#bfdbfe)' : 'var(--light-gray)';
            d.innerHTML = `<strong style="font-size:12px;">${m.from}</strong><div style="font-size:14px;margin-top:4px;">${escapeHtml(m.text)}</div><div style="font-size:11px;color:var(--dark-gray);margin-top:4px;">${new Date(m.at).toLocaleString()}</div>`;
            listEl.appendChild(d);
        });
        listEl.scrollTop = listEl.scrollHeight;
    };

    renderList();

    modal.body.querySelector('#msg_send').onclick = () => {
        const txt = modal.body.querySelector('#msg_text').value.trim();
        if (!txt) return;
        const msg = { from: me, to: (aEmail === me ? bEmail : aEmail), text: txt, at: new Date().toISOString() };
        const arr = JSON.parse(localStorage.getItem(key) || '[]');
        arr.push(msg);
        localStorage.setItem(key, JSON.stringify(arr));
        modal.body.querySelector('#msg_text').value = '';
        renderList();
    };
}

// small helper to avoid XSS in messages
function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function (m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]; });
}
