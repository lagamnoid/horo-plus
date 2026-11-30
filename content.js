(() => {



'use strict';

const MacacOS = navigator.userAgentData.platform == "macOS";
const subjectsCmds = [
    "eng",
    "bio",
    "int",
    "geo",
    "inf",
    "hist",
    "lit",
    "math",
    "soc",
    "prog",
    "proj",
    "prof",
    "rus",
    "gym",
    "chem",
];

// const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function matchesTaskPath(link) {
    return /^\/student\/topic\/.*\/task\/.*$/.test(link);
}

function matchesTopicPath(link) {
    return /^\/student\/topic\/[^/?#]+\/?$/i.test(link);
}


function isCtrl(key) {
    if (MacacOS) {
        return key.metaKey;
    } else {
        return key.ctrlKey
    }
}

function removeElement(getElement) {
    new MutationObserver((mutations, obs) => {
        const element = getElement();
        if (element) {
            element.remove();
            obs.disconnect();
        }
    }).observe(document.body, {childList: true, subtree: true});
}

function hideElement(getElement) {
    new MutationObserver((mutations, obs) => {
        const element = getElement();
        if (element) {
            element.style.display = "none";
            obs.disconnect();
        }
    }).observe(document.body, {childList: true, subtree: true});
}

// const target = document.querySelector("._item_1gu05_1");
// const computedColor = window.getComputedStyle(target).borderColor;
// const targetHover = document.querySelector("._item_1gu05_1");
// targetHover.style.outline = `2px solid ${computedColor}`;


// document.getElementById().classList.toggle('_newYearTheme_1542x_99');

// const hidden = localStorage.getItem("hideTargets") === "1";
// root.classList.toggle("hideTargets", hidden);
// updateLabel();

function main(link) {
    sacrificeCards();
    // document.documentElement.classList.toggle("hide-targets", true);
    // document.documentElement.style.setProperty("overflow", "hidden", "important");   // breaks everything don't use
    // hideElement(() => document.getElementsByClassName("_fullRow_1542x_46")[0]);
    document.addEventListener("keydown", (event) => {
        if (document.activeElement.id == "cmdBox" || document.activeElement.id == "chat_message_input") {
            return;
        }
        if (event.key == "h") {
            const home_btn = document.getElementsByClassName("_button_1a0il_1 _outline_1a0il_48 _s_1a0il_17")[0];
            if (home_btn && home_btn.textContent != "Расписание" && home_btn.dataset.testid != "clockButton") {
                home_btn.click();
            }
        }
        // else if (event.key == "=") {
        //   document.documentElement.classList.toggle("hide-targets");
        //     const nowHidden = root.classList.toggle("hide-targets");
        //     localStorage.setItem("hideTargets", nowHidden ? "1" : "0");
        //     updateLabel();
        //     // localStorage.setItem("hideTargets", document.documentElement.classList.contains("hide-targets"))
        // }
        else if (event.key == "q") {
            document.getElementsByClassName("_link_1x7n4_1")[0].click();
        }
    });
    // fixDarkMode();
    if (link == "/student") {
        const applyStyle = () => {
            if (document.body.style.overflowX !== "hidden") {
                document.body.style.setProperty("overflow-x", "hidden", "important");
            }
        };
        applyStyle();
        const observer = new MutationObserver(applyStyle);
        observer.observe(document.body, {
            attributes: true,
            attributeFilter: ["style", "class"]
        });
        hideElement(() => document.querySelector('[data-testid="aiAssistantButton"]'));
        removeElement(() => document.getElementById("uw-main-button"));
        // hideElement(() => document.getElementsByClassName("_p1_fmg0z_5")[2]);
        // hideElement(() => document.querySelector('[data-testid="studentProgressCard"]').children[1]);
        // hideElement(() => document.querySelector('[data-testid="disciplinesCard"]').children[1]);

        document.addEventListener("keydown", (event) => {
            // console.log(document.activeElement.id);
            if (document.activeElement.id == "cmdBox") {
                return;
            }
            if (event.key == "Enter") {
                document.querySelector('[data-testid="tasksStatusLink"]').click();
            } else if (event.key == "s") {
                document.querySelector('[data-testid="disciplinesCard"]').click();
            } else if (event.key == "c") {
                document.getElementsByClassName("_indicator_1xv8i_1")[0].click();
            } else if (event.key == "n") {
                document.getElementsByClassName("_link_ejeg3_1 _root_1ovc9_25")[0].click();
            } else if (event.key == "t") {
                document.querySelector('[data-testid="scheduleButton"]').click();
            } else if (event.key == "b") {
                document.querySelector('[data-testid="studentProgressCard"]').click();
            }
        });
    } else if (link == "/student/tasks") {
        removeVSOSHPreparationTasksFumbleTown();
        new MutationObserver((mutations, obs) => {
            const button = document.querySelector('._status_1rpl5_7._appointed_1rpl5_22');
            if (button) {
                button.click();
                obs.disconnect();
            }
        }).observe(document.body, {childList: true, subtree: true});
        removeElement(() => document.querySelector('.colored._p2_fmg0z_6._bold_fmg0z_21._filterTitle_ex5fq_14'));
        document.addEventListener("keydown", (event) => {
            if (event.key == "d") {
                const buttBlue = document.querySelector('._status_1rpl5_7._appointed_1rpl5_22');
                if (!buttBlue.classList.contains('_active_1rpl5_30')) {
                    buttBlue.click();
                }
                const buttRed = document.querySelector('._status_1rpl5_7._reworking_1rpl5_53');
                if (buttRed.classList.contains('_active_1rpl5_30')) {
                    buttRed.click();
                }
            } else if (event.key == "a") {
                const buttBlue = document.querySelector('._status_1rpl5_7._appointed_1rpl5_22');
                if (buttBlue.classList.contains('_active_1rpl5_30')) {
                    buttBlue.click();
                }
                const buttRed = document.querySelector('._status_1rpl5_7._reworking_1rpl5_53');
                if (!buttRed.classList.contains('_active_1rpl5_30')) {
                    buttRed.click();
                }
            }
        });
    } else if (matchesTaskPath(link)) {
        RemoveMarkdown();
        ReplaceChars();
        removeElement(() => document.querySelector('[data-testid="goToChatInfoPanel"]'));
        let answer_field_expanded = false;
        document.addEventListener("keydown", (event) => {
            if (isCtrl(event) && event.key == '.') {
                if (answer_field_expanded) {
                    document.getElementById("chat_message_input").style.removeProperty("min-height");
                    answer_field_expanded = false;
                } else {
                    document.getElementById("chat_message_input").style.minHeight = "35vh";
                    answer_field_expanded = true;
                }
            } else if (isCtrl(event) && event.key == "'") {
                async function copyToClipboard(text) {
                    await navigator.clipboard.writeText(text);
                }
                copyToClipboard(document.getElementsByClassName("_container_2obu9_1")[0].innerText);
            }
        });
    } else if (matchesTopicPath(link)) {
        // console.log("LOHMANOID");
        removeElement(() => document.querySelector("._content_eauu0_76"));
        removeElement(() => document.querySelector("._root_1r328_1"));
        // document.querySelector('[data-testid="taskDescriptionTabs"]');

        document.addEventListener("keydown", (event) => {
            if (document.activeElement.id == "cmdBox") {
                return;
            }
            if (event.key == "g") {
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'smooth'
                });

                function scrollman(duration = 300) {
                    const startPosition = window.scrollY;
                    const startTime = performance.now();

                    function step(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const ease = 1 - Math.pow(1 - progress, 3);
                        window.scrollTo(0, startPosition * (1 - ease));
                        if (progress < 1) {
                            requestAnimationFrame(step);
                        }
                    }
                    requestAnimationFrame(step);
                }
                scrollman(250);
            }
        });
    } else if (link == "/student/disciplines") {
        addCmdBox();
        document.addEventListener('cmd-submit', e => {
            const cards = document.getElementsByClassName("_mainImage_142iu_54");
            const idx = subjectsCmds.indexOf(e.detail);
            if (idx == -1) {

            } else {
                cards[idx].click();
            }
        });

    }
}

