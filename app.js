function navigateTo(pageId) {
            // Hide all pages
            document.querySelectorAll('.page-section').forEach(section => {
                section.classList.remove('active');
            });

            // Show requested page
            const target = document.getElementById('page-' + pageId);
            if (target) {
                target.classList.add('active');
            }

            // Update navigation styles
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('text-blue-600', 'border-b-2', 'border-blue-600');
                link.classList.add('text-gray-600');
            });

            const activeNav = document.getElementById('nav-' + pageId);
            if (activeNav) {
                activeNav.classList.add('text-blue-600', 'border-b-2', 'border-blue-600');
                activeNav.classList.remove('text-gray-600');
            }

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

document.addEventListener("DOMContentLoaded", function () {
            const authModalElement = document.getElementById("authModal");
            const loginView = document.getElementById("loginView");
            const registerView = document.getElementById("registerView");
            const authMessage = document.getElementById("authMessage");

            function showAuthView(view) {
                const isLogin = view === "login";
                loginView.classList.toggle("d-none", !isLogin);
                registerView.classList.toggle("d-none", isLogin);
                authMessage.className = "alert d-none mt-3 mb-0";
                authMessage.textContent = "";
                document.getElementById("authModalTitle").textContent = isLogin ? "Hisobingizga kiring" : "Hisob yarating";
            }

            document.getElementById("showRegister").addEventListener("click", () => showAuthView("register"));
            document.getElementById("showLogin").addEventListener("click", () => showAuthView("login"));

            authModalElement.addEventListener("show.bs.modal", function (event) {
                const trigger = event.relatedTarget;
                showAuthView(trigger?.getAttribute("data-auth-view") || "login");
            });

            authModalElement.addEventListener("hidden.bs.modal", function () {
                authModalElement.querySelectorAll("form").forEach(form => {
                    form.reset();
                    form.classList.remove("was-validated");
                });
                authMessage.className = "alert d-none mt-3 mb-0";
                authMessage.textContent = "";
            });

            document.getElementById("loginForm").addEventListener("submit", function (event) {
                event.preventDefault();
                event.stopPropagation();
                this.classList.add("was-validated");
                if (!this.checkValidity()) return;
                authMessage.className = "alert alert-success mt-3 mb-0";
                authMessage.textContent = "Forma to'g'ri to'ldirildi. Haqiqiy kirish uchun backend ulash kerak.";
            });

            document.getElementById("registerForm").addEventListener("submit", function (event) {
                event.preventDefault();
                event.stopPropagation();
                const password = document.getElementById("registerPassword");
                const confirm = document.getElementById("registerPasswordConfirm");
                confirm.setCustomValidity(password.value === confirm.value ? "" : "Parollar mos emas");
                this.classList.add("was-validated");
                if (!this.checkValidity()) return;
                authMessage.className = "alert alert-success mt-3 mb-0";
                authMessage.textContent = "Ro'yxatdan o'tish formasi to'g'ri to'ldirildi. Saqlash uchun backend ulash kerak.";
            });
        });

