(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{constructor(e){this.parent=e}getHTML(){return`
            <div class="col-12 col-sm-6 col-lg-4 col-xxl-3 mb-4">
                <div class="card card-sanrio h-100 text-center">
                    <div class="card-img-wrapper">
                        <img class="img-fluid" style="max-height: 140px; object-fit: contain;" alt="">
                    </div>

                    <div class="card-body d-flex flex-column p-3">
                        <span class="fw-bold small d-block mb-1 sanrio-category" data-field="category"></span>
                        <h5 class="card-title fw-bold mb-2" data-field="name"></h5>
                        <p class="card-text text-muted small mb-3" data-field="shortDesc"></p>

                        <div class="sanrio-actions mt-auto">
                            <button type="button" class="btn sanrio-action" data-action="details">
                                Подробнее
                            </button>
                            <button type="button" class="btn sanrio-action sanrio-action-edit" data-action="edit">
                                Редактировать
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `}render(e,t,n){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML());let r=this.parent.lastElementChild;for(let t of r.querySelectorAll(`[data-field]`))t.textContent=e[t.dataset.field]??``;let i=r.querySelector(`img`);i.alt=e.name??``,e.src?(i.addEventListener(`error`,()=>{i.hidden=!0},{once:!0}),i.src=e.src):i.hidden=!0,r.querySelector(`[data-action="details"]`).addEventListener(`click`,()=>t(e.id)),r.querySelector(`[data-action="edit"]`).addEventListener(`click`,()=>n(e.id))}},t=class{constructor(e){this.parent=e}getHTML(){return`
            <div class="card card-sanrio mx-auto my-3 p-4" style="max-width: 650px;">
                <div class="row align-items-center g-3">
                    <div class="col-12 col-sm-5 text-center">
                        <img class="img-fluid" style="max-height: 200px; object-fit: contain;" alt="">
                    </div>

                    <div class="col-12 col-sm-7">
                        <span class="small fw-bold d-block mb-1 sanrio-category" data-field="category"></span>
                        <h3 class="fw-bold mb-2" data-field="name"></h3>
                        <p class="text-muted small mb-3" data-field="shortDesc"></p>

                        <p class="mb-1 small"><strong>День рождения:</strong> <span data-field="birthday"></span></p>
                        <p class="mb-3 small"><strong>Увлечения:</strong> <span data-field="hobby"></span></p>

                        <div class="alert alert-sanrio small p-2 mb-3" role="alert">
                            <strong>Послание:</strong> <span data-field="quote"></span>
                        </div>

                        <div class="sanrio-actions">
                            <button id="back-btn" type="button" class="btn sanrio-action sanrio-action-back">Назад к списку</button>
                            <button id="delete-btn" type="button" class="btn sanrio-action">Удалить</button>
                        </div>
                        <p id="delete-status" class="small mt-2 mb-0" role="status" hidden></p>
                    </div>
                </div>
            </div>
        `}render(e,t){this.parent.insertAdjacentHTML(`beforeend`,this.getHTML());let n=this.parent.lastElementChild;for(let t of n.querySelectorAll(`[data-field]`))t.textContent=e[t.dataset.field]??`—`;let r=n.querySelector(`img`);r.alt=e.name??``,e.src?(r.addEventListener(`error`,()=>{r.hidden=!0},{once:!0}),r.src=e.src):r.hidden=!0,n.querySelector(`#back-btn`).addEventListener(`click`,t)}};async function n(e,t){let n;try{n=await fetch(e,t)}catch{throw Error(`Браузер не смог получить ответ от API.`)}if(!n.ok){let e=(await n.json().catch(()=>null))?.error??`Сервер отклонил запрос`;throw Error(`${e} (HTTP ${n.status})`)}return n.status===204?null:n.json()}function r(e){return n(e)}function i(e,t,r){return n(t,{method:e,headers:{"Content-Type":`application/json`},body:JSON.stringify(r)})}function a(e){return n(e,{method:`DELETE`})}var o=`/characters`;function s({name:e=``,category:t=`all`}={}){let n=new URLSearchParams;e.trim()&&n.set(`name`,e.trim()),t!==`all`&&n.set(`category`,t);let r=n.toString();return r?`${o}?${r}`:o}function c(e){return`${o}/${e}`}var l=class{constructor(e,t,n){this.parent=e,this.id=t,this.onBack=n}getHTML(){return`
            <header class="d-flex justify-content-between align-items-center py-3 px-4 mb-4">
                <span class="fs-5 fw-bold sanrio-title">Sanrio Characters</span>
                <button id="product-home-btn" type="button" class="btn btn-sm btn-outline-sanrio">Домой</button>
            </header>
            <div class="container pb-5">
                <div id="detail-container"></div>
            </div>
        `}addDeleteListener(e,t,n){let r=e.querySelector(`#delete-btn`),i=e.querySelector(`#back-btn`),o=e.querySelector(`#delete-status`),s=[r,i,t];r.addEventListener(`click`,async()=>{if(window.confirm(`Удалить карточку «${n.name}»?`)){s.forEach(e=>{e.disabled=!0}),o.textContent=`Удаление персонажа…`,o.hidden=!1;try{await a(c(this.id)),e.isConnected&&this.onBack()}catch(t){e.isConnected&&(o.textContent=t.message)}finally{s.forEach(e=>{e.disabled=!1})}}})}async render(){this.parent.innerHTML=this.getHTML();let e=this.parent.querySelector(`#product-home-btn`);e.addEventListener(`click`,this.onBack);let n=this.parent.querySelector(`#detail-container`);n.textContent=`Загрузка персонажа…`;try{let i=await r(c(this.id));if(!n.isConnected)return;n.replaceChildren(),new t(n).render(i,this.onBack),this.addDeleteListener(n,e,i)}catch(e){n.isConnected&&(n.textContent=e.message)}}},u=[{name:`name`,label:`Имя персонажа`,required:!0},{name:`category`,label:`Категория`,required:!0},{name:`src`,label:`Путь к изображению`},{name:`shortDesc`,label:`Краткое описание`,multiline:!0,required:!0},{name:`birthday`,label:`День рождения`},{name:`hobby`,label:`Увлечения`,multiline:!0},{name:`quote`,label:`Послание`,multiline:!0}],d=class{constructor(e,{id:t=null,onBack:n,onSaved:r}){this.parent=e,this.id=t,this.onBack=n,this.onSaved=r,this.character=null}getHTML(e){return`
            <main class="container py-4">
                <div class="card card-sanrio mx-auto p-4" style="max-width: 650px;">
                    <h1 class="h4 mb-4">
                        ${e?`Редактировать персонажа`:`Добавить персонажа`}
                    </h1>
                    <form id="character-form">
                        <p id="character-form-status" role="status" hidden></p>
                        <fieldset ${e?`disabled`:``}>
                            ${u.map(({name:e,label:t,multiline:n,required:r})=>{let i=`id="field-${e}" name="${e}" class="form-control"${r?` required`:``}`;return`
                                    <div class="mb-3">
                                        <label for="field-${e}" class="form-label">${t}</label>
                                        ${n?`<textarea ${i} rows="2"></textarea>`:`<input ${i} type="text">`}
                                    </div>
                                `}).join(``)}
                        </fieldset>
                        <div class="sanrio-actions">
                            <button id="character-form-back" type="button" class="btn sanrio-action">
                                Назад к списку
                            </button>
                            <button id="character-form-save" type="submit"
                                    class="btn sanrio-action sanrio-action-edit" ${e?`disabled`:``}>
                                Сохранить
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        `}getValues(e,t){let n={};for(let{name:r,label:i,required:a}of u){let o=e.elements.namedItem(r).value.trim();if(a&&!o)throw Error(`Заполни поле «${i}».`);if(!(t&&o===(this.character[r]??``).trim())){if(t&&!o)throw Error(`Поле «${i}» нельзя оставить пустым.`);o&&(n[r]=o)}}return n}async render(){let e=this.id!==null;this.parent.innerHTML=this.getHTML(e);let t=this.parent.querySelector(`#character-form`),n=t.querySelector(`fieldset`),a=t.querySelector(`#character-form-status`),o=t.querySelector(`#character-form-back`),l=t.querySelector(`#character-form-save`);if(o.addEventListener(`click`,this.onBack),t.addEventListener(`submit`,async r=>{if(r.preventDefault(),!l.disabled){a.hidden=!1,a.classList.remove(`text-danger`);try{let r=this.getValues(t,e);if(Object.keys(r).length===0){a.textContent=`Изменений нет.`;return}n.disabled=o.disabled=l.disabled=!0,a.textContent=`Сохранение персонажа…`,e?await i(`PATCH`,c(this.id),r):await i(`POST`,s(),r),t.isConnected&&this.onSaved()}catch(e){t.isConnected&&(a.textContent=e.message,a.classList.add(`text-danger`))}finally{n.disabled=o.disabled=l.disabled=!1}}}),e){a.textContent=`Загрузка персонажа…`,a.hidden=!1;try{let e=await r(c(this.id));if(!t.isConnected)return;this.character=e;for(let{name:n}of u)t.elements.namedItem(n).value=e[n]??``;n.disabled=l.disabled=!1,a.hidden=!0}catch(e){t.isConnected&&(a.textContent=e.message,a.classList.add(`text-danger`))}}}};new class{constructor(e){this.parent=e,this.currentCategory=`all`,this.searchName=``}clickCard(e){new l(this.parent,e,()=>this.render()).render()}openForm(e=null){new d(this.parent,{id:e,onBack:()=>this.render(),onSaved:()=>this.clickHome()}).render()}onFilter(e){this.currentCategory=e,this.render()}clickHome(){this.currentCategory=`all`,this.searchName=``,this.render()}getHTML(){return`
            <header class="d-flex justify-content-between align-items-center py-3 px-4 mb-4">
                <span class="fs-5 fw-bold sanrio-title">Sanrio Characters</span>
                <button id="home-btn" class="btn btn-sm btn-outline-sanrio">Домой</button>
            </header>

            <div class="container pb-5">
                <!-- панель управления: кнопки фильтрации и кнопка добавления -->
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <div class="d-flex gap-2">
                        <button class="btn btn-sm ${this.currentCategory===`all`?`btn-sanrio`:`btn-outline-sanrio`} filter-btn" data-category="all">Все</button>
                        <button class="btn btn-sm ${this.currentCategory===`кошечка`?`btn-sanrio`:`btn-outline-sanrio`} filter-btn" data-category="кошечка">Кошечки</button>
                        <button class="btn btn-sm ${this.currentCategory===`зайка`?`btn-sanrio`:`btn-outline-sanrio`} filter-btn" data-category="зайка">Зайки</button>
                        <button class="btn btn-sm ${this.currentCategory===`собачка`?`btn-sanrio`:`btn-outline-sanrio`} filter-btn" data-category="собачка">Собачки</button>
                    </div>

                    <button id="add-btn" type="button" class="btn btn-sm btn-sanrio">Добавить карточку</button>
                </div>

                <form id="search-form" class="d-flex gap-2 mb-4">
                    <label for="search-name" class="visually-hidden">Имя персонажа</label>
                    <input id="search-name" class="form-control" placeholder="Имя персонажа">
                    <button type="submit" class="btn btn-sanrio">Найти</button>
                </form>

                <!-- контейнер для сетки карточек -->
                <div id="cards-container" class="row"></div>
            </div>
        `}addListeners(){this.parent.querySelector(`#home-btn`).addEventListener(`click`,()=>this.clickHome()),this.parent.querySelector(`#add-btn`).addEventListener(`click`,()=>this.openForm()),document.querySelectorAll(`.filter-btn`).forEach(e=>{e.addEventListener(`click`,e=>{this.onFilter(e.target.dataset.category)})});let e=this.parent.querySelector(`#search-name`);e.value=this.searchName,this.parent.querySelector(`#search-form`).addEventListener(`submit`,t=>{t.preventDefault(),this.searchName=e.value.trim(),this.render()})}async render(){this.parent.innerHTML=this.getHTML(),this.addListeners();let t=this.parent.querySelector(`#cards-container`);try{let n=await r(s({name:this.searchName,category:this.currentCategory}));if(!t.isConnected)return;if(n.length===0){t.textContent=`Персонажи не найдены`;return}for(let r of n)new e(t).render(r,e=>this.clickCard(e),e=>this.openForm(e))}catch(e){t.isConnected&&(t.textContent=e.message)}}}(document.getElementById(`root`)).render();