main(location.pathname);

function removeVSOSHPreparationTasksFumbleTown() {
    new MutationObserver((mutations, obs) => {
        // const shenanigans = Array.from(document.getElementsByClassName("_discipline_ex5fq_54"));
        // if (shenanigans.length == 0) {
        //     return;
        // }
        // for (let cat of document.getElementsByClassName("_discipline_ex5fq_54")) {
        //     if (cat.children[0].textContent == "КПВ: Подготовка к ВСоШ по английскому языку") {
        //         const decreaseBy = cat.children[1].childElementCount;
        //         let original = document.querySelector('._status_1rpl5_7._appointed_1rpl5_22').children[1].textContent;
        //         document.querySelector('._status_1rpl5_7._appointed_1rpl5_22').children[1].textContent = `(${+original.slice(1,-1) - decreaseBy})`;

        //         if (typeof obs !== 'undefined') {
        //             obs.disconnect();
        //         }

        //         if (cat.parentNode) {
        //             try {
        //                 cat.parentNode.removeChild(cat);
        //             }
        //             catch (e) {

        //             }
        //         }
        //         cat.remove();
        //         break;
        //         obs.disconnect();
        //     }
        // }
        const el = document.getElementsByClassName("_discipline_ex5fq_54");
        if (el.length == 0) {
            return;
        }
        const categories = Array.from(el);

        for (let cat of categories) { 
            if (!document.contains(cat)) {
                continue; 
            }

            if (cat.children[0] && cat.children[0].textContent === "КПВ: Подготовка к ВСоШ по английскому языку") { 
                const decreaseBy = cat.children[1] ? cat.children[1].childElementCount : 0; 
                
                const statusEl = document.querySelector('._status_1rpl5_7._appointed_1rpl5_22');
                if (statusEl && statusEl.children[1]) {
                    let original = statusEl.children[1].textContent; 
                    statusEl.children[1].textContent = `(${+original.slice(1, -1) - decreaseBy})`; 
                }
                if (typeof obs !== 'undefined') {
                    obs.disconnect();
                }

                try {
                    if (cat && cat.parentNode) {
                        if (!cat.parentNode.contains(cat)) {
                            console.log("FUMBLE + EXITTOWN");
                            obs.disconnect();
                            return;
                        }
                        if (!document.contains(cat)) {
                            console.log("FAA TAA");
                            obs.disconnect();
                            return;
                        }
                        cat.style.display = "none";
                        obs.disconnect();
                        return;
                    }
                } catch (e) {
                    
                }
                obs.disconnect();
                break; 
            } 
        }

    }).observe(document.body, {childList: true, subtree: true});
}


