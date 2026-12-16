const root = document.documentElement;
try {
    root.dataset.theme = localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light';
} catch {
    root.dataset.theme = 'light';
}

document.addEventListener('DOMContentLoaded', () => {
    const theme = document.querySelector('#theme');
    const navigation = document.querySelector('#navigation');
    const menu = document.querySelector('#menu');
    const copy = document.querySelector('#copy');
    const status = document.querySelector('#status');

    theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    theme.addEventListener('click', () => {
        const dark = root.dataset.theme !== 'dark';
        root.dataset.theme = dark ? 'dark' : 'light';
        theme.setAttribute('aria-pressed', String(dark));
        try {
            localStorage.setItem('portfolio-theme', root.dataset.theme);
        } catch {
            theme.title = 'Theme changed for this page only';
        }
    });

    function setMenu(open) {
        menu.setAttribute('aria-expanded', String(open));
        navigation.classList.toggle('open', open);
        if (open) navigation.querySelector('a').focus();
    }
    menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
    document.addEventListener('click', event => {
        if (!menu.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && navigation.classList.contains('open')) {
            setMenu(false);
            menu.focus();
        }
    });
    document.addEventListener('focusin', event => {
        if (!event.target.closest('header')) setMenu(false);
    });
    matchMedia('(max-width:940px)').addEventListener('change', () => setMenu(false));

    let reset;
    copy.addEventListener('click', async () => {
        clearTimeout(reset);
        const email = document.querySelector('#address');
        try {
            await navigator.clipboard.writeText(email.textContent);
            status.textContent = 'Email copied';
        } catch {
            const selection = getSelection();
            selection.selectAllChildren(email);
            status.textContent = 'Email selected. Use Copy to save it.';
        }
        reset = setTimeout(() => { status.textContent = ''; }, 4500);
    });
});
