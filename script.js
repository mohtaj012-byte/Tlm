(function () {
  const form = document.getElementById('tlmForm');
  const input = document.getElementById('videoUrl');
  const clearBtn = document.getElementById('clearBtn');
  const statusEl = document.getElementById('status');
  const menuBtn = document.getElementById('menuBtn');
  const navMenu = document.getElementById('navMenu');

  menuBtn.addEventListener('click', function () {
    navMenu.classList.toggle('open');
  });

  function toggleClearButton() {
    clearBtn.classList.toggle('visible', input.value.trim().length > 0);
  }

  input.addEventListener('input', toggleClearButton);

  clearBtn.addEventListener('click', function () {
    input.value = '';
    statusEl.innerHTML = '';
    toggleClearButton();
    input.focus();
  });

  function isValidUrl(value) {
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch (e) {
      return false;
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const url = input.value.trim();

    if (!url) {
      statusEl.innerHTML = '<span class="msg-error">Veuillez coller un lien vidéo.</span>';
      input.focus();
      return;
    }

    if (!isValidUrl(url)) {
      statusEl.innerHTML = '<span class="msg-error">Veuillez saisir une URL valide (commençant par http:// ou https://).</span>';
      input.focus();
      return;
    }

    statusEl.innerHTML = '<span class="msg-info">Traitement du lien en cours pour tlm...</span>';

    // À connecter à votre propre endpoint backend si nécessaire :
    // fetch(form.action, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ url })
    // })
  });
})();