document.addEventListener('DOMContentLoaded', () => {
    const $ = (selector, root = document) => root.querySelector(selector);
    const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
    const detailModalEl = $('#listingDetailModal');
    const detailModal = detailModalEl ? bootstrap.Modal.getOrCreateInstance(detailModalEl) : null;
    const authModalEl = $('#authModal');
    const authModal = authModalEl ? bootstrap.Modal.getOrCreateInstance(authModalEl) : null;
    let selectedListing = null;

    // Featured and all-listing cards share one detail action.
    function getCardData(button) {
        const card = button.closest('.group, .bg-white.rounded-2xl, .bg-white.rounded-2xl.border, .bg-white.rounded-2xl.border.shadow-sm') || button.closest('div');
        const scope = button.closest('.p-5, .p-6') || card;
        const title = $('h3, h4', scope) || $('h3, h4', card);
        const price = [...(scope || card).querySelectorAll('span')].find(el => /\$\s?\d/.test(el.textContent));
        const image = card.querySelector('img');
        const text = (scope || card).innerText || '';
        const location = text.split('\n').find(line => /Toshkent|Chilonzor|Yunusobod|Ulug|Yakkasaroy|Samarqand|Andijon|Buxoro/i.test(line)) || 'Manzil e’londa ko‘rsatilgan';
        return {
            title: title?.textContent.trim() || 'Ijara uyi',
            price: price?.textContent.trim().replace(/\s+/g, ' ') || 'Narx kelishiladi',
            image: image?.src || '',
            location,
            description: text.replace(/\s+/g, ' ').trim()
        };
    }

    function showDetails(button) {
        selectedListing = getCardData(button);
        const safe = value => String(value).replace(/[&<>"']/g, ch => ({
            '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
        }[ch]));
        $('#listingDetailContent').innerHTML = `
            ${selectedListing.image ? `<img src="${safe(selectedListing.image)}" alt="${safe(selectedListing.title)}" class="img-fluid w-100 rounded-3 mb-3" style="max-height:320px;object-fit:cover">` : ''}
            <div class="d-flex flex-wrap justify-content-between gap-2 align-items-center">
                <h4 class="fw-bold mb-1">${safe(selectedListing.title)}</h4>
                <span class="fs-4 fw-bold text-primary">${safe(selectedListing.price)}</span>
            </div>
            <p class="text-secondary mt-2 mb-2"><i class="fa-solid fa-location-dot text-primary me-2"></i>${safe(selectedListing.location)}</p>
            <p class="mb-0">${safe(selectedListing.description)}</p>
            <div class="row g-3 mt-2">
                <div class="col-4"><div class="bg-light rounded-3 p-3 text-center"><i class="fa-solid fa-bed text-primary"></i><div class="small mt-1">Xonalar</div></div></div>
                <div class="col-4"><div class="bg-light rounded-3 p-3 text-center"><i class="fa-solid fa-bath text-primary"></i><div class="small mt-1">Vannaxona</div></div></div>
                <div class="col-4"><div class="bg-light rounded-3 p-3 text-center"><i class="fa-solid fa-house text-primary"></i><div class="small mt-1">Ijara</div></div></div>
            </div>`;
        detailModal?.show();
    }
    $$( '.listing-detail-btn').forEach(button => button.addEventListener('click', () => showDetails(button)));

    // Publish button asks the visitor to sign in / create an account.
    $('#publishListingBtn')?.addEventListener('click', () => {
        if (authModalEl) {
            $('#showRegister')?.click();
            authModal.show();
        }
    });

    // Hero search filters listing cards using selected area, room count and price.
    const homeSearch = $$('.home-search-select');
    const searchButton = $$('button[onclick]').find(button => (button.getAttribute('onclick') || '').includes("navigateTo('listings')"));
    function runHomeSearch() {
        const [areaSelect, roomSelect, priceSelect] = homeSearch;
        const area = areaSelect?.value || 'Barchasi';
        const rooms = roomSelect?.value || 'Barchasi';
        const price = priceSelect?.value || 'Barchasi';
        navigateTo('listings');
        filterListingCards({ area, rooms, price });
    }
    if (searchButton) {
        searchButton.removeAttribute('onclick');
        searchButton.addEventListener('click', runHomeSearch);
    }

    const listingCards = () => $$('#page-listings .lg\\:col-span-3 > div');
    function filterListingCards(options = {}) {
        const cards = listingCards();
        const sidebar = $('#page-listings');
        const checks = $$('input[type="checkbox"]', sidebar);
        const selectedTypes = checks.slice(0, 3).filter(x => x.checked).map(x => x.parentElement.innerText.trim());
        const selectedAmenities = checks.slice(3).filter(x => x.checked).map(x => x.parentElement.innerText.trim());
        const minInput = $('input[placeholder="Min"]', sidebar);
        const maxInput = $('input[placeholder="Maks"]', sidebar);
        const min = Number(minInput?.value) || 0;
        const max = Number(maxInput?.value) || Infinity;
        cards.forEach(card => {
            const content = (card.innerText || '').toLowerCase();
            const priceMatch = content.match(/\$\s?([\d,]+)/);
            const amount = priceMatch ? Number(priceMatch[1].replace(/,/g, '')) : 0;
            const areaOk = !options.area || options.area === 'Barchasi' || content.includes(options.area.toLowerCase().replace(' shahar',''));
            const roomOk = !options.rooms || options.rooms === 'Barchasi' || content.includes(options.rooms.replace(' xonali',' xona').toLowerCase()) || content.includes(options.rooms.toLowerCase());
            const priceRange = options.price || 'Barchasi';
            let homePriceOk = true;
            const range = priceRange.match(/\$?(\d+)\s*-\s*\$?(\d+)/);
            if (range) homePriceOk = amount >= +range[1] && amount <= +range[2];
            else if (/\$?\d+\+/.test(priceRange)) homePriceOk = amount >= Number(priceRange.replace(/\D/g,''));
            const typeOk = selectedTypes.length === 0 || selectedTypes.some(type => content.includes(type.toLowerCase().split('/')[0].trim()));
            const amenityOk = selectedAmenities.every(item => content.includes(item.toLowerCase()));
            const sidebarPriceOk = amount >= min && amount <= max;
            card.style.display = areaOk && roomOk && homePriceOk && typeOk && amenityOk && sidebarPriceOk ? '' : 'none';
        });
        let empty = $('#noListingsFound');
        if (!empty) {
            empty = document.createElement('p');
            empty.id = 'noListingsFound';
            empty.className = 'col-span-full text-center text-secondary py-5';
            empty.textContent = 'Tanlangan shartlarga mos e’lon topilmadi.';
            $('#page-listings .lg\\:col-span-3')?.append(empty);
        }
        empty.style.display = cards.some(card => card.style.display !== 'none') ? 'none' : 'block';
    }
    $('#applyFilters')?.addEventListener('click', () => filterListingCards());
    $('#resetFilters')?.addEventListener('click', () => {
        $$('#page-listings input[type="checkbox"]').forEach((input, index) => input.checked = index < 3 ? false : false);
        const min = $('input[placeholder="Min"]', $('#page-listings'));
        const max = $('input[placeholder="Maks"]', $('#page-listings'));
        if (min) min.value = '';
        if (max) max.value = '';
        listingCards().forEach(card => card.style.display = '');
        $('#noListingsFound')?.remove();
    });

    // Contact button in detail modal takes the visitor to the contact section.
    $('#detailContactBtn')?.addEventListener('click', () => {
        detailModal?.hide();
        navigateTo('contact');
        $('#page-contact')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Contact form gives a clear on-page confirmation.
    const contactForm = $('#page-contact form');
    contactForm?.removeAttribute('onsubmit');
    contactForm?.addEventListener('submit', event => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;
        let notice = $('#contactSuccess');
        if (!notice) {
            notice = document.createElement('div');
            notice.id = 'contactSuccess';
            notice.className = 'alert alert-success mt-3';
            contactForm.append(notice);
        }
        notice.textContent = 'Xabaringiz qabul qilindi! Tez orada siz bilan bog‘lanamiz.';
        contactForm.reset();
    });

    // Footer placeholder links should not jump to the top of the page.
    $$('footer a[href="#"]').forEach(link => link.addEventListener('click', event => {
        event.preventDefault();
        const label = link.textContent.trim();
        if (/Toshkent|Samarqand|Andijon/i.test(label)) {
            navigateTo('listings');
            filterListingCards({ area: label });
        }
    }));
});