function ReplaceChars() {
    const TARGET_ID = 'chat_message_input';
    const TARGET_PATH_RE = /^\/student\/topic\/[^/]+\/task\/[^/]+(?:\/|$)/;

    function replaceChars() {
        const el = document.getElementById(TARGET_ID);
        if (!el) { console.warn('[replace] #chat_message_input not found'); return; }

        const tiny = window.tinymce && typeof window.tinymce.get === 'function'
            ? window.tinymce.get(el.id) || null
            : null;

        const sourceHtml = (tiny && typeof tiny.getContent === 'function')
            ? tiny.getContent()
            : el.innerHTML;

        // Parse so entities (&laquo;, &mdash;, &#171; …) become real chars in text nodes
        const doc = new DOMParser().parseFromString(
            '<!doctype html><body>' + sourceHtml, 'text/html'
        );

        let changed = false;
        const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const nv = node.nodeValue
            .replace(/«/g, '"')
            .replace(/»/g, '"')
            .replace(/—/g, '-');
            if (nv !== node.nodeValue) { node.nodeValue = nv; changed = true; }
        }
        if (!changed) return;

        const newHtml = doc.body.innerHTML;
        if (tiny && typeof tiny.setContent === 'function') {
            tiny.setContent(newHtml);
        } else {
            el.innerHTML = newHtml;
            el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: null }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    function onKeyDown(ev) {
        if (ev.repeat) return;
        if (ev.code != 'KeyM') return;
        if (!isCtrl(ev) || ev.shiftKey || ev.altKey) return;
        if (!TARGET_PATH_RE.test(location.pathname)) return;

        const el = document.getElementById(TARGET_ID);
        if (!el) return;

        const active = document.activeElement;
        if (!(active === el || el.contains(active))) return;

        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        replaceChars();
    }

    document.addEventListener('keydown', onKeyDown, true);
}


function addCmdBox() {
    const inp = document.createElement('input');
    inp.id = "cmdBox";
    // inp.placeholder = 'command…  (Enter to run, Esc to cancel)';
    inp.placeholder = '';
    Object.assign(inp.style, {
        position: 'fixed',
        right: '16px',
        bottom: '16px',
        width: '100px',
        padding: '8px 10px',
        font: '14px ui-monospace, monospace',
        outline: 'none',
        border: '1px solid #888',
        borderRadius: '6px',
        background: '#fff',
        boxShadow: '0 4px 16px rgba(0,0,0,.25)',
        zIndex: 2147483647,
        display: 'none'
    });
    document.body.appendChild(inp);

    const close = () => {
        inp.style.display = 'none';
        inp.value = '';
        inp.blur();
    };
    window.__openCmd = () => {
        inp.style.display = 'block';
        inp.focus();
    };

    // open with ":" (ignored while typing in another field)
    document.addEventListener('keydown', e => {
        if (e.key !== ':' || document.activeElement === inp || window.location.pathname != "/student/disciplines") return;
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
        e.preventDefault();
        window.__openCmd();
    });

    // handle keys inside the box
    inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const value = inp.value.trim();
            close();
            window.cmdHandler?.(value);
            document.dispatchEvent(new CustomEvent('cmd-submit', {
                detail: value
            }));
        } else if (e.key === 'Escape') {
            e.preventDefault();
            close();
        }
    });
}



