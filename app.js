import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, updateDoc, doc, query, orderBy } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// TODO: REPlACE THIS WITH YOUR ACTUAL FIREBASE CONFIG
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const jobsCollection = collection(db, "jobs");

// Application Logic and State
const app = {
    currentLanguage: 'en',
    role: null, // 'owner' or 'worker'
    jobs: [], // Will now be synced from Firebase
    workerOnline: true,
    workerProfile: null, // store worker profile
    activeWorkerTab: 'find', // 'find' or 'my'
    unsubscribeSnapshot: null, // To cancel listener when offline

    init() {
        // Load worker profile from local storage if exists
        const savedProfile = localStorage.getItem('quickhire_worker_profile');
        if (savedProfile) {
            this.workerProfile = JSON.parse(savedProfile);
        }

        this.cacheDOM();
        this.bindEvents();
        this.applyTranslations();
        
        // Expose to window immediately since we use type="module" which encapsulates scope
        window.app = this;
    },

    cacheDOM() {
        this.langSwitcher = document.getElementById('language-switcher');
        this.viewLogin = document.getElementById('view-login');
        this.viewOwner = document.getElementById('view-owner');
        this.viewWorker = document.getElementById('view-worker');
        this.logoutBtn = document.getElementById('logout-btn');
        this.postJobModal = document.getElementById('modal-post-job');
        
        this.ownerJobsList = document.getElementById('owner-jobs-list');
        this.workerJobsList = document.getElementById('worker-jobs-list');
        this.workerEmptyState = document.getElementById('worker-empty-state');
        this.workerProfileView = document.getElementById('worker-profile-view');
        this.statEarnings = document.getElementById('stat-earnings');
        
        // Gamification IDs
        this.idWorkerName = document.getElementById('id-worker-name');
        this.idWorkerSkill = document.getElementById('id-worker-skill');
        this.idWorkerNumber = document.getElementById('id-worker-number');
        this.idWorkerTier = document.getElementById('id-worker-tier');
        this.levelFraction = document.getElementById('level-fraction');
        this.levelProgressFill = document.getElementById('level-progress-fill');
        this.levelSubtitle = document.getElementById('level-subtitle');
    },

    bindEvents() {
        this.langSwitcher.addEventListener('change', (e) => {
            this.currentLanguage = e.target.value;
            this.applyTranslations();
        });
        
        this.logoutBtn.addEventListener('click', () => {
            this.logout();
        });
    },

    // i18n Logic
    t(key) {
        return window.translations[this.currentLanguage][key] || key;
    },

    applyTranslations() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.innerText = this.t(key);
        });
        
        // Render lists to apply translations to dynamic content
        if(this.role === 'owner') this.renderOwnerJobs();
        if(this.role === 'worker') this.renderWorkerJobs();
    },

    // Navigation / Auth Mock
    login(selectedRole) {
        this.role = selectedRole;
        this.viewLogin.classList.add('hidden');
        this.logoutBtn.classList.remove('hidden');

        if (this.role === 'owner') {
            document.body.classList.remove('dark-theme');
            this.viewOwner.classList.remove('hidden');
            this.setupFirebaseListener();
        } else {
            document.body.classList.add('dark-theme');
            // Check if worker profile exists
            if (!this.workerProfile) {
                document.getElementById('modal-worker-profile').classList.remove('hidden');
            } else {
                this.showWorkerDashboard();
            }
        }
    },

    showWorkerDashboard() {
        this.viewWorker.classList.remove('hidden');
        this.workerOnline = document.getElementById('availability-toggle').checked;
        this.setupFirebaseListener();
    },

    logout() {
        this.role = null;
        this.viewOwner.classList.add('hidden');
        this.viewWorker.classList.add('hidden');
        this.logoutBtn.classList.add('hidden');
        this.viewLogin.classList.remove('hidden');
        this.jobs = []; // clear local jobs
        document.body.classList.remove('dark-theme');
        
        // Disconnect listener to save bandwidth
        if (this.unsubscribeSnapshot) {
            this.unsubscribeSnapshot();
            this.unsubscribeSnapshot = null;
        }
    },

    // 🚀 Firebase Realtime Integration
    setupFirebaseListener() {
        // Query jobs ordered by timestamp descending (newest first)
        const q = query(jobsCollection, orderBy("timestampMs", "desc"));
        
        this.unsubscribeSnapshot = onSnapshot(q, (snapshot) => {
            const fetchedJobs = [];
            let newJobsArrived = false;

            snapshot.docChanges().forEach((change) => {
                if (change.type === "added" && this.jobs.length > 0) {
                    const newJobData = change.doc.data();
                    if (this.role === 'worker' && newJobData.status === 'pending' && this.workerProfile) {
                        const workerSkillKey = 'type_' + this.workerProfile.skill;
                        if (newJobData.typeKey === workerSkillKey) {
                            newJobsArrived = true;
                        }
                    }
                }
            });

            if (newJobsArrived) {
                this.showToast("Skill Match Found!", "A new job just appeared in your feed.");
            }

            snapshot.forEach((doc) => {
                fetchedJobs.push({ id: doc.id, ...doc.data() });
            });
            
            this.jobs = fetchedJobs;
            
            // Re-render UIs with updated cloud data
            if(this.role === 'owner') this.renderOwnerJobs();
            if(this.role === 'worker') {
                if (this.activeWorkerTab === 'profile') {
                    this.renderWorkerProfile();
                } else {
                    this.renderWorkerJobs();
                }
            }
        }, (error) => {
            console.error("Firebase Error! Are your API keys set and rules open?", error);
            // Optionally show error state in UI
        });
    },

    showToast(title, message) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <div class="toast-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
                ${title}
            </div>
            <div class="toast-message">${message}</div>
        `;
        container.appendChild(toast);
        // animate in
        setTimeout(() => toast.classList.add('show'), 10);
        // remove after 4s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 4000);
    },

    // Owner Functions
    showPostJobModal() {
        this.postJobModal.classList.remove('hidden');
    },

    hideModals() {
        this.postJobModal.classList.add('hidden');
    },

    async submitJob() {
        const typeSelect = document.getElementById('job-type');
        const wageInput = document.getElementById('job-wage');
        const urgencySelect = document.getElementById('job-urgency');

        const newJob = {
            typeKey: 'type_' + typeSelect.value, // translation key
            wage: Number(wageInput.value),
            urgencyKey: 'urgency_' + urgencySelect.value, // translation key
            status: 'pending',
            timestampStr: new Date().toLocaleTimeString(),
            timestampMs: Date.now() // for precise sorting
        };

        // Instantly close modal while request is sent
        this.hideModals();

        try {
            // Write to Firebase Firestore cloud!
            await addDoc(jobsCollection, newJob);
            // You don't need to update local arrays because onSnapshot pulls it automatically!
        } catch (e) {
            console.error("Error adding document: ", e);
            alert("Error posting job. Have you setup the Firebase DB?");
        }
    },

    renderOwnerJobs() {
        this.ownerJobsList.innerHTML = '';
        
        if (this.jobs.length === 0) {
            this.ownerJobsList.innerHTML = `<div class="empty-state"><p>No jobs posted yet.</p></div>`;
            return;
        }

        this.jobs.forEach(job => {
            const el = document.createElement('div');
            el.className = 'job-card';
            
            let statusBadge = `<span class="badge pending"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> ${this.t('status_pending')}</span>`;
            if (job.status === 'accepted') {
                statusBadge = `<span class="badge accepted"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> ${this.t('status_accepted')}</span>`;
            }

            el.innerHTML = `
                <div class="job-info">
                    <div class="job-type-wrapper">
                        <div class="job-icon-mini">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                        </div>
                        <div class="job-title">${this.t(job.typeKey)}</div>
                    </div>
                    <div class="job-meta">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        <span>${this.t(job.urgencyKey)}</span>
                        <span>•</span>
                        <span>${job.timestampStr}</span>
                    </div>
                    <div style="margin-top: 0.25rem">
                        ${statusBadge}
                    </div>
                </div>
                <div class="job-actions">
                    <div class="wage-badge">${this.t('rupees')} ${job.wage}</div>
                </div>
            `;
            this.ownerJobsList.appendChild(el);
        });
    },

    // Worker Functions
    toggleWorkerStatus(isOnline) {
        this.workerOnline = isOnline;
        const textEl = document.getElementById('availability-text');
        
        if (isOnline) {
            textEl.innerText = this.t('status_online');
            textEl.className = 'status-active';
            this.renderWorkerJobs();
        } else {
            textEl.innerText = this.t('status_offline');
            textEl.className = 'status-inactive';
            this.workerJobsList.innerHTML = '';
            this.workerEmptyState.style.display = 'none'; // hide spinner when offline
        }
    },

    async acceptJob(jobId) {
        try {
            // Update the specific job document in Firestore realtime
            const jobRef = doc(db, "jobs", jobId);
            await updateDoc(jobRef, {
                status: 'accepted',
                workerId: this.workerProfile.id,
                workerName: this.workerProfile.name
            });
            // Result is automatically pulled via onSnapshot!
        } catch (e) {
            console.error("Error updating document: ", e);
            alert("Error accepting job");
        }
    },

    saveWorkerProfile() {
        const name = document.getElementById('worker-name').value;
        const phone = document.getElementById('worker-phone').value;
        const skill = document.getElementById('worker-skill').value;
        
        if (!name || !phone) {
            alert("Please fill all details!");
            return;
        }

        this.workerProfile = {
            id: 'worker_' + Date.now(),
            name: name,
            phone: phone,
            skill: skill
        };
        
        localStorage.setItem('quickhire_worker_profile', JSON.stringify(this.workerProfile));
        document.getElementById('modal-worker-profile').classList.add('hidden');
        
        this.showWorkerDashboard();
    },

    switchWorkerTab(tab) {
        this.activeWorkerTab = tab;
        const findBtn = document.getElementById('tab-find-jobs');
        const myBtn = document.getElementById('tab-my-jobs');
        const profileBtn = document.getElementById('tab-profile');
        
        findBtn.className = 'btn-outline';
        myBtn.className = 'btn-outline';
        if (profileBtn) profileBtn.className = 'btn-outline';
        
        if (tab === 'find') {
            findBtn.className = 'btn-primary';
            this.workerProfileView.classList.add('hidden');
            this.workerJobsList.classList.remove('hidden');
            this.renderWorkerJobs();
        } else if (tab === 'my') {
            myBtn.className = 'btn-primary';
            this.workerProfileView.classList.add('hidden');
            this.workerJobsList.classList.remove('hidden');
            this.renderWorkerJobs();
        } else if (tab === 'profile') {
            if (profileBtn) profileBtn.className = 'btn-primary';
            this.workerJobsList.classList.add('hidden');
            this.workerProfileView.classList.remove('hidden');
            this.renderWorkerProfile();
        }
    },

    renderWorkerProfile() {
        if (!this.workerProfile) return;
        
        // Calculate Total Earnings and Jobs
        const myAcceptedJobs = this.jobs.filter(j => j.status === 'accepted' && j.workerId === this.workerProfile.id);
        const totalEarnings = myAcceptedJobs.reduce((sum, job) => sum + (Number(job.wage) || 0), 0);
        const totalJobs = myAcceptedJobs.length;
        
        if (this.statEarnings) {
            this.statEarnings.innerText = `₹${totalEarnings}`;
        }
        
        // Populate SVG Ring Earnings
        const circle = document.getElementById('earnings-circle');
        const percentText = document.getElementById('earnings-percent');
        const goal = 2000;
        const earningsPercent = Math.min((totalEarnings / goal) * 100, 100);
        
        if (circle && percentText) {
            circle.style.strokeDasharray = `${earningsPercent}, 100`;
            percentText.innerText = `${Math.round(earningsPercent)}%`;
        }
        
        // Populate Digital ID
        if (this.idWorkerName) this.idWorkerName.innerText = this.workerProfile.name;
        if (this.idWorkerSkill) this.idWorkerSkill.innerText = this.t('type_' + this.workerProfile.skill);
        if (this.idWorkerNumber) this.idWorkerNumber.innerText = 'ID: #' + this.workerProfile.id.slice(-5);
        
        // Gamification Logic
        let tier = 'Bronze';
        let threshold = 5;
        let prevThreshold = 0;
        
        if (totalJobs >= 15) {
            tier = 'Gold'; threshold = 30; prevThreshold = 15;
        } else if (totalJobs >= 5) {
            tier = 'Silver'; threshold = 15; prevThreshold = 5;
        }
        
        if (this.idWorkerTier) this.idWorkerTier.innerText = tier + ' Level';
        
        const jobsInTier = totalJobs - prevThreshold;
        const tierSize = threshold - prevThreshold;
        const progressPercent = Math.min((jobsInTier / tierSize) * 100, 100);
        
        if (this.levelFraction) this.levelFraction.innerText = `${totalJobs}/${threshold} Jobs`;
        if (this.levelProgressFill) this.levelProgressFill.style.width = `${progressPercent}%`;
        
        if (this.levelSubtitle) {
            const needed = threshold - totalJobs;
            if (needed > 0) {
                this.levelSubtitle.innerText = `Complete ${needed} more jobs to reach ${tier === 'Bronze' ? 'Silver' : 'Gold'}!`;
            } else {
                this.levelSubtitle.innerText = `You are a top-tier worker! Keep it up!`;
            }
        }
    },

    renderWorkerJobs() {
        // clear old jobs (excluding empty state)
        const cards = this.workerJobsList.querySelectorAll('.job-card');
        cards.forEach(c => c.remove());

        if (!this.workerOnline) return;

        let displayJobs = [];

        if (this.activeWorkerTab === 'find') {
            // Show all pending jobs
            displayJobs = this.jobs.filter(j => j.status === 'pending');
        } else if (this.activeWorkerTab === 'my') {
            // Jobs accepted by this specific worker
            displayJobs = this.jobs.filter(j => j.status === 'accepted' && j.workerId === this.workerProfile.id);
        }

        if (displayJobs.length === 0) {
            this.workerEmptyState.style.display = 'block';
            if (this.activeWorkerTab === 'my') {
                this.workerEmptyState.querySelector('p').innerText = this.t('no_my_jobs') || "You haven't accepted any jobs yet.";
                this.workerEmptyState.querySelector('.radar-wrapper').style.display = 'none';
            } else {
                this.workerEmptyState.querySelector('p').innerText = this.t('waiting_for_jobs');
                this.workerEmptyState.querySelector('.radar-wrapper').style.display = 'block';
            }
        } else {
            this.workerEmptyState.style.display = 'none';
            
            displayJobs.forEach(job => {
                const el = document.createElement('div');
                el.className = 'job-card';

                let actionHtml = '';
                if (job.status === 'pending') {
                    // Slide to Accept Interface
                    actionHtml = `
                    <div class="swipe-btn-wrapper" data-id="${job.id}">
                        <div class="swipe-btn-bg"></div>
                        <div class="swipe-btn-text">Slide to Accept</div>
                        <div class="swipe-thumb">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><polyline points="9 18 15 12 9 6"></polyline></svg>
                        </div>
                    </div>`;
                } else if (job.status === 'accepted') {
                     actionHtml = `<span class="badge accepted" style="padding: 0.75rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> ${this.t('status_accepted')}</span>`;
                }

                // Smart Match Logic
                let smartMatchHtml = '';
                const workerSkillKey = 'type_' + this.workerProfile.skill;
                if (job.status === 'pending' && job.typeKey === workerSkillKey) {
                    smartMatchHtml = `<span class="badge smart-match" style="margin-left:auto;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px;height:14px;margin-right:2px;vertical-align:text-bottom"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> Skill Match</span>`;
                }

                el.innerHTML = `
                    <div class="job-info" style="width: 100%;">
                        <div class="job-type-wrapper" style="display:flex; justify-content:space-between; width:100%;">
                            <div style="display:flex; align-items:center; gap:0.75rem;">
                                <div class="job-icon-mini">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                                </div>
                                <div class="job-title">${this.t(job.typeKey)}</div>
                            </div>
                            ${smartMatchHtml}
                        </div>
                        <div class="job-meta">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                            <span>${this.t(job.urgencyKey)}</span>
                            <span>•</span>
                            <span class="wage-badge" style="padding: 0.1rem 0.5rem; font-size: 0.85rem; border-width: 1px;">${this.t('rupees')} ${job.wage}</span>
                        </div>
                    </div>
                    <div class="job-actions">
                        ${actionHtml}
                    </div>
                `;
                this.workerJobsList.appendChild(el);
            });
            
            // Re-initialize swiper events
            this.initSwipers();
        }
    },
    
    initSwipers() {
        const swipers = document.querySelectorAll('.swipe-btn-wrapper:not(.initialized)');
        swipers.forEach(wrapper => {
            wrapper.classList.add('initialized');
            const thumb = wrapper.querySelector('.swipe-thumb');
            const bg = wrapper.querySelector('.swipe-btn-bg');
            let isDragging = false;
            let startX = 0;
            const maxDrag = 156;

            const onMove = (e) => {
                if (!isDragging) return;
                const currentX = e.type.includes('mouse') ? e.pageX : e.touches[0].pageX;
                let moveX = currentX - startX;
                if (moveX < 0) moveX = 0;
                if (moveX > maxDrag) moveX = maxDrag;

                thumb.style.transform = `translateX(${moveX}px)`;
                bg.style.width = `calc(${(moveX / maxDrag) * 100}% + 20px)`;

                if (moveX >= maxDrag - 5) {
                    endDrag(true);
                }
            };

            const endDrag = (accepted = false) => {
                isDragging = false;
                document.removeEventListener('mousemove', onMove);
                document.removeEventListener('touchmove', onMove);
                document.removeEventListener('mouseup', endDrag);
                document.removeEventListener('touchend', endDrag);

                if (accepted === true) {
                    wrapper.classList.add('accepted');
                    setTimeout(() => {
                        app.acceptJob(wrapper.getAttribute('data-id'));
                    }, 400);
                } else {
                    thumb.style.transform = 'translateX(0)';
                    bg.style.width = '0%';
                }
            };

            const startDrag = (e) => {
                isDragging = true;
                startX = e.type.includes('mouse') ? e.pageX : e.touches[0].pageX;
                document.addEventListener('mousemove', onMove);
                document.addEventListener('touchmove', onMove);
                document.addEventListener('mouseup', endDrag);
                document.addEventListener('touchend', endDrag);
            };

            thumb.addEventListener('mousedown', startDrag);
            thumb.addEventListener('touchstart', startDrag, { passive: true });
        });
    }
};

// Start app
window.onload = () => {
    app.init();
};
