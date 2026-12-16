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
    const address = document.querySelector('#address');
    const dialog = document.querySelector('#email-options');
    const recipient = document.querySelector('#recipient');
    const feedback = dialog.querySelector('[role=status]');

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

    if (typeof dialog.showModal === 'function') {
        recipient.textContent = address.textContent;
        const to = encodeURIComponent(recipient.textContent);
        document.querySelector('#gmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + to;
        document.querySelector('#outlook').href = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + to;
        document.querySelector('#mail-app').href = address.href;
        for (const link of [document.querySelector('#email-me'), address]) {
            link.setAttribute('aria-haspopup', 'dialog');
            link.addEventListener('click', event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                feedback.textContent = '';
                dialog.showModal();
            });
        }
    }

    function bindCopy(button, email, status) {
        let reset;
        button.addEventListener('click', async () => {
            clearTimeout(reset);
            try {
                await navigator.clipboard.writeText(email.textContent);
                status.textContent = 'Email copied';
            } catch {
                getSelection().selectAllChildren(email);
                status.textContent = 'Email selected. Use Copy to save it.';
            }
            reset = setTimeout(() => { status.textContent = ''; }, 4500);
        });
    }
    bindCopy(document.querySelector('#copy'), address, document.querySelector('#status'));
    bindCopy(document.querySelector('#copy-recipient'), recipient, feedback);
});