function sacrificeCards() {
    const root = document.documentElement;

    // Restore saved state (optional)
    const hidden = window.localStorage.getItem("hideTargets") == "1";
    // console.log(hidden);
    // console.log(window.localStorage.getItem("hideTargets"));
    root.classList.toggle("hide-targets", hidden);

    document.addEventListener("keydown", (event) => {
        if (event.key === "=") {
            const nowHidden = root.classList.toggle("hide-targets");
            window.localStorage.setItem("hideTargets", nowHidden ? "1" : "0");
            // console.log("saved hideTargets =", nowHidden ? "1" : "0");
        }
    }); // localStorage.setItem("hideTargets", document.documentElement.classList.contains("hide-targets"))

    // const nowHidden = root.classList.toggle("hide-targets");
    // localStorage.setItem("hideTargets", nowHidden ? "1" : "0");
    // updateLabel();
}

function fixDarkMode() {
    document.documentElement.style.setProperty('--darkreader-bg--white', '#101010');
    document.documentElement.style.setProperty('--darkreader-neutral-background', '#101010');
    document.documentElement.style.setProperty('--darkreader-background-ffffff', '#101010');
    document.documentElement.style.setProperty('--darkreader-background-f4f4f7', '#101010');
    // document.documentElement.style.setProperty('--digitalViolet', '#5854a4');

    const style = document.createElement('style');
    style.textContent = `
._title_zfhk8_14 {
    color: #fdfdfd;
}
`;
    document.head.appendChild(style);

    // console.log("linkinpark");
}


function RemoveMarkdown() {
    const TARGET_ID = 'chat_message_input';
    const TARGET_PATH_RE = /^\/student\/topic\/[^/]+\/task\/[^/]+(?:\/|$)/;

    function stripFormatting() {
        const el = document.getElementById('chat_message_input');
        if (!el) {
            console.warn('[strip] #chat_message_input not found');
            return;
        }
        let tiny = null;
        if (window.tinymce && typeof window.tinymce.get === 'function') {
            tiny = window.tinymce.get(el.id) || null;
        }
        const sourceHtml = (tiny && typeof tiny.getContent === 'function') ?
            tiny.getContent() :
            el.innerHTML;
        const doc = new DOMParser().parseFromString(
            '<!doctype html><body>' + sourceHtml, 'text/html'
        );
        const body = doc.body;
        const UNWRAP_TAGS = new Set(['STRONG', 'B', 'EM', 'I', 'U']);
        const DROP_PROPS = new Set([
            'font-weight',
            'font-style',
            'text-decoration',
            'text-decoration-line',
        ]);
        for (const tag of UNWRAP_TAGS) {
            body.querySelectorAll(tag).forEach(node => {
                const parent = node.parentNode;
                while (node.firstChild) parent.insertBefore(node.firstChild, node);
                try {
                    parent.removeChild(node);
                }
                catch (error) {
                    
                }
            });
        }
        body.querySelectorAll('[style]').forEach(node => {
            let changed = false;
            for (const prop of DROP_PROPS) {
                if (node.style.getPropertyValue(prop) !== '') {
                    node.style.removeProperty(prop);
                    changed = true;
                }
            }
            if (node.hasAttribute('data-mce-style')) {
                let mce = node.getAttribute('data-mce-style');
                for (const prop of DROP_PROPS) {
                    mce = mce.replace(new RegExp('(?:^|;)\\s*' + prop + '\\s*:[^;]*;?', 'gi'), '');
                }
                mce = mce.replace(/^;+|;+$/g, '').trim();
                if (mce) node.setAttribute('data-mce-style', mce);
                else node.removeAttribute('data-mce-style');
            }
            if (changed && node.getAttribute('style') !== null) {
                const remaining = node.getAttribute('style').trim();
                if (remaining === '' || remaining === ';') node.removeAttribute('style');
            }
        });
        const newHtml = body.innerHTML;
        if (tiny && typeof tiny.setContent === 'function') {
            tiny.setContent(newHtml);
        } else {
            el.innerHTML = newHtml;
            el.dispatchEvent(new InputEvent('input', {
                bubbles: true,
                inputType: 'insertText',
                data: null
            }));
            el.dispatchEvent(new Event('change', {
                bubbles: true
            }));
        }
        return newHtml;
    }

    function onKeyDown(ev) {
        if (ev.repeat) return;
        if (ev.code !== 'KeyX') return;
        if (!isCtrl(ev) || !ev.shiftKey || ev.altKey) return;
        if (!TARGET_PATH_RE.test(location.pathname)) return;
        const el = document.getElementById(TARGET_ID);
        if (!el) return;
        const active = document.activeElement;
        const focused = active === el || el.contains(active);
        if (!focused) return;
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        stripFormatting();
    }
    document.addEventListener('keydown', onKeyDown, true);
}



if ("navigation" in window) {
    window.navigation.addEventListener("navigatesuccess", () => {
        main(location.pathname);
    });
}


})();